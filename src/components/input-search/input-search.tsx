import { FiSearch } from 'react-icons/fi';
import styles from './input-search.module.scss';

interface InputSearchProps {
  placeholder?: string;
  value: string;
  onChange: (valeu: string) => void;
}

const InputSearchComponent = ({
  placeholder,
  value,
  onChange,
}: InputSearchProps) => {
  return (
    <div className={styles.inputWrapper}>
      <input
        type="text"
        placeholder={placeholder}
        className={styles.input}
        value={value}
        onChange={e => onChange(e.target.value)}
      />

      <FiSearch size={20} color="#13294b" />
    </div>
  );
};

export default InputSearchComponent;
