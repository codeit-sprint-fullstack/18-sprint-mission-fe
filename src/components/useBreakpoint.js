import { useMediaQuery } from "react-responsive";
function useBreakpoint() {
  const isTablet = useMediaQuery({
    minWidth: 744,
    maxWidth: 1023,
  });
  console.log("isTablet::", isTablet);
  const isMobile = useMediaQuery({ maxWidth: 743 });
  console.log("isMobile::", isMobile);

  return { isMobile, isTablet };
}
export default useBreakpoint;
