import React from "react";
import { Outlet } from "react-router";
import { useEmployee } from "../../hooks/useEmployees";
import EmployeeHeader from "../components/employees/EmployeeHeader";
import EmployeeStats from "../components/employees/EmployeeStats";
import SearchFilterBar from "../components/employees/SearchFilterBar";
import EmployeeTable from "../components/employees/EmployeeTable";
import Pagination from "../components/employees/Pagination";
import Loading from "../../../../../shared/UI/Loading";

const Employee = () => {
  const {
    data,
    isPending,
    handlePageChange,
    isFetching,
    filters,
    handleSearchFilters,
  } = useEmployee();

  if (isPending) {
    return <Loading />;
  }

  return (
    <div className="w-full max-w-7xl mx-auto space-y-4 sm:space-y-6">
      <Outlet />
      <EmployeeHeader />
      <EmployeeStats employees={data?.employees} />

      <div className="bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm">
        <SearchFilterBar
          filters={filters}
          handleSearchFilters={handleSearchFilters}
        />
        {isFetching && <Loading />}
        <EmployeeTable employees={data?.employees} />
        <Pagination
          pagination={data?.pagination}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
};

export default Employee;
