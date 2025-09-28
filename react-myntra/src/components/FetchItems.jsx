import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAction, itemAction } from "../store/app";

const FetchItems = () => {
  const fetchStatus = useSelector((store) => store.fetchStatus);
  const dispatch = useDispatch();

  useEffect(() => {
    if (fetchStatus.fetchDone) return;
    const controller = new AbortController();
    const signal = controller.signal;

    dispatch(fetchAction.markFetchStarted());
    fetch("http://localhost:8080/items", { signal })
      .then((res) => res.json())
      .then((items) => {
        dispatch(fetchAction.markFetchDone());
        dispatch(fetchAction.markFetchFinished());
        dispatch(itemAction.addInitialItems(items.items));
      });

    return () => {
      controller.abort();
    };
  }, [fetchStatus]);

  return <></>;
};

export default FetchItems;
