import { useTranslation } from 'react-i18next'
import { DEPARTMENT_FILTERS } from '../types/productFilters'
import type { ProductFilters } from '../types/productFilters'

interface DepartmentFilterProps {
  value: ProductFilters['department']
  onChange: (department: ProductFilters['department']) => void
}

function DepartmentFilter({ value, onChange }: DepartmentFilterProps) {
  const { t } = useTranslation()

  return (
    <div
      role="group"
      aria-label={t('productsPage.departments')}
      className="mb-6 flex flex-wrap gap-2"
    >
      {(['', ...DEPARTMENT_FILTERS] as const).map((department) => (
        <button
          key={department}
          type="button"
          onClick={() => onChange(department)}
          aria-pressed={value === department}
          className={`min-h-10 border px-4 text-sm ${
            value === department
              ? 'border-brand-black bg-brand-black text-white'
              : 'border-gray-300 text-brand-black hover:border-brand-black'
          }`}
        >
          {department ? t(`departments.${department}`) : t('productsPage.allDepartments')}
        </button>
      ))}
    </div>
  )
}

export default DepartmentFilter
