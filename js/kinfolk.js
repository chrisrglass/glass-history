/* Relatives the book names only inside its family passages, so that each can be found by name.
   "parent | child | child": the parent is an ancestor number or a name above. + son, - daughter. Facts as the book gives them. */
"use strict";
/* people who married in: "name | whom they married | other names to find them by" */
const MARRIED = [
  ["Todd Powell Primm", "1a"], ["Alison Marie Jordahl", "1b", "Glass"], ["Travis Austin Pittman", "1c"],
  ["Augus Gu", "Joshua Bryan Austin Primm", "Primm"], ["Carlos Llanos", "Clarissa Faye Grace Primm"], ["Michael Reid", "Abigail Alma Joy Primm"],
  ["John Rustin McAdams", "Linda Louise “Penny” Glass"], ["Gwendolyn Doering", "Horace Monroe Glass", "Glass"], ["Laura Louise Hodge", "robert-taylor-glass"],
];
const KINFOLK = `
4 | Linda Louise “Penny” Glass - born 1948
8 | Jewel Agnes “Judy” Glass - 1912-1995 | Horace Monroe Glass + 1916-1978 | Willie Ruby Glass - 1918-1919
Linda Louise “Penny” Glass | Charles McAdams + | James McAdams + | Christine McAdams -
Horace Monroe Glass | Gary Monroe Glass + born 1947 | David Glass + 1949-1972 | Helen Carley Glass - born 1953 | Mary Love Glass - born 1959
Abigail Alma Joy Primm | Blossom Haven Emery - born 2023
16 | Fanny Henley Glass - 1880-1913 | Annie Jane Glass - born 1884 | Earl Carley Glass + 1886-1961 | William Lamont Glass + 1888-1947 | Samuel Fielding “Sam” Glass + 1890-1976 | Mary Alice Glass - 1892-1982 | Winnie Davis Glass - 1895-1991 | James Turner “Jim” Glass + 1903-1987
Samuel Fielding “Sam” Glass | Alice Elizabeth Glass - | John David Glass + | Samuel Fielding Glass II + | Cecil Charles Glass + | Edith Elaine Glass - | Iris Lorain Glass -
18 | Oscar Monroe Skaggs + 1890-1891 | Tony Day Skaggs + 1894-1918 | Ruby Alice Skaggs - 1897-1979 | Alta Mae Skaggs - 1904-1905
Tony Day Skaggs | Garland D. Skaggs 1913-1988 | Lena Mae Skaggs - born 1915 | J. D. Skaggs + 1917-1995
Ruby Alice Skaggs | Alta Mae Sartin - born 1917 | Lucille Ella Sartin - born 1919 | Dorothy Nell Sartin - born 1930 | Shirley Sartin - born 1934
10 | Emory Wesley Hunter + 1927-1928 | Norma Lee Hunter - born 1929 | Lawrence W. Hunter + 1931-1931 | Don Hunter + born 1941
20 | Hilliard Benjamin Hunter + 1899-1941 | Kenneth J. Hunter + 1900-1901 | Charles William Hunter + born 1904 | Ella Mae Hunter - 1905-1972 | Sarah Elizabeth Hunter - 1907-1908 | John Wesley “Dub” Hunter Jr. + 1908-1997 | Alfred Arlin “Buck” Hunter + 1910-1994 | Richard Earl “Dick” Hunter + 1912-1981 | Ruby Hunter - born 1913 | Arthur S. Hunter + 1919-1921 | Helen Inez Hunter - born 1921
Hilliard Benjamin Hunter | Charley Mary Hunter - | Hilyard Victor Hunter + | Weldon Hunter + | Bobby Lee Hunter
Charles William Hunter | Betty Jane Hunter - | Charles William Hunter Jr. + | Johnnie James Hunter | Esther Aileen Hunter - | Anna Marie Hunter -
John Wesley “Dub” Hunter Jr. | Kenneth Wayne Hunter +
Alfred Arlin “Buck” Hunter | Mary Elizabeth Hunter - | Richard Arlin Hunter +
Richard Earl “Dick” Hunter | William Earl Hunter +
Ruby Hunter | Mary Joe Arrowood -
Helen Inez Hunter | Linda Sue Gafford - | Sandra Kay Gafford - | Patricia Ann Gafford -
22 | William Cody Trent + 1900-1949 | Lillian Hazel Trent - born 1902 | Herman Orris “H.O.” Trent + born 1907 | James Emory “Little James” Trent + 1909-1913 | Lelia Eunice Trent - 1911-2003 | Raymond “Ray” Trent + born 1916 | Julian Marcus “J.M.” Trent + born 1918
William Cody Trent | Frank Trent + | Walter Emory Trent + | Evelyn Trent - | Fredric Cody Trent +
Lillian Hazel Trent | Hazle Anita Maples - | Betty Leal Maples -
Herman Orris “H.O.” Trent | Vernon Gail Trent | Orris Wayne Trent + | Wanda Grace Trent - | Verlene Vail Trent -
Lelia Eunice Trent | Melva Lurlie Yates - | Melvin Cody Yates + | Myrtle Bell Yates - 1940-1940 | Linda Carol Yates - | Sharon Olivia Yates -
Raymond “Ray” Trent | Billie Ray Trent | Peggy Joyce Trent - | Wayland Curtis Trent + | Glenda Faye Trent -
Julian Marcus “J.M.” Trent | Bobby Glen Trent + | Martha Jean Trent - | Patricia Ruth Trent - | Mary Ann Trent -
14 | John Albert Dittmar + 1914-1974 | Edna Dittmar -
28 | William Martin Dittmar + 1869-1931 | Catherine Dittmar - 1871-1881 | Annie Dittmar - 1873-1947 | George B. Dittmar + 1876-1953 | Rosa Dittmar - 1877-1946 | Emily Dittmar - 1882-1959 | Mary Dittmar - 1885-1958 | Frank Dittmar + 1888-1953 | Clara Dittmar - 1890-1977 | Paul Dittmar +
24 | Carrie Beatrice Hamner - 1860-1943 | Mary Elizabeth Hamner - born 1869 | Katherine Hamner - 1871-1947 | Frederick William Hamner + born 1880 | Edna Lenora Hamner - 1883-1964 | Margaret Sealey Hamner - 1890-1919
Carrie Beatrice Hamner | Harry Pilant Grimmer +
26 | Mary Eleanor Smith - 1861-1954 | Lee Wright Smith + born 1866 | Emma Devine Smith - 1868-1952
George Lyle Smith | Paul Cooper Smith + born 1889 | Lucile Smith - born 1893 | Lyla Smith - born 1895 | Cleone Smith - 1905-1907
32 | Samuel Fielding Glass + 1834-1914 | William Scruggs Glass + 1839-1916 | Sarah Jane Glass - born 1841 | Mary Adelia Glass - 1845-1886 | James Turner Glass + 1848-1876 | Hector Henley Glass + 1852-1931
Hector Henley Glass | Mamie Glass - | James Glass + | Walter Glass + | Horace Glass + | Hector Glass Jr. + | Elizabeth Glass - | Charlie Glass
`;
