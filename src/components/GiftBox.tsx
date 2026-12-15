type GiftBoxProps = {
    name: string;
    setUseModal: (open: boolean) => void;
    setName: (name: string) => void;
  };
  
  function GiftBox({ name, setUseModal, setName }: GiftBoxProps) {
    function open() {
      setName(name);
      setUseModal(true);
    }
  
    return (
      <button
        type="button"
        onClick={open}
        aria-label={`Open gift for ${name}`}
        className="relative aspect-square w-full max-w-[9.5rem] cursor-pointer overflow-hidden rounded-xl bg-red shadow-xl ring-1 ring-white/10 transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-gold sm:max-w-[10rem]"
      >
        {/* Ribbons */}
        <div className="absolute inset-x-0 top-1/2 h-[10%] -translate-y-1/2 bg-yellow shadow-sm" />
        <div className="absolute inset-y-0 left-1/2 w-[10%] -translate-x-1/2 bg-yellow shadow-sm" />
  
        {/* Bow */}
        <img
          src={`${process.env.PUBLIC_URL}/img/ribbon.png`}
          alt=""
          className="absolute left-1/2 top-1/2 w-1/3 -translate-x-1/2 -translate-y-1/2 object-contain drop-shadow-md"
        />
  
        {/* Gift tag */}
        <span className="absolute inset-x-2 bottom-2 truncate rounded-md bg-white px-2 py-1 text-center text-sm font-semibold text-red shadow-md sm:text-base">
          {name}
        </span>
      </button>
    );
  }
  
  export default GiftBox;