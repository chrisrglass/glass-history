# Cleanup of research talk in the site text

276 phrases changed: 36 removed outright and 240 reworded. Only `data/book.js` changed; `data/archive.js` and `js/` needed nothing. The printed book and the bios are untouched.

The list lives in `tools/cleanup.json`. `data/book.js` is rebuilt from the printed book, so after any rebuild run `python3.12 -E tools/apply_cleanup.py` again. It is safe to run twice, and it stops without writing if a phrase is missing. Run `check.py` before it: that script compares the site letter for letter with the printed book, so its text checks will fail afterwards by design.

Page numbers are those of the printed book.

## Phrases changed


### Kimberly Renee Glass Pittman

- p. 30, also in the archive, no. 22: ", too small to read here" removed

### Coleman Glass and Dorothy Hamner

- p. 44, also in the archive, no. 62: ", kept for research" removed

### Robert Taylor Glass

- p. 106: "The family story that he bought it is not borne out." became "A family story that he bought it is probably mistaken."

### Robert Hector Glass and Willie Anne Skaggs

- p. 156, caption of figure 1: "A couple the tree attaches to Robert Hector and Willie Anne; not confirmed." became "A couple, possibly Robert Hector and Willie Anne."
- p. 157: "The family tree says his father moved the household to Manor in 1904." became "His father reportedly moved the household to Manor in 1904."
- p. 157: "The tree attaches a photograph of a young couple to both of them, but the file does not name the two people in it." became "A photograph of a young couple may show them."
- p. 157: "The family tree says she died in the influenza epidemic of 1918 and 1919." became "She reportedly died in the influenza epidemic of 1918 and 1919."

### Robert David Glass and Margaret Alice Carley

- p. 169: "The family tree says that he joined the Texas Rangers" became "Family accounts say that he joined the Texas Rangers"
- p. 169: "It also says that the Rangers placed a plaque" became "They also say that the Rangers placed a plaque"
- p. 169: "No record of Ranger service is in the family's files." removed
- p. 169: ", but it has not been shown that this was he." became ", but this may not have been he."
- p. 169: "After the war, the tree says, he ranched" became "After the war he reportedly ranched"
- p. 169: "The column for illness on Robert's line appears to read kidney disease." became "It apparently recorded Robert as ill with kidney disease."
- p. 170: "In 1904, the tree says, Robert moved the family to Manor." became "In 1904 Robert reportedly moved the family to Manor."
- p. 172: "Their son John's memories are the fullest account of the family." removed
- p. 174, also in the archive, no. 22: ", not shown to be his" became ", possibly his"

### Robert Monroe Skaggs and Ella Campbell

- p. 181: "The family tree calls Ella a music teacher." became "By family account Ella was a music teacher."
- p. 181: "The tree calls the book Music Manual, names the San Antonio Printing Company as its printer and describes it as covering" became "The book was reportedly called Music Manual, printed by the San Antonio Printing Company and covering"
- p. 181: "No copy is in the family archive." removed

### Hector Glass and Hardenia Nolen

- p. 195: "The family tree gives her birth as 4 July 1814." became "She was reportedly born on 4 July 1814."
- p. 195: ", which was her sister's name: a court decree of April 1856 names Adelia Nolen, wife of William B. Johnson, beside Hardenia, wife of Hector Glass." became ", which was the name of her sister, the wife of William B. Johnson."
- p. 195: "he was charged with assault; the papers of the case have not been found." became "he was charged with assault."
- p. 196: "No record says why they left. His debts and the trusts make money a fair guess." became "Why they left is not known; his debts and the trusts suggest money."
- p. 196: "About 1855 is the best date for the move. A biography of a son-in-law gives about 1850, and the family tree 1854 or 1855." became "They probably moved about 1855."
- p. 196: "The tree says Hector owned a hotel" became "Hector reportedly owned a hotel"
- p. 196: "It also says Hardenia bought 320 acres" became "Hardenia reportedly bought 320 acres"
- p. 198: "The tree gives 25 August 1869 and says he is buried at Bastrop." became "The date was reportedly 25 August 1869, and he is said to be buried at Bastrop."
- p. 198: "The tree gives her death as 24 May 1881 and her grave as the lower cemetery at Cedar Creek." became "She reportedly died on 24 May 1881 and is said to be buried in the lower cemetery at Cedar Creek."
- p. 198: "though the tree brings him with his parents" became "though family accounts bring him with his parents"
- p. 198: "The tree says he served in the Civil War" became "He reportedly served in the Civil War"
- p. 198: "married Francis Marion Litton; the tree gives 1861, a Texas history of 1893 gives 1860." became "married Francis Marion Litton in 1860 or 1861."
- p. 198: "She died at Cedar Creek, in 1873 according to the same history." became "She died at Cedar Creek, reportedly in 1873."
- p. 200, also in the archive, no. 19: ", relation not shown" became ", relation not known"

### Robert Carley and Jane Eliza Taylor

- p. 205: "The family tree calls her Margaret Taylor." became "Family accounts call her Margaret Taylor."
- p. 205: "No passenger record has been found." removed
- p. 206: "The family tree calls him William and lists him as Jane's child." removed
- p. 208: "but no record of a degree has been found." became "but may not have taken a degree."

### Henry Clay Skaggs and Ellen Robertson

- p. 217: "The family tree makes him a son of Abraham Modock Skaggs and Rhodia Boone Smith (nos. 72 and 73). That link is not proved: it rests on the tree and one blog." became "He may have been a son of Abraham Modock Skaggs and Rhodia Boone Smith (nos. 72 and 73)."
- p. 217: "The tree gives them eight children:" became "They are said to have had eight children:"
- p. 218: "; the tree places her death at Lockhart." became "; she reportedly died at Lockhart."
- p. 218: "Wyly is not among the children in the tree." became "Who Wyly was is not known."

### Samuel Fielding Glass

- p. 229: "The family tree adds a James." became "Family accounts add a James."
- p. 229: "The family tree says he first lived on the Carter's Creek Pike." became "He reportedly first lived on the Carter's Creek Pike."
- p. 230: "The tree gives Nashville as the birthplace of the three sons." became "The three sons were reportedly born at Nashville."
- p. 230: "The tree calls him a doctor." became "He was reportedly a doctor."
- p. 230: "The family tradition that he was a federal judge is not supported." became "The family tradition that he was a federal judge is doubtful."
- p. 234, also in the archive, no. 10: ", photograph kept for research" became ", photograph"

### William Scruggs Glass

- p. 239: "the tree says at Nashville" became "reportedly at Nashville"
- p. 239: "One has been read in full. James Brown, who kept" became "In one, James Brown, who kept"
- p. 239: ", and the file holds no decision." became "; how the appeal ended is not known."
- p. 240: ", which sits awkwardly with the muster card, his election as district attorney in 1848 and the attorney's post of 1851." became ", though a W. S. Glass, perhaps he, had enlisted in 1861, and he had been elected district attorney in 1848 and held the attorney's post of 1851."
- p. 240: "Index cards also point to him in a book on Texas veterans of that war and in a history of Victoria County; neither book has been read." removed
- p. 240: "The tree's statement that he was a federal judge for more than forty years is not supported by anything found." became "The family tradition that he was a federal judge for more than forty years is doubtful."
- p. 240: "is too young to show the father and may show this son; that has not been proven." became "may show this son."
- p. 245, caption of figure 13: ", perhaps his son; not proven." became ", perhaps his son."

### Mary Sarah Glass

- p. 247: "The family tree says Mary Sarah was born in Virginia" became "Mary Sarah was reportedly born in Virginia"
- p. 247: "is the one child the tree gives them" became "is their one known child"
- p. 247: ", but the family tree's own note says its compiler did not know where the name came from. A later date of death in the tree, 1871, cannot be right. No portrait, letter or grave of hers is in the family's files." became ", but this is uncertain."

### General Lee Nolen and Mary Turner

- p. 249: "The family tree makes him a son of William Nolen" became "He was reportedly a son of William Nolen"
- p. 249: "The family tree gives her birth as 4 July 1814, which" became "She was reportedly born on 4 July 1814, which"
- p. 249: "One copy of the will appears to give Stephen the surname Davis; the will book and the 1854 suit call him Nolen." removed
- p. 250: "(the reading of this name is uncertain)" became "(the name is uncertain)"

### Abraham Modock Skaggs and Rhodia Smith

- p. 252, caption of figure 1: "Rhoda Smith Skaggs, daguerreotype, as identified by the collection that posted it." became "Daguerreotype said to be of Rhoda Smith Skaggs."
- p. 253: "The tree gives only a range, 1771 to 1803, for the year, but he was over 21" became "He was over 21"
- p. 253: "The tree makes him a son of James Skaggs" became "He was reportedly a son of James Skaggs"
- p. 253: "The tree gives that day as the wedding." became "The wedding was reportedly the same day."
- p. 253: "The tree gives them eleven children:" became "They are said to have had eleven children:"

### Samuel Glass and Elizabeth Rutherford

- p. 257: "The family tree gives him the middle name Fielding, which" became "His middle name was reportedly Fielding, which"
- p. 257: "The family tree calls him Captain." became "Family accounts call him Captain."
- p. 257: "The family tree says 1790." became "Family accounts say 1790."
- p. 257: ", but the page does not say how he was related." removed
- p. 257: "The family tree gives 1810 with 1815 as an alternative. If he was the witness of 1813, 1810 is wrong." became "He probably died about 1815."
- p. 258: "Cartmell's county history and the family tree add a seventh" became "Cartmell's county history and family accounts add a seventh"
- p. 258: "(the tree calls her husband Daniel)" became "(family accounts call her husband Daniel)"

### James Cannon “Jimmy” Gentry

- p. 261: "By the family tree, Rebecca Channell was a great-great-granddaughter" became "Rebecca Channell was reportedly a great-great-granddaughter"
- p. 261: "Most of what follows he told two interviewers" became "He told much of his story to two interviewers"

### The Glasses of Rose Hill and Glen Burnie

- p. 279: "The family tree says he served in the War of 1812, at Fort McHenry, and was a captain; no record of this has been checked." became "He reportedly served in the War of 1812, at Fort McHenry, and was a captain."
- p. 279: "; a note on the back of a copy gives her dates as 1834 to 1860." became "and reportedly died in 1860."
- p. 279: "The family tree shows that Thomas then married Margaret M. Kramer." became "Thomas then reportedly married Margaret M. Kramer."
- p. 280: "(the tree says 1874)" became "(reportedly 1874)"
- p. 280: "The label on the family photograph gives his death as 1964." became "He reportedly died in 1964."
- p. 280: "Cartmell also names a child called Wood." became "There may also have been a child called Wood."
- p. 287, caption of figure 24: "Labelled Hattie Glass by the museum; she may be Susie." became "Hattie Glass, or perhaps Susie."

### Shorter Lives (132)

- p. 291: "A note in the tree says the town is named for him. The tree gives his wife as Sarah Cantrell" became "The town is reportedly named for him. His wife was reportedly Sarah Cantrell"
- p. 291: "and their one child as General Lee Nolen." became "and their one known child was General Lee Nolen."
- p. 291: "The tree gives his death as 21 May 1835, and" became "He reportedly died on 21 May 1835, and"
- p. 291: "The tree dates James's marriage to 1778 and gives only one child, Mary." became "James reportedly married in 1778."
- p. 291: "The tree gives them three sons, Daniel, Joseph and Abraham, and his will, dated 21 July 1813, names the same three." became "They had three sons, Daniel, Joseph and Abraham, all named in his will, dated 21 July 1813."
- p. 291: "The tree names Susanah's parents as" became "Family accounts name Susanah's parents as"
- p. 291: "The tree calls her Rhodia, born in 1795, and names her mother as Elizabeth Boone (no. 147). The bond does not name her mother." became "She was also called Rhodia, reportedly born in 1795, and her mother was reportedly Elizabeth Boone (no. 147)."

### Robert Glass and Elizabeth Fulton

- p. 293: "The family tree gives his birth as 1735, which cannot be right, since the same tree has him marrying in 1741." removed
- p. 293: ", in 1741 by the family tree." became ", reportedly in 1741."
- p. 293: "the Sarah who survived him, since compiled genealogies call her Sarah Elizabeth Fulton." became "the Sarah who survived him."
- p. 293: "Cartmell does not say which Glass this was." became "Which Glass this was is not known."
- p. 293: "A published abstract of the will shows the rest." removed
- p. 294: "The tree says Robert is buried" became "Robert is reportedly buried"
- p. 294: "The family chart, as Cartmell printed it, says they reared thirteen." became "They reportedly reared thirteen."
- p. 294: "The family tree names the other three as Joseph, James and John." became "The other three were reportedly Joseph, James and John."

### Shorter Lives (258)

- p. 296, subtitle of Jerry and Amanda Rogers: "parents, by the tree" became "reported parents"
- p. 297: "was born in 1718 in Essex County, Virginia, by the family tree, which makes him a son of" became "was reportedly born in 1718 in Essex County, Virginia, a son of"
- p. 297: "and gives him a brother named Thomas." became ", with a brother named Thomas."
- p. 297: "This is probably the same man, since the age fits." became "This is probably the same man."
- p. 297: "One genealogy gives their marriage as 13 November 1744. The family tree puts her birth between 1710 and 1733 and her death between 1773 and 1824." became "They reportedly married on 13 November 1744. She was reportedly born between 1710 and 1733 and died between 1773 and 1824."
- p. 297: "born on 25 July 1750 by the family tree," became "reportedly born on 25 July 1750,"
- p. 297: "Benjamin's will, as printed in 1926, calls her" became "Benjamin's will calls her"
- p. 297: "A letter from Winchester in 1961 also reports that the will names Elizabeth, and that her own will of 1819 refers" became "Her own will of 1819 reportedly refers"
- p. 297: "Neither has been shown to be Benjamin's relation." became "Neither is known to be Benjamin's relation."
- p. 297: "The family tree names Jerry Rogers" became "Family accounts name Jerry Rogers"
- p. 297: "The tree gives no dates or places for Jerry or Amanda. It also does not explain why their daughter is called Modock and not Rogers. Other researchers usually write the name Moredock, suggested partly by her son's middle name, and give her parents as unknown. No record of Jerry or Amanda Rogers has been found, and the link should be treated as unproven." became "No dates or places are known for Jerry or Amanda, and it is not known why their daughter is called Modock and not Rogers. The name is also written Moredock. The link is uncertain."

### Samuel Glass and Mary Gamble

- p. 299: "The family tree gives Samuel's birth as 1690 at Banbridge, on the River Bann in County Down, and Mary's as 1694 in Ireland, with a marriage in 1707. The tree alone gives Samuel the middle name Fielding." became "Samuel was reportedly born in 1690 at Banbridge, on the River Bann in County Down, and Mary in 1694 in Ireland, and they are said to have married in 1707."
- p. 299: "A Belfast newspaper item of 1877, which Cartmell quotes, says" became "A Belfast newspaper item of 1877 says"
- p. 299: "No ship's list has been found." removed
- p. 299: "One online tree says they sailed from Drogheda and reached Chester County on 4 June 1734, which is unproven and a year early." removed
- p. 300: "No record of Samuel alive after May 1751 has been found. He died between then and about 1755 without a will. The family tree's 1767 is too late." became "Samuel died between May 1751 and about 1755 without a will."
- p. 300: "No death date for Mary is known, and no original record that names her has been found." became "No death date for Mary is known."
- p. 302: ", by their parents' wills; a later history lists Robert, Sarah, Mary, Elizabeth and Joseph." became ", and perhaps Elizabeth."
- p. 302: "The historian T. K. Cartmell later wrote that the suit ran ten years and that Cartmell lost because he had signed Glass's petition. The court books show about five and a half years and no such petition." became "The suit ran about five and a half years."
- p. 303, also in the archive, no. 7: "; gravestones show in the photograph, so it is kept for research" removed
- p. 303, also in the archive, no. 9: "Other pages saved from" became "Other pages from"

### Shorter Lives (516)

- p. 305: "is given by the family tree as born in 1634" became "was reportedly born in 1634"
- p. 305: "No record of a Scottish birth has been found." removed
- p. 305: "The tree gives his death as 21 August 1728." became "He reportedly died on 21 August 1728."
- p. 305: "by family histories in Rappahannock County" became "reportedly in Rappahannock County"
- p. 305: "is called Margaret Vawter in the tree, born in England in 1672. This is unproven." became "may have been Margaret Vawter, born in England in 1672."
- p. 305: ", but no record seen names the younger Robert's wife." became ", but whether she was the younger Robert's wife is not certain."
- p. 305: "Family histories make Benjamin (no. 258), born in 1718, their son; no record naming him as their child has been seen. One lists John" became "Benjamin (no. 258), born in 1718, was reportedly their son. Their other children were reportedly John"
- p. 305: "as other children." removed
- p. 305: "The family tree makes John and Elizabeth Glass the parents" became "John and Elizabeth Glass were reportedly the parents"
- p. 305: "The dates it gives them cannot all be true, and the link should be treated as unproven." became "The dates given for them cannot all be true, and the link is uncertain."
- p. 305: "Online trees do not agree with one another. Some give John's birth as 1641, and Elizabeth's as 1622 or 1640, without citing records. The early family histories name Samuel but not his parents." became "Other accounts give John's birth as 1641, and Elizabeth's as 1622 or 1640."
- p. 305: "What is better supported is the place. Samuel Glass" became "Samuel Glass"

### Jay Hunter and Sarah Mae Trent

- p. 308, caption of figure 1: "by the online caption’s order, Jay is second left, back." became "Jay is probably second left, back."
- p. 309: "A note in the family tree says the family lived for a while" became "The family reportedly lived for a while"

### John Wesley Hunter and Anna Lee Shelton

- p. 321: "The family tree gives her maiden name as Jumper; his death certificate gives it as Mosley." became "Family accounts give her maiden name as Jumper; his death certificate gives it as Mosley."

### Emory Trent and Ophelia Lowthorp

- p. 333: ", and the family tree gives her the nickname "Grannybob"." became ", and her nickname was reportedly "Grannybob"."
- p. 334: "The tree lists eight." became "They reportedly had eight."
- p. 334: "The tree also gives him a marriage to Annie Merle Burkett." became "He was reportedly also married to Annie Merle Burkett."
- p. 334: "(a second entry says 1915)" became "(or 1915)"
- p. 334: "The tree cites handwritten pages by Myrtle Trent, dated 1923, for Raymond. The pages are not in the family archive." removed

### John James Hunter and Margaret Mosley

- p. 341: "The family tree calls her Margaret Jumper" became "Family accounts call her Margaret Jumper"
- p. 341: "The date of their marriage has not been confirmed." became "The date of their marriage is not certain."
- p. 341: "The tree also names a daughter, Emma C. Hunter," became "There was reportedly also a daughter, Emma C. Hunter,"

### Thomas Shelton and Rachel Wood

- p. 345: "A note in the family tree says that Thomas and his family moved from Delta County to Coleman County in 1906, and that the county tax roll of 1907 lists him" became "Thomas and his family reportedly moved from Delta County to Coleman County in 1906, and the county tax roll of 1907 reportedly lists him"
- p. 345: "The family tree says that Thomas died at Burkett on 20 November 1911." became "Thomas reportedly died at Burkett on 20 November 1911."
- p. 345: "(the tree spells it Priess)" became "(also spelled Priess)"
- p. 346: "The tree's birth dates for James and Anna Lee, and for Elizabeth and Will, fall close enough together that they are either twins or one date in each pair is wrong." became "James and Anna Lee, and Elizabeth and Will, may have been pairs of twins; if not, one birth date in each pair is wrong."

### James K. Polk Trent and Mary Delilah Parsons

- p. 351: ", and no military record confirms either story." became ", and neither story is certain."
- p. 351: "The tree gives James and Mary two sons." became "James and Mary reportedly had two sons."

### James Francis Lowthorpe and Ophelia Moore

- p. 357: "; the family tree calls him Churchill)" became "; also called Churchill)"
- p. 357: "whom the tree names as his mother" became "whom family accounts name as his mother"
- p. 357: "The tree names her mother as Mathilda" became "Her mother was reportedly Mathilda"
- p. 357: "The tree's date of 1827 for William's death is wrong: he made his will in 1883." removed
- p. 358: "Their children in the tree are James Wilson Jr." became "Their children were reportedly James Wilson Jr."

### Shorter Lives (86)

- p. 365: "The family tree does not say where they were born or married, or when either of them died." became "Where they married and when either of them died are not known."
- p. 365: "The tree lists ten children with their birth dates:" became "They reportedly had ten children:"
- p. 365: "The tree gives their wedding day as 13 May, with no year." became "They reportedly married on a 13 May; the year is not known."
- p. 365: "No record of the Creek War service or of a medical practice is in the family archive." removed
- p. 365: "It gives a widow's file number, 24000, and does not show that a pension was granted." became "Whether a pension was granted is not known."
- p. 366: "A 1998 RootsWeb posting by Joyce M. Trent names him as a son of Blake and Sabra." became "He was reportedly a son of Blake and Sabra."
- p. 366: "The tree names his mother as Margaret Elizabeth Young" became "His mother was reportedly Margaret Elizabeth Young"
- p. 366: "Her parents are not proved, but" became "Her parents are not certain, but"
- p. 366: "An abstract of an 1894 Giles County court case says" became "An 1894 Giles County court case says"
- p. 366: "The tree has him born after 1850, but he was very likely the William T. Parsons who was 11 in the census of that year," became "He was very likely the William T. Parsons who was 11 in the census of 1850,"
- p. 366: "The 1894 abstract names" became "The 1894 court case names"
- p. 368: "The family tree calls him Churchill;" became "Family accounts call him Churchill;"
- p. 368: "The family tree says Lucy was born" became "Family accounts say Lucy was born"
- p. 368: "whom the tree calls only Cleveland. The tree says he was born in Missouri;" became "whom family accounts call only Cleveland. Family accounts say he was born in Missouri;"
- p. 368: "whom the tree calls Rebecka. The tree gives her birthday as 17 March 1812 and a Simpson family Bible, as printed in 2005, 23 March 1813;" became "whom family accounts call Rebecka. Her birthday is given as 17 March 1812 and, in a Simpson family Bible, as 23 March 1813;"
- p. 368: "The tree has them marrying in Giles County, Tennessee, on 24 December 1833." became "They reportedly married in Giles County, Tennessee, on 24 December 1833."
- p. 370: "The tree's death dates, 1827 for William and 1865 for Mathilda, are wrong: she was living when he died." became "Mathilda was living when he died."
- p. 370: "The tree puts his death in Amherst County between 9 April 1794 and 17 October 1796." became "He reportedly died in Amherst County between 9 April 1794 and 17 October 1796."
- p. 370: "The tree dates his death 1 January 1800. It says Hannah was born in 1778 and died on 27 November 1854." became "He reportedly died on 1 January 1800. Hannah was reportedly born in 1778 and died on 27 November 1854."
- p. 372: "the same day the tree gives for Eady's wedding." became "reportedly the same day as Eady's wedding."
- p. 372: "The tree spells him "Christover"." became "His first name is also spelled "Christover"."
- p. 372: "The tree makes him William's son, but that link is not proven." became "He was reportedly William's son, but that is uncertain."
- p. 372: "The tree names Joseph's mother as Margaret" became "Joseph's mother was reportedly Margaret"
- p. 372: "and also gives Thomas a wife named Susan," became ", and Thomas reportedly also had a wife named Susan,"
- p. 372: "is doubtful, and no record of it has been seen." became "is doubtful."
- p. 372: "Asa Wilburn Moore in the family tree," became "reportedly Asa Wilburn Moore,"
- p. 372: "The tree calls his wife" became "Family accounts call his wife"
- p. 372: "Rebecca Buckley, as other family researchers name her." became "Rebecca Buckley."
- p. 372: "and the same page shows a Pilkinton family" became "and close by was a Pilkinton family"
- p. 374: "Family researchers list John" became "Their other children were reportedly John"
- p. 374: "as other children. The link rests on their family trees and notes, not on a record naming William as Asa's son." removed
- p. 374: "The family tree calls her Rebecka" became "Family accounts call her Rebecka"
- p. 374: "a Simpson family Bible, as printed in a family newsletter in 2005." became "a Simpson family Bible."
- p. 370: ", so her link to both is unproven" became ", so she may not have been their mother"

### Paul Hamner and Alma Dittmar

- p. 382: "The person who signed as attending the birth appears to be an Alma Kruemcke." became "An Alma Kruemcke appears to have attended the birth."
- p. 386: "No record shows him overseas or at sea." became "He does not appear to have been overseas or at sea."
- p. 390, also in the archive, no. 51: "It does not name Paul." removed
- p. 412, caption of figure 45: "obituary, complete copy." became "obituary."

### Edwin Hamner and Sue Smith

- p. 420: "It has not yet been read." removed
- p. 420, also in the archive, no. 22: ", kept for research" removed

### Lucile and Edward Hamner

- p. 447, caption of figure 23: "Edward, at left by the caption, teaches" became "Edward, at left, teaches"
- p. 464, caption of figure 41: "Lucile Hamner is at the right, by the caption." became "Lucile Hamner is at the right."

### Edward Daniel Hamner and Mary Eliza Pilant

- p. 513: "The family tree has him marry Frances A. Stone in Albemarle on" became "He reportedly married Frances A. Stone in Albemarle on"
- p. 513: "One public tree says Frances died in July 1855. No record of her death has been seen." became "Frances reportedly died in July 1855."
- p. 514: "The family's copy of a golden wedding story says" became "A golden wedding story says"
- p. 516: "The tree names eight." became "Eight are known by name."
- p. 516: "These eight match the living children of the 1909 story. The names of the other six have not been found." became "These are probably the eight living children of the 1909 story. The names of the other six are not known."
- p. 516, also in the archive, no. 15: ", kept for research" removed

### Judge Edward Josiah Hamner

- p. 525: "The family tree gives his birth as 1862, during the war." became "He was probably born in 1862, during the war."
- p. 525: ", so the later year is probably right." removed

### John Lyle Smith and Sarah Murray

- p. 548, also in the archive, no. 12: "No portrait of either is in the archive." removed

### Robert, Lyle and Urbin Smith

- p. 573: "His sister's history, the family tree and his obituary give" became "His sister's history and his obituary give"
- p. 603, caption of figure 32: "The middle portrait, matched by the order of the names." became "Probably the middle portrait."
- p. 612, caption of figure 52: ", as far as page one." became ", page one."

### Turner Hamner and Ann Stone

- p. 623: "The family tree has them marry in Fluvanna County on 4 July 1827. The record itself has not been seen." became "They reportedly married in Fluvanna County on 4 July 1827."
- p. 623: "The tree gives them four children:" became "They reportedly had four children:"
- p. 623: "She may be the daughter the tree calls Elizabeth." became "She may be the same daughter as Elizabeth."
- p. 624: ", though the register does not say so." removed
- p. 624: "His age is written as 68, which cannot fit a man with a son born in 1830. The clerk may have written 86 backward." became "His age is written as 68, perhaps 86 written backward."
- p. 624: ", but no record joins him to any of them." became ", but how he was related to them is not known."
- p. 624: "One public family tree makes him the son of" became "He is sometimes said to be the son of"
- p. 624: "Possible fathers for whom there is no evidence yet include" became "Other possible fathers include"
- p. 624: "The published families of Turner Hamner Sr. of Georgia, Jeremiah, Samuel, William, and Henley Hamner who married Elizabeth Wingfield do not list him either, though such lists can leave people out." removed
- p. 624: "The family tree calls her Annie Shores." became "She was also called Annie Shores."

### Josiah Pilant and Lenora Balance

- p. 629: "The name and place make it very likely that this was Josiah, but it is not proved." became "This was very likely Josiah."

### Robert Thomson Smith and Harriet Wright

- p. 636: "Some family trees say she took her children to Texas. The family history does not support this: John Lyle went after her death." became "John Lyle went to Texas after her death."
- p. 637: ", a claim that has not been proved." became ", which is uncertain."
- p. 637: "The family history says she died about 1870; the family tree says 8 March 1875, at Lexington." became "She died about 1870 or, by another account, on 8 March 1875, at Lexington."

### Shorter Lives (frederick ogden nash)

- p. 643: "Harriet Smith's family history records the link. It makes him a third cousin" became "He was a third cousin"
- p. 643: "The family tree traces his mother's line to William's brother Joseph." became "His mother's line reportedly went back to William's brother Joseph."
- p. 646: "The family tree gives his wife's name as Lulu Darst. A note in it says that he left a widow and four little girls, and places them in Ferguson, Missouri, in 1930." became "His wife was reportedly Lulu Darst. He reportedly left a widow and four little girls, who were in Ferguson, Missouri, in 1930."

### Walter Murray and Frances Warren

- p. 649: "Some family trees say 1791, which the records do not support." removed
- p. 649: "His mother is not proved." became "His mother is not known for certain."
- p. 649: "The family history gives the wedding as 6 March 1820; the bond shows the year is wrong." removed
- p. 649: "Harriet thought Frances and Mrs. Pleasants might have been sisters; records suggest instead that Walter's own sisters had married Pleasants men." became "Walter's own sisters had probably married Pleasants men."
- p. 650: "; nothing from the freed people has been found." became "; the freed people's own account is not known."
- p. 650: "; the family history says 11 February. A list of the stones at Oakwood gives his date of death as 11 December 1857, but he was counted in 1860 and bought the wagon in 1862, so that year is wrong." became ", reportedly on 11 February."
- p. 652: ", born 10 January 1821 by the family's record, which is four years before the marriage bond. The date is not resolved." became ", reportedly born 10 January 1821, four years before the marriage bond."
- p. 652: "(4 March 1829 to 6 April 1868, by the list of stones at Oakwood; the tree says 1824 to 1858)" became "(probably 4 March 1829 to 6 April 1868)"
- p. 654, also in the archive, no. 23: "; the death year on his is wrong" removed

### Daniel Stone and Alley Shores

- p. 659: "The family tree calls her Annie; she also appears as Alice." became "She was also called Annie or Alice."

### Elisha Pilant and Casandria Martin

- p. 665: "The tree has him die in Halifax County before 1777, which does not fit that war service." became "He is also said to have died in Halifax County before 1777."
- p. 665: "The tree gives them seven children:" became "They reportedly had seven children:"
- p. 665: "The tree gives 1777 and the 1889 sketch 1770." became "He was born in 1770 or 1777."
- p. 665: "The tree has her born in 1782 in North Carolina or Pennsylvania; the sketch says North Carolina, 1780." became "She was born about 1780, probably in North Carolina."
- p. 665: "Casandria died in 1854, the tree says in Robertson County." became "Casandria died in 1854, reportedly in Robertson County."
- p. 665: "Elisha died in 1863, the tree says at Coopertown." became "Elisha died in 1863, reportedly at Coopertown."
- p. 665: "The tree gives them eleven children." became "They reportedly had eleven children."
- p. 665: "The tree lists a George (1810 to 1887) who died in Houston." became "A George (1810 to 1887), who died in Houston, may have been another son."
- p. 666: "The tree has him die in Houston in 1902." became "He reportedly died in Houston in 1902."
- p. 666: "A note in the tree says that Jethro was killed" became "Family accounts say that Jethro was killed"
- p. 666: "Apart from the 1827 grant and the 1889 sketch, these facts rest on the family tree." removed

### William Smith and Mary Eleanor Halley

- p. 669: "was born, by the family tree, on" became "was reportedly born on"
- p. 669: "Another source puts this William's birth about 1760, and nothing found so far settles it." became "By another account this William was born about 1760."
- p. 669: ", by the family tree also in Overwharton Parish." became ", reportedly also in Overwharton Parish."
- p. 669: ", whom the tree calls Mary Eleanor Thomson." became ", also called Mary Eleanor Thomson."
- p. 669: "One hand-drawn family tree calls her Mary Elizabeth on a later page; the other records say Mary Eleanor." removed
- p. 669: "His will is dated 18 October 1806 in a published abstract." became "His will is dated 18 October 1806."
- p. 669: "The tree's date for his death, 17 September 1840, cannot be right and may belong to his son William." removed
- p. 670: ", but the tree makes him a son." became ", but family accounts make him a son."

### Shorter Lives (enoch smith)

- p. 674: "The family archive does not show when Israel and Susanna were born or died. Some family trees call his wife Georgianna and place them in Tennessee; the family history does not support either." became "When Israel and Susanna were born or died is not known."

### Henry Smith and Sarah Crosby

- p. 677: "The family tree also gives him service in 1776 in the 12th Virginia Regiment. He would have been about 61, so that record probably belongs to another Henry Smith and is not proven for him." became "A Henry Smith served in 1776 in the 12th Virginia Regiment. This Henry would have been about 61, so that was probably another man."

### Nathaniel Halley and Mary Thompson

- p. 681: "The family tree says he was born in Scotland; no record of that has been found." became "He was reportedly born in Scotland."
- p. 681: "The family tree calls her Mary Eleanor Thomson," became "Family accounts call her Mary Eleanor Thomson,"
- p. 682: "The tree says he was born in Scotland; no record of that has been found." became "He was reportedly born in Scotland."

### John Anton Dittmar and Mathilde Beck

- p. 687: "A wedding portrait that a descendant posted online is captioned as John Anton and Mathilde; it is probably them." became "A wedding portrait is probably of John Anton and Mathilde."

### George Dittmar and Emilie Wende

- p. 710, caption of figure 1: "Emilie Wende, as labelled online." became "Probably Emilie Wende."
- p. 711: "The family tree traces the boy from Indianola to New Braunfels" became "The boy reportedly went from Indianola to New Braunfels"
- p. 712: "The family tree gives them eleven children." became "They reportedly had eleven children."

### Joseph Beck and Mathilde Neuman

- p. 723: "No army record has been found, and the rank would be" became "The rank would be"
- p. 723: "A note in the family tree says she was orphaned" became "Family accounts say she was orphaned"
- p. 724: "The family tree also gives her a marriage to a man named Riley, with four children and no dates," became "She was reportedly also married to a man named Riley, with four children,"

### Martin Dittmar and Catherine Oschmann

- p. 739: "; a published index of immigrants names Weidebrunn." became ", reportedly from Weidebrunn."
- p. 739: "The index gives their ages as" became "Their ages were given as"
- p. 739: ", which does not agree with the age of 48 in the index." became ", though he was listed as 48 in 1845."
- p. 739: "The family tree places his death at Indianola or Galveston." became "By another account he died at Indianola or Galveston."
- p. 740: "The date of her death is not proven." became "The date of her death is not known."

### Carl Wende and Agnes Przygode

- p. 745: "A family report gives the day as the 15th." became "The day was reportedly the 15th."
- p. 745: "According to the family report she spent" became "She reportedly spent"
- p. 745: "The family has it in an English translation by an unknown hand; the German original has not been found." became "It survives in an English translation by an unknown hand."
- p. 746: "The county deed records show that on 8 October" became "On 8 October"
- p. 748: "reads, as copied," became "reportedly reads,"

### Timeline

- 1852: "John Lyle Smith comes to Texas, by a tribute printed at his death." became "John Lyle Smith reportedly comes to Texas."

## Left for Chris to decide

Nothing here was changed.

### Dates and facts that conflict

- p. 103, Taylor Glass: he moved to Austin "at 18" or in 1927; he left high school, but the 1940 census "appears to give him four years".
- p. 103, Taylor Glass: Polar opened in 1933 ("the family tree and a 1955 film"), 1932 or when he was 21. Suggestion: "probably in 1933".
- p. 169, Robert David Glass: he reached Bastrop on 1 January 1856 or 23 January 1858.
- p. 170, Robert David Glass: he died on 10 or 11 September 1924.
- p. 195, Hardenia Nolen: born in 1814, but the censuses "would put it later". The same question is on p. 249.
- p. 205, Robert Carley: he came to America in 1867 by the memorial page; the text also gives an earlier date.
- p. 218, Henry Skaggs: the dates for Louise and Robert are eight months apart, "so at least one is probably wrong".
- p. 218, Ellen Skaggs: she died on 3 April by her gravestone or 1 April by the Annals of Travis County.
- p. 230, Samuel Fielding Glass: whether the 1,190 acres and the house belonged to the father or the son.
- p. 257, Samuel Glass: the log house dates from about 1797 or 1798, or from 1790.
- p. 266, Jimmy Gentry: "A speaker at the statue dedication gave the date as 21 April; the family tree has 21 May."
- p. 279, Thomas Glass: "The Rose Hill register file says he died in February 1862; the family tree says November 1861." Page 280 repeats "by the register's date".
- p. 302, the Glass mill: "Zartman dates the first Glass mill ... to 1757; the caption in Cartmell's book says Samuel built a mill in 1740."
- p. 309, Emory Wesley Hunter: born on 26 October 1927 "(his death certificate says the 25th)".
- p. 365, Rachel Wood: her birthday is 15 or 19 August 1849.
- pp. 368 and 374, Mathilda Simpson: born on 17 March 1812, 23 March 1813 or about 1816.
- p. 469, Lyle Hamner: when his ship was at Normandy, by Harriet and by two British lists.

### Sentences and labels that could go either way

- p. 229, Samuel Fielding Glass: "Gentry did not say which S. F. Glass" he meant.
- p. 300 and p. 302: "Zartman says", "By Zartman's account" and "when he wrote". These name a local historian as the teller, so they stayed.
- p. 351, James K. Polk Trent: the chapter subtitle, "A soldier's story, unproven".
- p. 624, Turner Hamner: the paragraph that begins "Descendants have asked the question for years", about Sherri Hamner Hutson and Coleman on an online forum in 2008 and 2009. It is about the research, but it is also a story about Coleman. Suggestion: remove it.
- p. 746, Agnes Wende's letter: "The translation reads "fifter acres.""
- p. 748, the Wendes: "In 2002 one of his descendants sent the Texas family the names of Agnes's parents."
- pp. 169 and 198: "He should not be confused with his uncle" and "He is not the same man as his uncle". These help the reader keep two men apart.
- pp. 225 and 242: archive labels that describe the file, such as "A second scan of the Campbell and Reed marriage register page".
- p. 744: the caption "Agnes's letter as the family has it, in a genealogy report on Agnes Charlotte Przygoda".

### Pages and site labels

- p. 766, "A note on sources". The whole page is about the research. If it stays, the sentence most like the ones removed is "Online family trees are the weakest source used here, and anything resting only on one should be checked before it is repeated."
- The numbering page: "Pictures are shown where they can be read; most handwriting, whole newspaper pages and long records are listed."
- Site labels in `js/`: "Listed in the book, not shown"; "Added from the archive"; "Not in the printed book. These captions were written for this edition."; "Redrawn from the book's map"; "Bars follow the years printed with each name; a fading end means the book gives no date."
- The map: "Earliest place known; arrival in America not recorded" and "No landing is recorded for the Becks of Silesia." Page 723 says Joseph Beck landed at Galveston in 1873, so the second looks wrong.

### A typing error, not research talk

- p. 181, Robert Monroe Skaggs: "She was 21 and he was 33.," has a stray comma before the reference numbers.
