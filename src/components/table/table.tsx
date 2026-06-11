'use client';

import React, { useState } from 'react';
import clsx from 'clsx';
import { motion, Variants } from 'framer-motion';

import styles from './table.module.scss';

type Plan = 'Silver' | 'Gold' | 'Platinum';

interface TableItem {
  service?: string;
  product?: string;
  silver: string;
  gold: string;
  platinum: string;
}

interface TableProps {
  title: string;
  data: TableItem[];
}

function CellValue({ value, plan }: { value: string; plan: Plan }) {
  const normalized = value.toLowerCase();

  const isIncluded =
    normalized === 'incluso' ||
    normalized === 'included' ||
    normalized === 'incluido';

  const isMissing = value === '-' || value === '–' || value === '';

  const isAddon = normalized.includes('add');

  if (isMissing) {
    return <span className={styles.missing}>–</span>;
  }

  if (isIncluded) {
    return (
      <span className={styles.included}>
        <svg
          className={styles.checkIcon}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>

        {value}
      </span>
    );
  }

  if (isAddon) {
    return <span className={styles.addon}>{value}</span>;
  }

  return (
    <span
      className={clsx(
        styles.planText,
        plan === 'Silver' && styles.silverText,
        plan === 'Gold' && styles.goldText,
        plan === 'Platinum' && styles.platinumText
      )}
    >
      {value}
    </span>
  );
}

function DesktopTable({ title, data }: TableProps) {
  const fadeFromSide: Variants = {
    hidden: {
      opacity: 0,
      x: -60,
    },

    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.7,
        ease: 'easeOut',
      },
    },
  };

  const fadeFromBottom: Variants = {
    hidden: {
      opacity: 0,
      y: 40,
    },

    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.div
      className={styles.tableContainer}
      variants={fadeFromSide}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: false,
        amount: 0.2,
      }}
    >
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr className={styles.tableHead}>
              <th className={styles.tableHeadTitle}>{title}</th>

              {(
                [
                  'Silver 8x5',
                  'Gold  14x5',
                  'Platinum 24x7',
                ] as unknown as Plan[]
              ).map(plan => (
                <th key={plan} className={styles.tableHeadPlan}>
                  <span className={styles.thSpan}>{plan}</span>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.map((item, index) => {
              const label = item.service ?? item.product ?? '';

              return (
                <motion.tr
                  key={index}
                  variants={fadeFromBottom}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{
                    once: false,
                    amount: 0.1,
                  }}
                  className={clsx(
                    styles.tableRow,
                    index % 2 === 0 ? styles.rowEven : styles.rowOdd
                  )}
                >
                  <td className={styles.tableLabel}>{label}</td>

                  <td className={styles.tableCell}>
                    <CellValue value={item.silver} plan="Silver" />
                  </td>

                  <td className={styles.tableCell}>
                    <CellValue value={item.gold} plan="Gold" />
                  </td>

                  <td className={styles.tableCell}>
                    <CellValue value={item.platinum} plan="Platinum" />
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

function MobileTable({ title, data }: TableProps) {
  const [activePlan, setActivePlan] = useState<Plan>('Silver');

  const plans = [
    'Silver 8x5',
    'Gold  14x5',
    'Platinum 24x7',
  ] as unknown as Plan[];

  const fadeFromSide: Variants = {
    hidden: {
      opacity: 0,
      x: -60,
    },

    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.7,
        ease: 'easeOut',
      },
    },
  };

  const fadeFromBottom: Variants = {
    hidden: {
      opacity: 0,
      y: 40,
    },

    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.div
      className={styles.mobileContainer}
      variants={fadeFromSide}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: false,
        amount: 0.2,
      }}
    >
      <div className={styles.mobileHeader}>
        <p className={styles.mobileHeaderTitle}>{title}</p>
      </div>

      <div className={styles.mobilePlans}>
        {plans.map(plan => (
          <button
            key={plan}
            onClick={() => setActivePlan(plan)}
            className={clsx(
              styles.mobilePlanButton,
              activePlan === plan && styles.mobilePlanActive,
              activePlan === 'Silver' &&
                plan === 'Silver' &&
                styles.silverActive,
              activePlan === 'Gold' && plan === 'Gold' && styles.goldActive,
              activePlan === 'Platinum' &&
                plan === 'Platinum' &&
                styles.platinumActive
            )}
          >
            <span className={styles.thSpan}>{plan}</span>
          </button>
        ))}
      </div>

      <div className={styles.mobileRows}>
        {data.map((item, index) => {
          const label = item.service ?? item.product ?? '';

          const value =
            activePlan === 'Silver'
              ? item.silver
              : activePlan === 'Gold'
                ? item.gold
                : item.platinum;

          return (
            <motion.div
              key={index}
              variants={fadeFromBottom}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: false,
                amount: 0.1,
              }}
              className={styles.mobileRow}
            >
              <span className={styles.mobileLabel}>{label}</span>

              <div className={styles.mobileValue}>
                <CellValue value={value} plan={activePlan} />
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

export function Table({ title, data }: TableProps) {
  return (
    <div className={styles.tableWrapper}>
      <div className={styles.mobile}>
        <MobileTable title={title} data={data} />
      </div>

      <div className={styles.desktop}>
        <DesktopTable title={title} data={data} />
      </div>
    </div>
  );
}
