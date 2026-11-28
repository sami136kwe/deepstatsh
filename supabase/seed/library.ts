import { DEMO_BOOKS } from "./demo-books";
import { BUSINESS_BOOKS } from "./books/business";
import { GROWTH_BOOKS_2 } from "./books/growth2";
import { BUSINESS_BOOKS_2 } from "./books/business2";
import { RELATIONSHIP_BOOKS_2 } from "./books/relationships2";
import { GROWTH_BOOKS_3A } from "./books/growth3a";
import { GROWTH_BOOKS_3B } from "./books/growth3b";
import { INVEST_BOOKS_3 } from "./books/invest3";
import { BIZ_BOOKS_3 } from "./books/biz3";
import { REL_BOOKS_3 } from "./books/rel3";
import { GROWTH_BOOKS_4A } from "./books/growth4a";
import { GROWTH_BOOKS_4B } from "./books/growth4b";
import { FULL_BOOKS_1 } from "./books/full1";
import { FULL_BOOKS_26 } from "./books/full26";
import { FULL_BOOKS_27 } from "./books/full27";
import { FULL_BOOKS_28 } from "./books/full28";
import { FULL_BOOKS_29 } from "./books/full29";
import { FULL_BOOKS_30 } from "./books/full30";
import { FULL_BOOKS_31 } from "./books/full31";
import { FULL_BOOKS_32 } from "./books/full32";
import { FULL_BOOKS_33 } from "./books/full33";
import { FULL_BOOKS_34 } from "./books/full34";
import { FULL_BOOKS_2 } from "./books/full2";
import { FULL_BOOKS_3 } from "./books/full3";
import { FULL_BOOKS_4 } from "./books/full4";
import { FULL_BOOKS_5 } from "./books/full5";
import { FULL_BOOKS_6 } from "./books/full6";
import { FULL_BOOKS_7 } from "./books/full7";
import { FULL_BOOKS_8 } from "./books/full8";
import { FULL_BOOKS_9 } from "./books/full9";
import { FULL_BOOKS_10 } from "./books/full10";
import { FULL_BOOKS_11 } from "./books/full11";
import { FULL_BOOKS_12 } from "./books/full12";
import { FULL_BOOKS_13 } from "./books/full13";
import { FULL_BOOKS_14 } from "./books/full14";
import { FULL_BOOKS_15 } from "./books/full15";
import { FULL_BOOKS_16 } from "./books/full16";
import { FULL_BOOKS_17 } from "./books/full17";
import { FULL_BOOKS_18 } from "./books/full18";
import { FULL_BOOKS_19 } from "./books/full19";
import { FULL_BOOKS_20 } from "./books/full20";
import { FULL_BOOKS_21 } from "./books/full21";
import { FULL_BOOKS_22 } from "./books/full22";
import { FULL_BOOKS_23 } from "./books/full23";
import { FULL_BOOKS_24 } from "./books/full24";
import { FULL_BOOKS_25 } from "./books/full25";
import { MONEY_BOOKS_2 } from "./books/money2";
import { INVESTMENT_BOOKS } from "./books/investments";
import { GROWTH_BOOKS_1 } from "./books/growth1";
import { RELATIONSHIP_BOOKS } from "./books/relationships";

const ALL = [...DEMO_BOOKS, ...INVESTMENT_BOOKS, ...BUSINESS_BOOKS, ...RELATIONSHIP_BOOKS, ...GROWTH_BOOKS_1, ...GROWTH_BOOKS_2, ...MONEY_BOOKS_2, ...BUSINESS_BOOKS_2, ...RELATIONSHIP_BOOKS_2, ...GROWTH_BOOKS_3A, ...GROWTH_BOOKS_3B, ...INVEST_BOOKS_3, ...BIZ_BOOKS_3, ...REL_BOOKS_3, ...GROWTH_BOOKS_4A, ...GROWTH_BOOKS_4B];

/**
 * Every book that `npm run seed:demo` loads. Books covered in full (books/full*.ts) replace
 * the shorter version that has the same slug.
 */
const FULL = [...FULL_BOOKS_1, ...FULL_BOOKS_2, ...FULL_BOOKS_3, ...FULL_BOOKS_4, ...FULL_BOOKS_5, ...FULL_BOOKS_6, ...FULL_BOOKS_7, ...FULL_BOOKS_8, ...FULL_BOOKS_9, ...FULL_BOOKS_10, ...FULL_BOOKS_11, ...FULL_BOOKS_12, ...FULL_BOOKS_13, ...FULL_BOOKS_14, ...FULL_BOOKS_15, ...FULL_BOOKS_16, ...FULL_BOOKS_17, ...FULL_BOOKS_18, ...FULL_BOOKS_19, ...FULL_BOOKS_20, ...FULL_BOOKS_21, ...FULL_BOOKS_22, ...FULL_BOOKS_23, ...FULL_BOOKS_24, ...FULL_BOOKS_25, ...FULL_BOOKS_26, ...FULL_BOOKS_27, ...FULL_BOOKS_28, ...FULL_BOOKS_29, ...FULL_BOOKS_30, ...FULL_BOOKS_31, ...FULL_BOOKS_32, ...FULL_BOOKS_33, ...FULL_BOOKS_34];
const fullSlugs = new Set(FULL.map((b) => b.slug));
export const LIBRARY = [...ALL.filter((b) => !fullSlugs.has(b.slug)), ...FULL];
