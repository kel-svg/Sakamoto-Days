import Banner from '../../components/banner/Banner';
import Banner2 from '../../components/banner2/Banner2';
import Planets from '../../components/planets/planets/Planets';
import SalaryCalculator from '../../components/salaryCalculator/SalaryCalculator';


export default function Home() {
  return (
    <>
      <Banner2 />
      <Banner />
      <Planets />
      <SalaryCalculator />
    </>
  );
}