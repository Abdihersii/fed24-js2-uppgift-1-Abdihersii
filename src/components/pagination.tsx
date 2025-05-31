type Props = {
    next: string | null;
    previous: string | null;
    onChangePage: (url: string) => void;
  };
  
  export default function Pagination({ next, previous, onChangePage }: Props) {
    return (
      <div className="d-flex justify-content-between my-3">
        <button
          disabled={!previous}
          onClick={() => previous && onChangePage(previous)}
          className="btn btn-primary"
          aria-label="Go to previous page"
        >
          Previous
        </button>
        <button
          disabled={!next}
          onClick={() => next && onChangePage(next)}
          className="btn btn-primary"
          aria-label="Go to next page"
        >
          Next
        </button>
      </div>
    );
  }