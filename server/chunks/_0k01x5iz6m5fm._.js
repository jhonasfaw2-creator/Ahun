(()=>{"use strict";module.exports=[10531,(a,b,c)=>{var d,e,f,g;Object.defineProperty(c,"__esModule",{value:!0}),c.CronDate=c.DAYS_IN_MONTH=c.DateMathOp=c.TimeUnit=void 0;let h=a.r(95057);(f=d||(c.TimeUnit=d={})).Second="Second",f.Minute="Minute",f.Hour="Hour",f.Day="Day",f.Month="Month",f.Year="Year",(g=e||(c.DateMathOp=e={})).Add="Add",g.Subtract="Subtract",c.DAYS_IN_MONTH=Object.freeze([31,29,31,30,31,30,31,31,30,31,30,31]);class i{#a;#b=null;#c=null;#d=null;constructor(a,b){let c={zone:b};if(a||0===a?a instanceof i?(this.#a=a.#a,this.#b=a.#b,this.#c=a.#c,this.#d=a.#d):a instanceof Date?this.#a=h.DateTime.fromJSDate(a,c):"number"==typeof a?this.#a=h.DateTime.fromMillis(a,c):(this.#a=h.DateTime.fromISO(a,c),this.#a.isValid||(this.#a=h.DateTime.fromRFC2822(a,c)),this.#a.isValid||(this.#a=h.DateTime.fromSQL(a,c)),this.#a.isValid||(this.#a=h.DateTime.fromFormat(a,"EEE, d MMM yyyy HH:mm:ss",c)),this.#a.isValid||(this.#a=h.DateTime.fromHTTP(a,c))):this.#a=h.DateTime.local(),!this.#a.isValid)throw Error(`CronDate: unhandled timestamp: ${a}`);b&&b!==this.#a.zoneName&&(this.#a=this.#a.setZone(b))}static #e(a){return a%4==0&&a%100!=0||a%400==0}get dstStart(){return this.#b}get dstStartLandingHour(){return this.#c}clearDstStart(){this.#b=null,this.#c=null}get dstEnd(){return this.#d}set dstEnd(a){this.#d=a}addYear(){this.#a=this.#a.plus({years:1})}addMonth(){this.#a=this.#a.plus({months:1}).startOf("month")}addDay(){this.#a=this.#a.plus({days:1}).startOf("day")}addHour(){this.#a=this.#a.plus({hours:1}).startOf("hour")}addMinute(){this.#a=this.#a.plus({minutes:1}).startOf("minute")}addSecond(){this.#a=this.#a.plus({seconds:1})}subtractYear(){this.#a=this.#a.minus({years:1})}subtractMonth(){this.#a=this.#a.minus({months:1}).endOf("month").startOf("second")}subtractDay(){this.#a=this.#a.minus({days:1}).endOf("day").startOf("second")}subtractHour(){this.#a=this.#a.minus({hours:1}).endOf("hour").startOf("second")}subtractMinute(){this.#a=this.#a.minus({minutes:1}).endOf("minute").startOf("second")}subtractSecond(){this.#a=this.#a.minus({seconds:1})}addUnit(a){switch(a){case d.Year:return this.addYear();case d.Month:return this.addMonth();case d.Day:return this.addDay();case d.Hour:return this.addHour();case d.Minute:return this.addMinute();case d.Second:return this.addSecond()}}subtractUnit(a){switch(a){case d.Year:return this.subtractYear();case d.Month:return this.subtractMonth();case d.Day:return this.subtractDay();case d.Hour:return this.subtractHour();case d.Minute:return this.subtractMinute();case d.Second:return this.subtractSecond()}}invokeDateOperation(a,b){if(a===e.Add)return void this.addUnit(b);if(a===e.Subtract)return void this.subtractUnit(b);throw Error(`Invalid verb: ${a}`)}getDate(){return this.#a.day}getFullYear(){return this.#a.year}getDay(){let a=this.#a.weekday;return 7===a?0:a}getMonth(){return this.#a.month-1}getHours(){return this.#a.hour}getMinutes(){return this.#a.minute}getSeconds(){return this.#a.second}getMilliseconds(){return this.#a.millisecond}getUTCOffset(){return this.#a.offset}isDstTransitionDay(){let{zone:a}=this.#a,b=this.#a.startOf("day").toMillis();return a.offset(b-1e3)!==this.#a.endOf("day").offset}getRepeatedTimeShift(){let{zone:a,offset:b}=this.#a,c=this.#a.toMillis(),d=a.offset(c-864e5)-b;return d<=0||a.offset(c-6e4*d)!==b+d?0:d}skipRepeatedTime(){let a=this.getRepeatedTimeShift();if(0===a)return!1;let{zone:b,offset:c}=this.#a,d=Math.floor((this.#a.toMillis()-6e4*a)/1e3),e=Math.floor(this.#a.toMillis()/1e3);for(;e-d>1;){let a=Math.floor((d+e)/2);b.offset(1e3*a)===c?e=a:d=a}return this.#a=h.DateTime.fromMillis(1e3*d,{zone:b}),!0}setStartOfDay(){this.#a=this.#a.startOf("day")}setEndOfDay(){this.#a=this.#a.endOf("day")}getTime(){return this.#a.valueOf()}getUTCDate(){return this.#f().day}getUTCFullYear(){return this.#f().year}getUTCDay(){let a=this.#f().weekday;return 7===a?0:a}getUTCMonth(){return this.#f().month-1}getUTCHours(){return this.#f().hour}getUTCMinutes(){return this.#f().minute}getUTCSeconds(){return this.#f().second}toISOString(){return this.#a.toUTC().toISO()}toJSON(){return this.#a.toJSON()}#g(a,b){this.#a[a]!==b&&(this.#a=this.#a.set({[a]:b}))}setDate(a){this.#g("day",a)}setFullYear(a){this.#g("year",a)}setDay(a){this.#g("weekday",a)}setMonth(a){this.#g("month",a+1)}setHours(a){this.#g("hour",a)}setMinutes(a){this.#g("minute",a)}setSeconds(a){this.#g("second",a)}setMilliseconds(a){this.#g("millisecond",a)}toString(){return this.toDate().toString()}toDate(){return this.#a.toJSDate()}isLastDayOfMonth(){let{day:a,month:b}=this.#a;if(2===b){let d=i.#e(this.#a.year);return a===c.DAYS_IN_MONTH[b-1]-!d}return a===c.DAYS_IN_MONTH[b-1]}isLastWeekdayOfMonth(){let{day:a,month:b}=this.#a;return a>(2===b?c.DAYS_IN_MONTH[b-1]-!i.#e(this.#a.year):c.DAYS_IN_MONTH[b-1])-7}applyDateOperation(a,b,c){if(b===d.Month||b===d.Day){this.invokeDateOperation(a,b),this.clearDstStart(),a===e.Add&&24!==c&&this.getHours()>0&&(this.#b=0,this.#c=this.getHours());return}let f=this.getHours(),g=this.getUTCOffset();this.invokeDateOperation(a,b);let h=this.getHours(),i=(h-f+24)%24;a===e.Add&&this.getUTCOffset()>g&&i>=2?24!==c&&(this.#b=(f+1)%24,this.#c=h):0===i&&0===this.getMinutes()&&0===this.getSeconds()&&24!==c&&(this.dstEnd=h)}#f(){return this.#a.toUTC()}}c.CronDate=i,c.default=i},14397,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.CronExpression=c.LOOPS_LIMIT_EXCEEDED_ERROR_MESSAGE=c.TIME_SPAN_OUT_OF_BOUNDS_ERROR_MESSAGE=void 0;let d=a.r(10531);c.TIME_SPAN_OUT_OF_BOUNDS_ERROR_MESSAGE="Out of the time span range",c.LOOPS_LIMIT_EXCEEDED_ERROR_MESSAGE="Invalid expression, loop limit exceeded";class e{#a;#b;#c;#d;#e;#f;#g;#h=null;#i=!1;constructor(a,b){this.#a=b,this.#b=b.tz,this.#e=null!=b.startDate?new d.CronDate(b.startDate,this.#b):null,this.#f=null!=b.endDate?new d.CronDate(b.endDate,this.#b):null;let c=b.currentDate??b.startDate;if(null!=c){let a=new d.CronDate(c,this.#b);this.#e&&a.getTime()<this.#e.getTime()?c=this.#e:this.#f&&a.getTime()>this.#f.getTime()&&(c=this.#f)}this.#c=new d.CronDate(c,this.#b),this.#d=this.#c,this.#g=a}get fields(){return this.#g}static fieldsToExpression(a,b){return new e(a,b||{})}static #j(a,b){return b.some(b=>b===a)}#k(a,b){return a[b?a.length-1:0]}#l(a){let b=`${a.getFullYear()}-${a.getMonth()+1}-${a.getDate()}`;return this.#h===b||(this.#h=b,this.#i=a.isDstTransitionDay()),this.#i}#m(a,b,c){let e=this.#g.second.values,f=a.getSeconds(),g=this.#g.second.findNearestValue(f,c);null!==g?a.setSeconds(g):(a.applyDateOperation(b,d.TimeUnit.Minute,this.#g.hour.values.length),a.setSeconds(this.#k(e,c)))}#n(a,b,c){if(c&&this.#l(a)){let e=new d.CronDate(a);if(this.#o(e,b,c),e.getUTCOffset()>a.getUTCOffset()&&a.skipRepeatedTime())return}this.#o(a,b,c)}#o(a,b,c){let e=this.#g.minute.values,f=this.#g.second.values,g=a.getMinutes(),h=this.#g.minute.findNearestValue(g,c);if(null!==h){a.setMinutes(h),a.setSeconds(this.#k(f,c));return}a.applyDateOperation(b,d.TimeUnit.Hour,this.#g.hour.values.length),a.setMinutes(this.#k(e,c)),a.setSeconds(this.#k(f,c))}static #p(a,b){if(!b.isLastWeekdayOfMonth())return!1;let c=b.getDay();return a.some(a=>c===parseInt(a.toString().charAt(0),10)%7)}static #q(a,b){return a<=0||Math.ceil(b.getDate()/7)===a}next(){return this.#r()}prev(){return this.#r(!0)}hasNext(){let a=this.#d;try{return this.#r(),!0}catch{return!1}finally{this.#d=a}}hasPrev(){let a=this.#d;try{return this.#r(!0),!0}catch{return!1}finally{this.#d=a}}take(a){let b=[];if(a>=0)for(let c=0;c<a;c++)try{b.push(this.next())}catch{break}else for(let c=0;c>a;c--)try{b.push(this.prev())}catch{break}return b}reset(a){this.#d=a?new d.CronDate(a,this.#b):this.#c}stringify(a=!1){return this.#g.stringify(a)}includesDate(a){let{second:b,minute:c,hour:e,month:f}=this.#g,g=new d.CronDate(a,this.#b);return!!b.values.includes(g.getSeconds())&&!!c.values.includes(g.getMinutes())&&!!e.values.includes(g.getHours())&&!!f.values.includes(g.getMonth()+1)&&!!this.#s(g)&&(24===e.values.length||0===g.getRepeatedTimeShift())}toString(){return this.#a.expression||this.stringify(!0)}#s(a){let b=this.#g.dayOfMonth.isWildcard,c=this.#g.dayOfWeek.isWildcard,d=!c,f=e.#j(a.getDate(),this.#g.dayOfMonth.values)||this.#g.dayOfMonth.hasLastChar&&a.isLastDayOfMonth(),g=this.#g.dayOfWeek.nthDay,h=e.#j(a.getDay(),this.#g.dayOfWeek.values)&&e.#q(g,a)||this.#g.dayOfWeek.hasLastChar&&e.#p(this.#g.dayOfWeek.values,a);return!b&&!!d&&(!!f||!!h)||!!f&&!d||!!b&&!c&&!!h}#t(a,b,c){let f=this.#g.hour.values;if(c&&24!==f.length&&this.#l(a)&&a.skipRepeatedTime())return!1;let g=a.getHours(),h=e.#j(g,f),i=a.dstEnd===g;if(null!==a.dstStart&&a.dstStartLandingHour===g){for(let b=a.dstStart;b!==g;b=(b+1)%24)if(e.#j(b,f))return!0}if(i&&!c)return a.dstEnd=null,a.applyDateOperation(d.DateMathOp.Add,d.TimeUnit.Hour,f.length),!1;if(h)return!0;a.clearDstStart();let j=this.#g.hour.findNearestValue(g,c);if(null===j)return a.applyDateOperation(b,d.TimeUnit.Day,f.length),!1;if(this.#l(a)){let e=c?g-j:j-g;for(let g=0;g<e&&(a.applyDateOperation(b,d.TimeUnit.Hour,f.length),!(!c&&a.getHours()>=j||c&&a.getHours()<=j));g++);}else a.setHours(j);return a.setMinutes(this.#k(this.#g.minute.values,c)),a.setSeconds(this.#k(this.#g.second.values,c)),!1}#u(a){if(!this.#e&&!this.#f)return;let b=a.getTime();if(this.#e&&b<this.#e.getTime()||this.#f&&b>this.#f.getTime())throw Error(c.TIME_SPAN_OUT_OF_BOUNDS_ERROR_MESSAGE)}#r(a=!1){let b=a?d.DateMathOp.Subtract:d.DateMathOp.Add,f=new d.CronDate(this.#d),g=f.getTime();f.getMilliseconds()>0&&(f.setMilliseconds(0),a||f.applyDateOperation(d.DateMathOp.Add,d.TimeUnit.Second,this.#g.hour.values.length));let h=0;for(;++h<1e4;){if(this.#u(f),!e.#j(f.getMonth()+1,this.#g.month.values)){f.applyDateOperation(b,d.TimeUnit.Month,this.#g.hour.values.length);continue}if(!this.#s(f)){f.applyDateOperation(b,d.TimeUnit.Day,this.#g.hour.values.length);continue}if(this.#t(f,b,a)){if(!e.#j(f.getMinutes(),this.#g.minute.values)){this.#n(f,b,a);continue}if(!e.#j(f.getSeconds(),this.#g.second.values)){this.#m(f,b,a);continue}if(g===f.getTime()){f.applyDateOperation(b,d.TimeUnit.Second,this.#g.hour.values.length);continue}break}}if(h>=1e4)throw Error(c.LOOPS_LIMIT_EXCEEDED_ERROR_MESSAGE);return this.#d=f,f}[Symbol.iterator](){return{next:()=>{try{return{value:this.#r(),done:!1}}catch{return{value:void 0,done:!0}}}}}}c.CronExpression=e,c.default=e},46810,(a,b,c)=>{var d,e,f,g,h,i,j,k;Object.defineProperty(c,"__esModule",{value:!0}),c.CronExpressionParser=c.DayOfWeek=c.Months=c.CronUnit=c.PredefinedExpressions=void 0;let l=a.r(41680),m=a.r(14397),n=a.r(82419),o=a.r(89584);(h=d||(c.PredefinedExpressions=d={}))["@yearly"]="0 0 0 1 1 *",h["@annually"]="0 0 0 1 1 *",h["@monthly"]="0 0 0 1 * *",h["@weekly"]="0 0 0 * * 0",h["@daily"]="0 0 0 * * *",h["@hourly"]="0 0 * * * *",h["@minutely"]="0 * * * * *",h["@secondly"]="* * * * * *",h["@weekdays"]="0 0 0 * * 1-5",h["@weekends"]="0 0 0 * * 0,6",(i=e||(c.CronUnit=e={})).Second="Second",i.Minute="Minute",i.Hour="Hour",i.DayOfMonth="DayOfMonth",i.Month="Month",i.DayOfWeek="DayOfWeek",(j=f||(c.Months=f={}))[j.jan=1]="jan",j[j.feb=2]="feb",j[j.mar=3]="mar",j[j.apr=4]="apr",j[j.may=5]="may",j[j.jun=6]="jun",j[j.jul=7]="jul",j[j.aug=8]="aug",j[j.sep=9]="sep",j[j.oct=10]="oct",j[j.nov=11]="nov",j[j.dec=12]="dec",(k=g||(c.DayOfWeek=g={}))[k.sun=0]="sun",k[k.mon=1]="mon",k[k.tue=2]="tue",k[k.wed=3]="wed",k[k.thu=4]="thu",k[k.fri=5]="fri",k[k.sat=6]="sat",c.CronExpressionParser=class a{static parse(b,c={}){let{strict:f=!1,hashSeed:g}=c,h=(0,n.seededRandom)(g);Object.hasOwn(d,b)&&(b=d[b]);let i=a.#a(b,f),j=a=>"*"===a||"?"===a;if(f&&!j(i.dayOfMonth)&&!j(i.dayOfWeek))throw Error("Cannot use both dayOfMonth and dayOfWeek together in strict mode!");let k=a.#b(e.Second,i.second,o.CronSecond.constraints,h,f),p=a.#b(e.Minute,i.minute,o.CronMinute.constraints,h,f),q=a.#b(e.Hour,i.hour,o.CronHour.constraints,h,f),r=a.#b(e.Month,i.month,o.CronMonth.constraints,h,f),s=a.#b(e.DayOfMonth,i.dayOfMonth,o.CronDayOfMonth.constraints,h,f,o.CronDayOfMonth.hashMax(r)),{dayOfWeek:t,nthDayOfWeek:u}=a.#c(i.dayOfWeek),v=a.#b(e.DayOfWeek,t,o.CronDayOfWeek.constraints,h,f),w=new l.CronFieldCollection({second:new o.CronSecond(k,{rawValue:i.second}),minute:new o.CronMinute(p,{rawValue:i.minute}),hour:new o.CronHour(q,{rawValue:i.hour}),dayOfMonth:o.CronDayOfMonth.fromMonth(r,s,{rawValue:i.dayOfMonth}),month:new o.CronMonth(r,{rawValue:i.month}),dayOfWeek:new o.CronDayOfWeek(v,{rawValue:i.dayOfWeek,nthDayOfWeek:u})});return new m.CronExpression(w,{...c,expression:b})}static #a(a,b){if(b&&!a.length)throw Error("Invalid cron expression");if((a=a||"0 * * * * *").length>1024)throw Error("Invalid cron expression, too long, expected at most 1024 characters");let c=a.trim().split(/\s+/);if(b&&c.length<6)throw Error("Invalid cron expression, expected 6 fields");if(c.length>6)throw Error("Invalid cron expression, too many fields");let d=["0","*","*","*","*","*"];c.length<d.length&&c.unshift(...d.slice(0,d.length-c.length));let[e,f,g,h,i,j]=c;return{second:e,minute:f,hour:g,dayOfMonth:h,month:i,dayOfWeek:j}}static #b(a,b,c,d,h,i){if(a===e.Month||a===e.DayOfWeek){let c=a===e.Month?f:g;b=b.replace(/[a-z]{3}/gi,(a,d)=>{let e=c[a=a.toLowerCase()];if(void 0===e)throw Error(`Validation error, cannot resolve alias "${a}"`);if(/[a-z\d/]/i.test(b.charAt(d-1))||/^(?!L(?![a-z\d]))[a-z\d]/i.test(b.slice(d+3)))throw Error(`Invalid alias, got value: ${b}`);return e.toString()})}if(!c.validChars.test(b))throw Error(`Invalid characters, got value: ${b}`);return b=this.#d(b,c),b=this.#e(b,c,d,a,h,i),this.#f(a,b,c)}static #d(a,b){let c=a.replace(/(^|,)[*?](?=\/|,|$)/g,(a,c)=>`${c}${b.min}-${b.max}`);if(/[*?]/.test(c))throw Error(`Invalid wildcard, got value: ${a}`);return c}static #e(b,c,d,e,f,g){let h=d(),i=0;return b.replace(/H(?:\((\d+)-(\d+)\))?(?:\/(\d+))?/g,(b,d,j,k)=>{if(d&&j&&k){let b=parseInt(d,10),g=parseInt(j,10),l=parseInt(k,10);if(l<=0)throw Error(`Invalid step: ${l}, must be positive`);let m=a.#g(b,g,c,e,f);return i+=Math.ceil((m.max-m.min+1)/l),a.#h(e,i),a.#i(h,m.min,m.max,l,e,f)}if(d&&j){let b=parseInt(d,10),g=parseInt(j,10),i=a.#g(b,g,c,e,f);return String(a.#j(h,i.min,i.max))}if(!k)return String(a.#j(h,c.min,g??c.max));{let b=parseInt(k,10);if(b<=0)throw Error(`Invalid step: ${b}, must be positive`);return i+=Math.ceil((c.max-c.min+1)/b),a.#h(e,i),a.#i(h,c.min,c.max,b,e,f)}})}static #j(a,b,c){return Math.floor(a*(c-b+1))+b}static #k(a){return a.charAt(0).toLowerCase()+a.slice(1)}static #g(b,c,d,e,f){if(b>c)throw Error(`Invalid range: ${b}-${c}, min > max`);if(f&&(b<d.min||c>d.max))throw Error(`Invalid range: ${b}-${c}, outside the ${d.min}-${d.max} range of the ${a.#k(e)} field`);let g=Math.max(b,d.min),h=Math.min(c,d.max);if(g>h)throw Error(`Invalid range: ${b}-${c}, no usable value in the ${a.#k(e)} field`);return{min:g,max:h}}static #i(b,c,d,e,f,g){if(g&&e>d-c+1)throw Error(`Invalid step: ${e}, wider than the ${c}-${d} range of the ${a.#k(f)} field`);let h=Math.floor(b*e),i=[];for(let a=Math.floor(c/e)*e+h;a<=d;a+=e)a>=c&&i.push(a);return 0===i.length?String(a.#j(b,c,d)):i.join(",")}static #h(a,b){if(b>256)throw Error(`Constraint error, too many values in ${a} field, expected at most 256`)}static #f(b,c,d){let f=[];for(let g of c.split(",")){if(a.#h(b,f.length),!(g.length>0))throw Error("Invalid list value format");!function(c,d){if(Array.isArray(c))f.push(...c);else if(a.#l(d,c))f.push(c);else{let a=parseInt(c.toString(),10);if(!(a>=d.min&&a<=d.max))throw Error(`Constraint error, got value ${c} expected range ${d.min}-${d.max}`);f.push(b===e.DayOfWeek?a%7:c)}}(a.#m(b,g,d),d)}return f}static #m(b,c,d){let e=c.split("/");if(e.length>2)throw Error(`Invalid repeat: ${c}`);return 2===e.length?(e[0].includes("-")||(e[0]=`${e[0]}-${d.max}`),a.#n(b,e[0],+e[1],d)):a.#n(b,c,1,d)}static #o(a,b,c){if(!(!isNaN(a)&&!isNaN(b)&&a>=c.min&&b<=c.max))throw Error(`Constraint error, got range ${a}-${b} expected range ${c.min}-${c.max}`);if(a>b)throw Error(`Invalid range: ${a}-${b}, min(${a}) > max(${b})`)}static #p(a){if(!(!isNaN(a)&&a>0))throw Error(`Constraint error, cannot repeat at every ${a} time.`)}static #q(a,b,c,d){let f=[];a===e.DayOfWeek&&c%7==0&&(c-b)%d==0&&f.push(0);for(let a=b;a<=c;a+=d)-1===f.indexOf(a)&&f.push(a);return f}static #n(a,b,c,d){let e=b.split("-");if(e.length<=1)return isNaN(+b)?b:+b;if(e.length>2)throw Error(`Invalid range: ${b}`);let[f,g]=e.map(a=>/^\d+$/.test(a)?+a:0/0);return this.#o(f,g,d),this.#p(c),this.#q(a,f,g,c)}static #c(a){let b=a.split("#");if(b.length<=1)return{dayOfWeek:b[0]};let c=+b[b.length-1],d=a.match(/([,\-/L])/);if(null!==d)throw Error(`Constraint error, invalid dayOfWeek \`#\` and \`${d?.[0]}\` special characters are incompatible`);if(!(b.length<=2&&!isNaN(c)&&c>=1&&c<=5))throw Error("Constraint error, invalid dayOfWeek occurrence number (#)");return{dayOfWeek:b[0],nthDayOfWeek:c}}static #l(a,b){return a.chars.some(a=>b.toString().includes(a))}}},41680,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.CronFieldCollection=void 0;let d=a.r(89584);c.CronFieldCollection=class a{#a;#b;#c;#d;#e;#f;static from(b,c){return new a({second:this.resolveField(d.CronSecond,b.second,c.second),minute:this.resolveField(d.CronMinute,b.minute,c.minute),hour:this.resolveField(d.CronHour,b.hour,c.hour),dayOfMonth:this.resolveField(d.CronDayOfMonth,b.dayOfMonth,c.dayOfMonth),month:this.resolveField(d.CronMonth,b.month,c.month),dayOfWeek:this.resolveField(d.CronDayOfWeek,b.dayOfWeek,c.dayOfWeek)})}static resolveField(a,b,c){return c?c instanceof d.CronField?c:new a(c):b}constructor({second:a,minute:b,hour:c,dayOfMonth:e,month:f,dayOfWeek:g}){if(!a)throw Error("Validation error, Field second is missing");if(!b)throw Error("Validation error, Field minute is missing");if(!c)throw Error("Validation error, Field hour is missing");if(!e)throw Error("Validation error, Field dayOfMonth is missing");if(!f)throw Error("Validation error, Field month is missing");if(!g)throw Error("Validation error, Field dayOfWeek is missing");if(!e.hasLastChar&&g.isWildcard){let a=Math.max(...f.values.map(a=>d.CronMonth.daysInMonth[a-1]));if(!(parseInt(e.values[0],10)<=a))throw Error("Invalid explicit day of month definition")}this.#a=a,this.#b=b,this.#c=c,this.#e=f,this.#f=g,this.#d=e}get second(){return this.#a}get minute(){return this.#b}get hour(){return this.#c}get dayOfMonth(){return this.#d}get month(){return this.#e}get dayOfWeek(){return this.#f}static compactField(a){let b;if(0===a.length)return[];let c=[];return a.forEach((a,d,e)=>{if(void 0===b){b={start:a,count:1};return}let f=e[d-1]||b.start,g=e[d+1];if("L"===a||"W"===a){c.push(b),c.push({start:a,count:1}),b=void 0;return}if(void 0===b.step&&void 0!==g){let c=a-f;if(c<=g-a){b={...b,count:2,end:a,step:c};return}b.step=1}a-(b.end??0)===b.step?(b.count++,b.end=a):(1===b.count?c.push({start:b.start,count:1}):2===b.count?(c.push({start:b.start,count:1}),c.push({start:b.end??f,count:1})):c.push(b),b={start:a,count:1})}),b&&c.push(b),c}static #g(a,b,c){let e=b.step;return e?1===e&&b.start===a.min&&b.end&&b.end>=c?(a instanceof d.CronDayOfMonth||a instanceof d.CronDayOfWeek)&&!a.isWildcard?null:a.hasQuestionMarkChar?"?":"*":1!==e&&b.start===a.min&&b.end&&b.end>=c-e+1?`*/${e}`:null:null}static #h(a){let b=a.step;if(1===b)return`${a.start}-${a.end}`;let c=0===a.start?a.count-1:a.count;if(!b)throw Error("Unexpected range step");if(!a.end)throw Error("Unexpected range end");if(b*c>a.end){if("number"!=typeof a.start)throw Error("Unexpected range start");return Array.from({length:a.end-a.start+1},(c,d)=>{if("number"!=typeof a.start)throw Error("Unexpected range start");return d%b==0?a.start+d:null}).filter(a=>null!==a).join(",")}return`${a.start}-${a.end}/${b}`}stringifyField(b){let c=b.max,e=b.values;if(b instanceof d.CronDayOfWeek){c=6;let a=this.#f.values;e=7===a[a.length-1]?a.slice(0,-1):a}b instanceof d.CronDayOfMonth&&(c=1===this.#e.values.length?d.CronMonth.daysInMonth[this.#e.values[0]-1]:b.max);let f=a.compactField(e);if(1===f.length){let d=a.#g(b,f[0],c);if(d)return d}return f.map(c=>{let e=1===c.count?c.start.toString():a.#h(c);return b instanceof d.CronDayOfWeek&&b.nthDay>0?`${e}#${b.nthDay}`:e}).join(",")}stringify(a=!1){let b=[];return a&&b.push(this.stringifyField(this.#a)),b.push(this.stringifyField(this.#b),this.stringifyField(this.#c),this.stringifyField(this.#d),this.stringifyField(this.#e),this.stringifyField(this.#f)),b.join(" ")}serialize(){return{second:this.#a.serialize(),minute:this.#b.serialize(),hour:this.#c.serialize(),dayOfMonth:this.#d.serialize(),month:this.#e.serialize(),dayOfWeek:this.#f.serialize()}}}},37835,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.CronFileParser=void 0;let d=a.r(46810);c.CronFileParser=class b{static async parseFile(c){let{readFile:d}=a.r(24868),e=await d(c,"utf8");return b.#a(e)}static parseFileSync(c){let{readFileSync:d}=a.r(22734),e=d(c,"utf8");return b.#a(e)}static #a(a){let c=a.split("\n"),d={variables:{},expressions:[],errors:{}};for(let a of c){let c=a.trim();if(0===c.length||c.startsWith("#"))continue;let e=c.match(/^([^\s=]+)\s*=\s*(.*)$/);if(e){let[,a,b]=e;Object.defineProperty(d.variables,a,{value:b.replace(/^(["'])(.*)\1$/,"$2"),enumerable:!0,writable:!0,configurable:!0});continue}try{let a=b.#b(c);d.expressions.push(a.interval)}catch(a){Object.defineProperty(d.errors,c,{value:a,enumerable:!0,writable:!0,configurable:!0})}}return d}static #b(a){let b=a.split(/\s+/),c=b[0].startsWith("@")?1:5;return{interval:d.CronExpressionParser.parse(b.slice(0,c).join(" ")),command:b.slice(c,b.length)}}}},36644,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.CronDayOfMonth=void 0;let d=a.r(24284),e=a.r(35155),f=Object.freeze(["L"]);class g extends d.CronField{static fromMonth(a,b,c){if(1!==a.length)return new g(b,c);let d=e.CronMonth.daysInMonth[a[0]-1],f=b.filter(a=>"number"!=typeof a||a<=d);return new g(f.length>0?f:b,c)}static hashMax(a){return Math.max(...a.map(a=>2===a?28:e.CronMonth.daysInMonth[a-1]))}static get min(){return 1}static get max(){return 31}static get chars(){return f}static get validChars(){return/^(?:[?,*\dLH/-]|H\(\d+-\d+\))+$/}constructor(a,b){super(a,b),this.validate()}get values(){return super.values}}c.CronDayOfMonth=g},27131,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.CronDayOfWeek=void 0;let d=a.r(24284),e=Object.freeze(["L"]);class f extends d.CronField{static get min(){return 0}static get max(){return 7}static get chars(){return e}static isValidChar(a){return/^[0-7]?L$/.test(a)}static get validChars(){return/^(?:[?,*\dLH#/-]|H\(\d+-\d+\))+$/}constructor(a,b){if(super(a,b),this.validate(),this.values.some(a=>"L"===a))throw Error(`${this.constructor.name} Validation error, unexpected standalone L`)}get values(){return super.values}get nthDay(){return this.options.nthDayOfWeek??0}}c.CronDayOfWeek=f},24284,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.CronField=void 0,c.CronField=class a{#a=!1;#b=!1;#c=!1;#d=[];options={rawValue:""};static get min(){throw Error("min must be overridden")}static get max(){throw Error("max must be overridden")}static get chars(){return Object.freeze([])}static isValidChar(a){return this.chars.includes(a)}static get validChars(){return/^(?:[?,*\dH/-]|H\(\d+-\d+\))+$/}static get constraints(){return{min:this.min,max:this.max,chars:this.chars,validChars:this.validChars}}constructor(b,c={rawValue:""}){if(!Array.isArray(b))throw Error(`${this.constructor.name} Validation error, values is not an array`);if(!(b.length>0))throw Error(`${this.constructor.name} Validation error, values contains no values`);this.options={...c,rawValue:c.rawValue??""},this.#d=[...b].sort(a.sorter),this.#c=void 0!==this.options.wildcard?this.options.wildcard:this.#e(),this.#a=this.options.rawValue.includes("L")||b.includes("L"),this.#b=this.options.rawValue.includes("?")||b.includes("?")}get min(){return this.constructor.min}get max(){return this.constructor.max}get chars(){return this.constructor.chars}get hasLastChar(){return this.#a}get hasQuestionMarkChar(){return this.#b}get isWildcard(){return this.#c}get values(){return this.#d}static sorter(a,b){let c="number"==typeof a,d="number"==typeof b;return c&&d?a-b:c||d?c?-1:1:a.localeCompare(b)}static findNearestValueInList(a,b,c){if(c){for(let c=a.length-1;c>=0;c--)if(a[c]<b)return a[c];return null}for(let c=0;c<a.length;c++)if(a[c]>b)return a[c];return null}findNearestValue(a,b){return this.constructor.findNearestValueInList(this.values,a,b)}serialize(){return{wildcard:this.#c,values:this.#d}}validate(){let a,b=this.chars.length>0?` or chars ${this.chars.join("")}`:"",c=this.constructor,d=b=>(a=b,"number"==typeof b?b>=this.min&&b<=this.max:c.isValidChar(b));if(!this.#d.every(d))throw Error(`${this.constructor.name} Validation error, got value ${a} expected range ${this.min}-${this.max}${b}`);let e=this.#d.find((a,b)=>this.#d.indexOf(a)!==b);if(void 0!==e)throw Error(`${this.constructor.name} Validation error, duplicate values found: ${e}`)}#e(){return this.options.rawValue.length>0?["*","?"].includes(this.options.rawValue):Array.from({length:this.max-this.min+1},(a,b)=>b+this.min).every(a=>this.#d.includes(a))}}},86662,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.CronHour=void 0;let d=a.r(24284),e=Object.freeze([]);class f extends d.CronField{static get min(){return 0}static get max(){return 23}static get chars(){return e}constructor(a,b){super(a,b),this.validate()}get values(){return super.values}}c.CronHour=f},84036,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.CronMinute=void 0;let d=a.r(24284),e=Object.freeze([]);class f extends d.CronField{static get min(){return 0}static get max(){return 59}static get chars(){return e}constructor(a,b){super(a,b),this.validate()}get values(){return super.values}}c.CronMinute=f},35155,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.CronMonth=void 0;let d=a.r(10531),e=a.r(24284),f=Object.freeze([]);class g extends e.CronField{static get min(){return 1}static get max(){return 12}static get chars(){return f}static get daysInMonth(){return d.DAYS_IN_MONTH}constructor(a,b){super(a,b),this.validate()}get values(){return super.values}}c.CronMonth=g},78956,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.CronSecond=void 0;let d=a.r(24284),e=Object.freeze([]);class f extends d.CronField{static get min(){return 0}static get max(){return 59}static get chars(){return e}constructor(a,b){super(a,b),this.validate()}get values(){return super.values}}c.CronSecond=f},89584,(a,b,c)=>{var d=a.e&&a.e.__createBinding||(Object.create?function(a,b,c,d){void 0===d&&(d=c);var e=Object.getOwnPropertyDescriptor(b,c);(!e||("get"in e?!b.__esModule:e.writable||e.configurable))&&(e={enumerable:!0,get:function(){return b[c]}}),Object.defineProperty(a,d,e)}:function(a,b,c,d){void 0===d&&(d=c),a[d]=b[c]}),e=a.e&&a.e.__exportStar||function(a,b){for(var c in a)"default"===c||Object.prototype.hasOwnProperty.call(b,c)||d(b,a,c)};Object.defineProperty(c,"__esModule",{value:!0}),e(a.r(52174),c),e(a.r(36644),c),e(a.r(27131),c),e(a.r(24284),c),e(a.r(86662),c),e(a.r(84036),c),e(a.r(35155),c),e(a.r(78956),c)},52174,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0})},8689,(a,b,c)=>{var d=a.e&&a.e.__createBinding||(Object.create?function(a,b,c,d){void 0===d&&(d=c);var e=Object.getOwnPropertyDescriptor(b,c);(!e||("get"in e?!b.__esModule:e.writable||e.configurable))&&(e={enumerable:!0,get:function(){return b[c]}}),Object.defineProperty(a,d,e)}:function(a,b,c,d){void 0===d&&(d=c),a[d]=b[c]}),e=a.e&&a.e.__exportStar||function(a,b){for(var c in a)"default"===c||Object.prototype.hasOwnProperty.call(b,c)||d(b,a,c)};Object.defineProperty(c,"__esModule",{value:!0}),c.CronFileParser=c.CronExpressionParser=c.CronExpression=c.CronFieldCollection=c.CronDate=void 0;let f=a.r(46810);var g=a.r(10531);Object.defineProperty(c,"CronDate",{enumerable:!0,get:function(){return g.CronDate}});var h=a.r(41680);Object.defineProperty(c,"CronFieldCollection",{enumerable:!0,get:function(){return h.CronFieldCollection}});var i=a.r(14397);Object.defineProperty(c,"CronExpression",{enumerable:!0,get:function(){return i.CronExpression}});var j=a.r(46810);Object.defineProperty(c,"CronExpressionParser",{enumerable:!0,get:function(){return j.CronExpressionParser}});var k=a.r(37835);Object.defineProperty(c,"CronFileParser",{enumerable:!0,get:function(){return k.CronFileParser}}),e(a.r(89584),c),c.default=f.CronExpressionParser},82419,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.seededRandom=function(a){var b;return b=a?(function(a){let b=0x811c9dc5;for(let c=0;c<a.length;c++)b^=a.charCodeAt(c),b=Math.imul(b,0x1000193);return()=>b>>>0})(a)():Math.floor(1e10*Math.random()),()=>{let a=b+=0x6d2b79f5;return a=Math.imul(a^a>>>15,1|a),(((a^=a+Math.imul(a^a>>>7,61|a))^a>>>14)>>>0)/0x100000000}}},95057,(a,b,c)=>{let d;Object.defineProperty(c,"__esModule",{value:!0});class e extends Error{}class f extends e{constructor(a){super(`Invalid DateTime: ${a.toMessage()}`)}}class g extends e{constructor(a){super(`Invalid Interval: ${a.toMessage()}`)}}class h extends e{constructor(a){super(`Invalid Duration: ${a.toMessage()}`)}}class i extends e{}class j extends e{constructor(a){super(`Invalid unit ${a}`)}}class k extends e{}class l extends e{constructor(){super("Zone is an abstract class")}}let m="numeric",n="short",o="long",p={year:m,month:m,day:m},q={year:m,month:n,day:m},r={year:m,month:n,day:m,weekday:n},s={year:m,month:o,day:m},t={year:m,month:o,day:m,weekday:o},u={hour:m,minute:m},v={hour:m,minute:m,second:m},w={hour:m,minute:m,second:m,timeZoneName:n},x={hour:m,minute:m,second:m,timeZoneName:o},y={hour:m,minute:m,hourCycle:"h23"},z={hour:m,minute:m,second:m,hourCycle:"h23"},A={hour:m,minute:m,second:m,hourCycle:"h23",timeZoneName:n},B={hour:m,minute:m,second:m,hourCycle:"h23",timeZoneName:o},C={year:m,month:m,day:m,hour:m,minute:m},D={year:m,month:m,day:m,hour:m,minute:m,second:m},E={year:m,month:n,day:m,hour:m,minute:m},F={year:m,month:n,day:m,hour:m,minute:m,second:m},G={year:m,month:n,day:m,weekday:n,hour:m,minute:m},H={year:m,month:o,day:m,hour:m,minute:m,timeZoneName:n},I={year:m,month:o,day:m,hour:m,minute:m,second:m,timeZoneName:n},J={year:m,month:o,day:m,weekday:o,hour:m,minute:m,timeZoneName:o},K={year:m,month:o,day:m,weekday:o,hour:m,minute:m,second:m,timeZoneName:o};class L{get type(){throw new l}get name(){throw new l}get ianaName(){return this.name}get isUniversal(){throw new l}offsetName(a,b){throw new l}formatOffset(a,b){throw new l}offset(a){throw new l}equals(a){throw new l}get isValid(){throw new l}}let M=null;class N extends L{static get instance(){return null===M&&(M=new N),M}get type(){return"system"}get name(){return new Intl.DateTimeFormat().resolvedOptions().timeZone}get isUniversal(){return!1}offsetName(a,{format:b,locale:c}){return a4(a,b,c)}formatOffset(a,b){return a8(this.offset(a),b)}offset(a){return-new Date(a).getTimezoneOffset()}equals(a){return"system"===a.type}get isValid(){return!0}}let O=new Map,P={year:0,month:1,day:2,era:3,hour:4,minute:5,second:6},Q=new Map;class R extends L{static create(a){let b=Q.get(a);return void 0===b&&Q.set(a,b=new R(a)),b}static resetCache(){Q.clear(),O.clear()}static isValidSpecifier(a){return this.isValidZone(a)}static isValidZone(a){if(!a)return!1;try{return new Intl.DateTimeFormat("en-US",{timeZone:a}).format(),!0}catch(a){return!1}}constructor(a){super(),this.zoneName=a,this.valid=R.isValidZone(a)}get type(){return"iana"}get name(){return this.zoneName}get isUniversal(){return!1}offsetName(a,{format:b,locale:c}){return a4(a,b,c,this.name)}formatOffset(a,b){return a8(this.offset(a),b)}offset(a){var b;let c;if(!this.valid)return 0/0;let d=new Date(a);if(isNaN(d))return 0/0;let e=(b=this.name,void 0===(c=O.get(b))&&(c=new Intl.DateTimeFormat("en-US",{hour12:!1,timeZone:b,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",era:"short"}),O.set(b,c)),c),[f,g,h,i,j,k,l]=e.formatToParts?function(a,b){let c=a.formatToParts(b),d=[];for(let a=0;a<c.length;a++){let{type:b,value:e}=c[a],f=P[b];"era"===b?d[f]=e:aL(f)||(d[f]=parseInt(e,10))}return d}(e,d):function(a,b){let c=a.format(b).replace(/\u200E/g,""),[,d,e,f,g,h,i,j]=/(\d+)\/(\d+)\/(\d+) (AD|BC),? (\d+):(\d+):(\d+)/.exec(c);return[f,d,e,g,h,i,j]}(e,d);"BC"===i&&(f=-Math.abs(f)+1);let m=a0({year:f,month:g,day:h,hour:24===j?0:j,minute:k,second:l,millisecond:0}),n=+d,o=n%1e3;return(m-(n-=o>=0?o:1e3+o))/6e4}equals(a){return"iana"===a.type&&a.name===this.name}get isValid(){return this.valid}}let S={},T=new Map;function U(a,b={}){let c=JSON.stringify([a,b]),d=T.get(c);return void 0===d&&(d=new Intl.DateTimeFormat(a,b),T.set(c,d)),d}let V=new Map,W=new Map,X=null,Y=new Map;function Z(a){let b=Y.get(a);return void 0===b&&(b=new Intl.DateTimeFormat(a).resolvedOptions(),Y.set(a,b)),b}let $=new Map;function _(a,b,c,d){let e=a.listingMode();return"error"===e?null:"en"===e?c(b):d(b)}class aa{constructor(a,b,c){this.padTo=c.padTo||0,this.floor=c.floor||!1;let{padTo:d,floor:e,...f}=c;if(!b||Object.keys(f).length>0){let b={useGrouping:!1,...c};c.padTo>0&&(b.minimumIntegerDigits=c.padTo),this.inf=function(a,b={}){let c=JSON.stringify([a,b]),d=V.get(c);return void 0===d&&(d=new Intl.NumberFormat(a,b),V.set(c,d)),d}(a,b)}}format(a){if(!this.inf)return aU(this.floor?Math.floor(a):aY(a,3),this.padTo);{let b=this.floor?Math.floor(a):a;return this.inf.format(b)}}}class ab{constructor(a,b,c){let d;if(this.opts=c,this.originalZone=void 0,this.opts.timeZone)this.dt=a;else if("fixed"===a.zone.type){let b=-1*(a.offset/60),c=b>=0?`Etc/GMT+${b}`:`Etc/GMT${b}`;0!==a.offset&&R.create(c).valid?(d=c,this.dt=a):(d="UTC",this.dt=0===a.offset?a:a.setZone("UTC").plus({minutes:a.offset}),this.originalZone=a.zone)}else"system"===a.zone.type?this.dt=a:"iana"===a.zone.type?(this.dt=a,d=a.zone.name):(d="UTC",this.dt=a.setZone("UTC").plus({minutes:a.offset}),this.originalZone=a.zone);let e={...this.opts};e.timeZone=e.timeZone||d,this.dtf=U(b,e)}format(){return this.originalZone?this.formatToParts().map(({value:a})=>a).join(""):this.dtf.format(this.dt.toJSDate())}formatToParts(){let a=this.dtf.formatToParts(this.dt.toJSDate());return this.originalZone?a.map(a=>{if("timeZoneName"!==a.type)return a;{let b=this.originalZone.offsetName(this.dt.ts,{locale:this.dt.locale,format:this.opts.timeZoneName});return{...a,value:b}}}):a}resolvedOptions(){return this.dtf.resolvedOptions()}}class ac{constructor(a,b,c){this.opts={style:"long",...c},!b&&aO()&&(this.rtf=function(a,b={}){let{base:c,...d}=b,e=JSON.stringify([a,d]),f=W.get(e);return void 0===f&&(f=new Intl.RelativeTimeFormat(a,b),W.set(e,f)),f}(a,c))}format(a,b){return this.rtf?this.rtf.format(a,b):function(a,b,c="always",d=!1){let e={years:["year","yr."],quarters:["quarter","qtr."],months:["month","mo."],weeks:["week","wk."],days:["day","day","days"],hours:["hour","hr."],minutes:["minute","min."],seconds:["second","sec."]},f=-1===["hours","minutes","seconds"].indexOf(a);if("auto"===c&&f){let c="days"===a;switch(b){case 1:return c?"tomorrow":`next ${e[a][0]}`;case -1:return c?"yesterday":`last ${e[a][0]}`;case 0:return c?"today":`this ${e[a][0]}`}}let g=Object.is(b,-0)||b<0,h=Math.abs(b),i=1===h,j=e[a],k=d?i?j[1]:j[2]||j[1]:i?e[a][0]:a;return g?`${h} ${k} ago`:`in ${h} ${k}`}(b,a,this.opts.numeric,"long"!==this.opts.style)}formatToParts(a,b){return this.rtf?this.rtf.formatToParts(a,b):[]}}let ad={firstDay:1,minimalDays:4,weekend:[6,7]};class ae{static fromOpts(a){return ae.create(a.locale,a.numberingSystem,a.outputCalendar,a.weekSettings,a.defaultToEN)}static create(a,b,c,d,e=!1){let f=a||aw.defaultLocale;return new ae(f||(e?"en-US":X||(X=new Intl.DateTimeFormat().resolvedOptions().locale)),b||aw.defaultNumberingSystem,c||aw.defaultOutputCalendar,aS(d)||aw.defaultWeekSettings,f)}static resetCache(){X=null,T.clear(),V.clear(),W.clear(),Y.clear(),$.clear()}static fromObject({locale:a,numberingSystem:b,outputCalendar:c,weekSettings:d}={}){return ae.create(a,b,c,d)}constructor(a,b,c,d,e){var f,g,h;let[i,j,k]=function(a){let b=a.indexOf("-x-");-1!==b&&(a=a.substring(0,b));let c=a.indexOf("-u-");if(-1===c)return[a];{let b,d;try{b=U(a).resolvedOptions(),d=a}catch(f){let e=a.substring(0,c);b=U(e).resolvedOptions(),d=e}let{numberingSystem:e,calendar:f}=b;return[d,e,f]}}(a);this.locale=i,this.numberingSystem=b||j||null,this.outputCalendar=c||k||null,this.weekSettings=d,this.intl=(f=this.locale,g=this.numberingSystem,((h=this.outputCalendar)||g)&&(f.includes("-u-")||(f+="-u"),h&&(f+=`-ca-${h}`),g&&(f+=`-nu-${g}`)),f),this.weekdaysCache={format:{},standalone:{}},this.monthsCache={format:{},standalone:{}},this.meridiemCache=null,this.eraCache={},this.specifiedLocale=e,this.fastNumbersCached=null}get fastNumbers(){return null==this.fastNumbersCached&&(this.fastNumbersCached=(!this.numberingSystem||"latn"===this.numberingSystem)&&("latn"===this.numberingSystem||!this.locale||this.locale.startsWith("en")||"latn"===Z(this.locale).numberingSystem)),this.fastNumbersCached}listingMode(){let a=this.isEnglish(),b=(null===this.numberingSystem||"latn"===this.numberingSystem)&&(null===this.outputCalendar||"gregory"===this.outputCalendar);return a&&b?"en":"intl"}clone(a){return a&&0!==Object.getOwnPropertyNames(a).length?ae.create(a.locale||this.specifiedLocale,a.numberingSystem||this.numberingSystem,a.outputCalendar||this.outputCalendar,aS(a.weekSettings)||this.weekSettings,a.defaultToEN||!1):this}redefaultToEN(a={}){return this.clone({...a,defaultToEN:!0})}redefaultToSystem(a={}){return this.clone({...a,defaultToEN:!1})}months(a,b=!1){return _(this,a,bd,()=>{let c="ja"===this.intl||this.intl.startsWith("ja-"),d=(b&=!c)?{month:a,day:"numeric"}:{month:a},e=b?"format":"standalone";if(!this.monthsCache[e][a]){let b=c?a=>this.dtFormatter(a,d).format():a=>this.extract(a,d,"month");this.monthsCache[e][a]=function(a){let b=[];for(let c=1;c<=12;c++){let d=cW.utc(2009,c,1);b.push(a(d))}return b}(b)}return this.monthsCache[e][a]})}weekdays(a,b=!1){return _(this,a,bh,()=>{let c=b?{weekday:a,year:"numeric",month:"long",day:"numeric"}:{weekday:a},d=b?"format":"standalone";return this.weekdaysCache[d][a]||(this.weekdaysCache[d][a]=function(a){let b=[];for(let c=1;c<=7;c++){let d=cW.utc(2016,11,13+c);b.push(a(d))}return b}(a=>this.extract(a,c,"weekday"))),this.weekdaysCache[d][a]})}meridiems(){return _(this,void 0,()=>bi,()=>{if(!this.meridiemCache){let a={hour:"numeric",hourCycle:"h12"};this.meridiemCache=[cW.utc(2016,11,13,9),cW.utc(2016,11,13,19)].map(b=>this.extract(b,a,"dayperiod"))}return this.meridiemCache})}eras(a){return _(this,a,bm,()=>{let b={era:a};return this.eraCache[a]||(this.eraCache[a]=[cW.utc(-40,1,1),cW.utc(2017,1,1)].map(a=>this.extract(a,b,"era"))),this.eraCache[a]})}extract(a,b,c){let d=this.dtFormatter(a,b).formatToParts().find(a=>a.type.toLowerCase()===c);return d?d.value:null}numberFormatter(a={}){return new aa(this.intl,a.forceSimple||this.fastNumbers,a)}dtFormatter(a,b={}){return new ab(a,this.intl,b)}relFormatter(a={}){return new ac(this.intl,this.isEnglish(),a)}listFormatter(a={}){return function(a,b={}){let c=JSON.stringify([a,b]),d=S[c];return d||(d=new Intl.ListFormat(a,b),S[c]=d),d}(this.intl,a)}isEnglish(){return"en"===this.locale||"en-us"===this.locale.toLowerCase()||Z(this.intl).locale.startsWith("en-us")}getWeekSettings(){if(this.weekSettings)return this.weekSettings;if(!aP())return ad;var a=this.locale;let b=$.get(a);if(!b){let c=new Intl.Locale(a);"minimalDays"in(b="getWeekInfo"in c?c.getWeekInfo():c.weekInfo)||(b={...ad,...b}),$.set(a,b)}return b}getStartOfWeek(){return this.getWeekSettings().firstDay}getMinDaysInFirstWeek(){return this.getWeekSettings().minimalDays}getWeekendDays(){return this.getWeekSettings().weekend}equals(a){return this.locale===a.locale&&this.numberingSystem===a.numberingSystem&&this.outputCalendar===a.outputCalendar}toString(){return`Locale(${this.locale}, ${this.numberingSystem}, ${this.outputCalendar})`}}let af=null;class ag extends L{static get utcInstance(){return null===af&&(af=new ag(0)),af}static instance(a){return 0===a?ag.utcInstance:new ag(a)}static parseSpecifier(a){if(a){let b=a.match(/^utc(?:([+-]\d{1,2})(?::(\d{2}))?)?$/i);if(b)return new ag(a5(b[1],b[2]))}return null}constructor(a){super(),this.fixed=a}get type(){return"fixed"}get name(){return 0===this.fixed?"UTC":`UTC${a8(this.fixed,"narrow")}`}get ianaName(){return 0===this.fixed?"Etc/UTC":`Etc/GMT${a8(-this.fixed,"narrow")}`}offsetName(){return this.name}formatOffset(a,b){return a8(this.fixed,b)}get isUniversal(){return!0}offset(){return this.fixed}equals(a){return"fixed"===a.type&&a.fixed===this.fixed}get isValid(){return!0}}class ah extends L{constructor(a){super(),this.zoneName=a}get type(){return"invalid"}get name(){return this.zoneName}get isUniversal(){return!1}offsetName(){return null}formatOffset(){return""}offset(){return 0/0}equals(){return!1}get isValid(){return!1}}function ai(a,b){if(aL(a)||null===a)return b;if(a instanceof L)return a;if("string"==typeof a){let c=a.toLowerCase();return"default"===c?b:"local"===c||"system"===c?N.instance:"utc"===c||"gmt"===c?ag.utcInstance:ag.parseSpecifier(c)||R.create(a)}if(aM(a))return ag.instance(a);if("object"==typeof a&&"offset"in a&&"function"==typeof a.offset)return a;else return new ah(a)}let aj={arab:"[٠-٩]",arabext:"[۰-۹]",bali:"[᭐-᭙]",beng:"[০-৯]",deva:"[०-९]",fullwide:"[０-９]",gujr:"[૦-૯]",hanidec:"[〇|一|二|三|四|五|六|七|八|九]",khmr:"[០-៩]",knda:"[೦-೯]",laoo:"[໐-໙]",limb:"[᥆-᥏]",mlym:"[൦-൯]",mong:"[᠐-᠙]",mymr:"[၀-၉]",orya:"[୦-୯]",tamldec:"[௦-௯]",telu:"[౦-౯]",thai:"[๐-๙]",tibt:"[༠-༩]",latn:"\\d"},ak={arab:[1632,1641],arabext:[1776,1785],bali:[6992,7001],beng:[2534,2543],deva:[2406,2415],fullwide:[65296,65303],gujr:[2790,2799],khmr:[6112,6121],knda:[3302,3311],laoo:[3792,3801],limb:[6470,6479],mlym:[3430,3439],mong:[6160,6169],mymr:[4160,4169],orya:[2918,2927],tamldec:[3046,3055],telu:[3174,3183],thai:[3664,3673],tibt:[3872,3881]},al=aj.hanidec.replace(/[\[|\]]/g,"").split(""),am=new Map;function an({numberingSystem:a},b=""){let c=a||"latn",d=am.get(c);void 0===d&&(d=new Map,am.set(c,d));let e=d.get(b);return void 0===e&&(e=RegExp(`${aj[c]}${b}`),d.set(b,e)),e}let ao=()=>Date.now(),ap="system",aq=null,ar=null,as=null,at=60,au,av=null;class aw{static get now(){return ao}static set now(a){ao=a}static set defaultZone(a){ap=a}static get defaultZone(){return ai(ap,N.instance)}static get defaultLocale(){return aq}static set defaultLocale(a){aq=a}static get defaultNumberingSystem(){return ar}static set defaultNumberingSystem(a){ar=a}static get defaultOutputCalendar(){return as}static set defaultOutputCalendar(a){as=a}static get defaultWeekSettings(){return av}static set defaultWeekSettings(a){av=aS(a)}static get twoDigitCutoffYear(){return at}static set twoDigitCutoffYear(a){at=a%100}static get throwOnInvalid(){return au}static set throwOnInvalid(a){au=a}static resetCaches(){ae.resetCache(),R.resetCache(),cW.resetCache(),am.clear()}}class ax{constructor(a,b){this.reason=a,this.explanation=b}toMessage(){return this.explanation?`${this.reason}: ${this.explanation}`:this.reason}}let ay=[0,31,59,90,120,151,181,212,243,273,304,334],az=[0,31,60,91,121,152,182,213,244,274,305,335];function aA(a,b){return new ax("unit out of range",`you specified ${b} (of type ${typeof b}) as a ${a}, which is invalid`)}function aB(a,b,c){let d=new Date(Date.UTC(a,b-1,c));a<100&&a>=0&&d.setUTCFullYear(d.getUTCFullYear()-1900);let e=d.getUTCDay();return 0===e?7:e}function aC(a,b){let c=aZ(a)?az:ay,d=c.findIndex(a=>a<b),e=b-c[d];return{month:d+1,day:e}}function aD(a,b){return(a-b+7)%7+1}function aE(a,b=4,c=1){let{year:d,month:e,day:f}=a,g=f+(aZ(d)?az:ay)[e-1],h=aD(aB(d,e,f),c),i=Math.floor((g-h+14-b)/7),j;return i<1?i=a2(j=d-1,b,c):i>a2(d,b,c)?(j=d+1,i=1):j=d,{weekYear:j,weekNumber:i,weekday:h,...a9(a)}}function aF(a,b=4,c=1){let{weekYear:d,weekNumber:e,weekday:f}=a,g=aD(aB(d,1,b),c),h=a$(d),i=7*e+f-g-7+b,j;i<1?i+=a$(j=d-1):i>h?(j=d+1,i-=a$(d)):j=d;let{month:k,day:l}=aC(j,i);return{year:j,month:k,day:l,...a9(a)}}function aG(a){let{year:b,month:c,day:d}=a,e=d+(aZ(b)?az:ay)[c-1];return{year:b,ordinal:e,...a9(a)}}function aH(a){let{year:b,ordinal:c}=a,{month:d,day:e}=aC(b,c);return{year:b,month:d,day:e,...a9(a)}}function aI(a,b){if(!(!aL(a.localWeekday)||!aL(a.localWeekNumber)||!aL(a.localWeekYear)))return{minDaysInFirstWeek:4,startOfWeek:1};if(!aL(a.weekday)||!aL(a.weekNumber)||!aL(a.weekYear))throw new i("Cannot mix locale-based week fields with ISO-based week fields");return aL(a.localWeekday)||(a.weekday=a.localWeekday),aL(a.localWeekNumber)||(a.weekNumber=a.localWeekNumber),aL(a.localWeekYear)||(a.weekYear=a.localWeekYear),delete a.localWeekday,delete a.localWeekNumber,delete a.localWeekYear,{minDaysInFirstWeek:b.getMinDaysInFirstWeek(),startOfWeek:b.getStartOfWeek()}}function aJ(a){let b=aN(a.year),c=aT(a.month,1,12),d=aT(a.day,1,a_(a.year,a.month));return b?c?!d&&aA("day",a.day):aA("month",a.month):aA("year",a.year)}function aK(a){let{hour:b,minute:c,second:d,millisecond:e}=a,f=aT(b,0,23)||24===b&&0===c&&0===d&&0===e,g=aT(c,0,59),h=aT(d,0,59),i=aT(e,0,999);return f?g?h?!i&&aA("millisecond",e):aA("second",d):aA("minute",c):aA("hour",b)}function aL(a){return void 0===a}function aM(a){return"number"==typeof a}function aN(a){return"number"==typeof a&&a%1==0}function aO(){try{return"u">typeof Intl&&!!Intl.RelativeTimeFormat}catch(a){return!1}}function aP(){try{return"u">typeof Intl&&!!Intl.Locale&&("weekInfo"in Intl.Locale.prototype||"getWeekInfo"in Intl.Locale.prototype)}catch(a){return!1}}function aQ(a,b,c){if(0!==a.length)return a.reduce((a,d)=>{let e=[b(d),d];return a&&c(a[0],e[0])===a[0]?a:e},null)[1]}function aR(a,b){return Object.prototype.hasOwnProperty.call(a,b)}function aS(a){if(null==a)return null;if("object"!=typeof a)throw new k("Week settings must be an object");if(!aT(a.firstDay,1,7)||!aT(a.minimalDays,1,7)||!Array.isArray(a.weekend)||a.weekend.some(a=>!aT(a,1,7)))throw new k("Invalid week settings");return{firstDay:a.firstDay,minimalDays:a.minimalDays,weekend:Array.from(a.weekend)}}function aT(a,b,c){return aN(a)&&a>=b&&a<=c}function aU(a,b=2){return a<0?"-"+(""+-a).padStart(b,"0"):(""+a).padStart(b,"0")}function aV(a){if(!aL(a)&&null!==a&&""!==a)return parseInt(a,10)}function aW(a){if(!aL(a)&&null!==a&&""!==a)return parseFloat(a)}function aX(a){if(!aL(a)&&null!==a&&""!==a)return Math.floor(1e3*parseFloat("0."+a))}function aY(a,b,c="round"){let d=10**b;switch(c){case"expand":return a>0?Math.ceil(a*d)/d:Math.floor(a*d)/d;case"trunc":return Math.trunc(a*d)/d;case"round":return Math.round(a*d)/d;case"floor":return Math.floor(a*d)/d;case"ceil":return Math.ceil(a*d)/d;default:throw RangeError(`Value rounding ${c} is out of range`)}}function aZ(a){return a%4==0&&(a%100!=0||a%400==0)}function a$(a){return aZ(a)?366:365}function a_(a,b){var c;let d=(c=b-1)-12*Math.floor(c/12)+1;return 2===d?aZ(a+(b-d)/12)?29:28:[31,null,31,30,31,30,31,31,30,31,30,31][d-1]}function a0(a){let b=Date.UTC(a.year,a.month-1,a.day,a.hour,a.minute,a.second,a.millisecond);return a.year<100&&a.year>=0&&(b=new Date(b)).setUTCFullYear(a.year,a.month-1,a.day),+b}function a1(a,b,c){return-aD(aB(a,1,b),c)+b-1}function a2(a,b=4,c=1){let d=a1(a,b,c),e=a1(a+1,b,c);return(a$(a)-d+e)/7}function a3(a){return a>99?a:a>aw.twoDigitCutoffYear?1900+a:2e3+a}function a4(a,b,c,d=null){let e=new Date(a),f={hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"};d&&(f.timeZone=d);let g={timeZoneName:b,...f},h=new Intl.DateTimeFormat(c,g).formatToParts(e).find(a=>"timezonename"===a.type.toLowerCase());return h?h.value:null}function a5(a,b){let c=parseInt(a,10);Number.isNaN(c)&&(c=0);let d=parseInt(b,10)||0,e=c<0||Object.is(c,-0)?-d:d;return 60*c+e}function a6(a){let b=Number(a);if("boolean"==typeof a||""===a||!Number.isFinite(b))throw new k(`Invalid unit value ${a}`);return b}function a7(a,b){let c={};for(let d in a)if(aR(a,d)){let e=a[d];if(null==e)continue;c[b(d)]=a6(e)}return c}function a8(a,b){let c=Math.trunc(Math.abs(a/60)),d=Math.trunc(Math.abs(a%60)),e=a>=0?"+":"-";switch(b){case"short":return`${e}${aU(c,2)}:${aU(d,2)}`;case"narrow":return`${e}${c}${d>0?`:${d}`:""}`;case"techie":return`${e}${aU(c,2)}${aU(d,2)}`;default:throw RangeError(`Value format ${b} is out of range for property format`)}}function a9(a){return["hour","minute","second","millisecond"].reduce((b,c)=>(b[c]=a[c],b),{})}let ba=["January","February","March","April","May","June","July","August","September","October","November","December"],bb=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],bc=["J","F","M","A","M","J","J","A","S","O","N","D"];function bd(a){switch(a){case"narrow":return[...bc];case"short":return[...bb];case"long":return[...ba];case"numeric":return["1","2","3","4","5","6","7","8","9","10","11","12"];case"2-digit":return["01","02","03","04","05","06","07","08","09","10","11","12"];default:return null}}let be=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],bf=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],bg=["M","T","W","T","F","S","S"];function bh(a){switch(a){case"narrow":return[...bg];case"short":return[...bf];case"long":return[...be];case"numeric":return["1","2","3","4","5","6","7"];default:return null}}let bi=["AM","PM"],bj=["Before Christ","Anno Domini"],bk=["BC","AD"],bl=["B","A"];function bm(a){switch(a){case"narrow":return[...bl];case"short":return[...bk];case"long":return[...bj];default:return null}}function bn(a,b){let c="";for(let d of a)d.literal?c+=d.val:c+=b(d.val);return c}let bo={D:p,DD:q,DDD:s,DDDD:t,t:u,tt:v,ttt:w,tttt:x,T:y,TT:z,TTT:A,TTTT:B,f:C,ff:E,fff:H,ffff:J,F:D,FF:F,FFF:I,FFFF:K};class bp{static create(a,b={}){return new bp(a,b)}static parseFormat(a){let b=null,c="",d=!1,e=[];for(let f=0;f<a.length;f++){let g=a.charAt(f);"'"===g?((c.length>0||d)&&e.push({literal:d||/^\s+$/.test(c),val:""===c?"'":c}),b=null,c="",d=!d):d||g===b?c+=g:(c.length>0&&e.push({literal:/^\s+$/.test(c),val:c}),c=g,b=g)}return c.length>0&&e.push({literal:d||/^\s+$/.test(c),val:c}),e}static macroTokenToFormatOpts(a){return bo[a]}constructor(a,b){this.opts=b,this.loc=a,this.systemLoc=null}formatWithSystemDefault(a,b){return null===this.systemLoc&&(this.systemLoc=this.loc.redefaultToSystem()),this.systemLoc.dtFormatter(a,{...this.opts,...b}).format()}dtFormatter(a,b={}){return this.loc.dtFormatter(a,{...this.opts,...b})}formatDateTime(a,b){return this.dtFormatter(a,b).format()}formatDateTimeParts(a,b){return this.dtFormatter(a,b).formatToParts()}formatInterval(a,b){return this.dtFormatter(a.start,b).dtf.formatRange(a.start.toJSDate(),a.end.toJSDate())}resolvedOptions(a,b){return this.dtFormatter(a,b).resolvedOptions()}num(a,b=0,c){if(this.opts.forceSimple)return aU(a,b);let d={...this.opts};return b>0&&(d.padTo=b),c&&(d.signDisplay=c),this.loc.numberFormatter(d).format(a)}formatDateTimeFromString(a,b){let c="en"===this.loc.listingMode(),d=this.loc.outputCalendar&&"gregory"!==this.loc.outputCalendar,e=(b,c)=>this.loc.extract(a,b,c),f=b=>a.isOffsetFixed&&0===a.offset&&b.allowZ?"Z":a.isValid?a.zone.formatOffset(a.ts,b.format):"",g=(b,d)=>c?bd(b)[a.month-1]:e(d?{month:b}:{month:b,day:"numeric"},"month"),h=(b,d)=>c?bh(b)[a.weekday-1]:e(d?{weekday:b}:{weekday:b,month:"long",day:"numeric"},"weekday"),i=b=>{let c=bp.macroTokenToFormatOpts(b);return c?this.formatWithSystemDefault(a,c):b},j=b=>c?bm(b)[a.year<0?0:1]:e({era:b},"era"),k=b=>{switch(b){case"S":return this.num(a.millisecond);case"u":case"SSS":return this.num(a.millisecond,3);case"s":return this.num(a.second);case"ss":return this.num(a.second,2);case"uu":return this.num(Math.floor(a.millisecond/10),2);case"uuu":return this.num(Math.floor(a.millisecond/100));case"m":return this.num(a.minute);case"mm":return this.num(a.minute,2);case"h":return this.num(a.hour%12==0?12:a.hour%12);case"hh":return this.num(a.hour%12==0?12:a.hour%12,2);case"H":return this.num(a.hour);case"HH":return this.num(a.hour,2);case"Z":return f({format:"narrow",allowZ:this.opts.allowZ});case"ZZ":return f({format:"short",allowZ:this.opts.allowZ});case"ZZZ":return f({format:"techie",allowZ:this.opts.allowZ});case"ZZZZ":return a.zone.offsetName(a.ts,{format:"short",locale:this.loc.locale});case"ZZZZZ":return a.zone.offsetName(a.ts,{format:"long",locale:this.loc.locale});case"z":return a.zoneName;case"a":return c?bi[a.hour<12?0:1]:e({hour:"numeric",hourCycle:"h12"},"dayperiod");case"d":return d?e({day:"numeric"},"day"):this.num(a.day);case"dd":return d?e({day:"2-digit"},"day"):this.num(a.day,2);case"c":case"E":return this.num(a.weekday);case"ccc":return h("short",!0);case"cccc":return h("long",!0);case"ccccc":return h("narrow",!0);case"EEE":return h("short",!1);case"EEEE":return h("long",!1);case"EEEEE":return h("narrow",!1);case"L":return d?e({month:"numeric",day:"numeric"},"month"):this.num(a.month);case"LL":return d?e({month:"2-digit",day:"numeric"},"month"):this.num(a.month,2);case"LLL":return g("short",!0);case"LLLL":return g("long",!0);case"LLLLL":return g("narrow",!0);case"M":return d?e({month:"numeric"},"month"):this.num(a.month);case"MM":return d?e({month:"2-digit"},"month"):this.num(a.month,2);case"MMM":return g("short",!1);case"MMMM":return g("long",!1);case"MMMMM":return g("narrow",!1);case"y":return d?e({year:"numeric"},"year"):this.num(a.year);case"yy":return d?e({year:"2-digit"},"year"):this.num(a.year.toString().slice(-2),2);case"yyyy":return d?e({year:"numeric"},"year"):this.num(a.year,4);case"yyyyyy":return d?e({year:"numeric"},"year"):this.num(a.year,6);case"G":return j("short");case"GG":return j("long");case"GGGGG":return j("narrow");case"kk":return this.num(a.weekYear.toString().slice(-2),2);case"kkkk":return this.num(a.weekYear,4);case"W":return this.num(a.weekNumber);case"WW":return this.num(a.weekNumber,2);case"n":return this.num(a.localWeekNumber);case"nn":return this.num(a.localWeekNumber,2);case"ii":return this.num(a.localWeekYear.toString().slice(-2),2);case"iiii":return this.num(a.localWeekYear,4);case"o":return this.num(a.ordinal);case"ooo":return this.num(a.ordinal,3);case"q":return this.num(a.quarter);case"qq":return this.num(a.quarter,2);case"X":return this.num(Math.floor(a.ts/1e3));case"x":return this.num(a.ts);default:return i(b)}};return bn(bp.parseFormat(b),k)}formatDurationFromString(a,b){let c="negativeLargestOnly"===this.opts.signMode?-1:1,d=a=>{switch(a[0]){case"S":return"milliseconds";case"s":return"seconds";case"m":return"minutes";case"h":return"hours";case"d":return"days";case"w":return"weeks";case"M":return"months";case"y":return"years";default:return null}},e=(a,b)=>e=>{let f=d(e);if(!f)return e;{let d,g=b.isNegativeDuration&&f!==b.largestUnit?c:1;return d="negativeLargestOnly"===this.opts.signMode&&f!==b.largestUnit?"never":"all"===this.opts.signMode?"always":"auto",this.num(a.get(f)*g,e.length,d)}},f=bp.parseFormat(b),g=f.reduce((a,{literal:b,val:c})=>b?a:a.concat(c),[]),h=a.shiftTo(...g.map(d).filter(a=>a)),i={isNegativeDuration:h<0,largestUnit:Object.keys(h.values)[0]};return bn(f,e(h,i))}}let bq=/[A-Za-z_+-]{1,256}(?::?\/[A-Za-z0-9_+-]{1,256}(?:\/[A-Za-z0-9_+-]{1,256})?)?/;function br(...a){let b=a.reduce((a,b)=>a+b.source,"");return RegExp(`^${b}$`)}function bs(...a){return b=>a.reduce(([a,c,d],e)=>{let[f,g,h]=e(b,d);return[{...a,...f},g||c,h]},[{},null,1]).slice(0,2)}function bt(a,...b){if(null==a)return[null,null];for(let[c,d]of b){let b=c.exec(a);if(b)return d(b)}return[null,null]}function bu(...a){return(b,c)=>{let d,e={};for(d=0;d<a.length;d++)e[a[d]]=aV(b[c+d]);return[e,null,c+d]}}let bv=/(?:([Zz])|([+-]\d\d)(?::?(\d\d))?)/,bw=`(?:${bv.source}?(?:\\[(${bq.source})\\])?)?`,bx=/(\d\d)(?::?(\d\d)(?::?(\d\d)(?:[.,](\d{1,30}))?)?)?/,by=RegExp(`${bx.source}${bw}`),bz=RegExp(`(?:[Tt]${by.source})?`),bA=bu("weekYear","weekNumber","weekDay"),bB=bu("year","ordinal"),bC=RegExp(`${bx.source} ?(?:${bv.source}|(${bq.source}))?`),bD=RegExp(`(?: ${bC.source})?`);function bE(a,b,c){let d=a[b];return aL(d)?c:aV(d)}function bF(a,b){return[{hours:bE(a,b,0),minutes:bE(a,b+1,0),seconds:bE(a,b+2,0),milliseconds:aX(a[b+3])},null,b+4]}function bG(a,b){let c=!a[b]&&!a[b+1],d=a5(a[b+1],a[b+2]);return[{},c?null:ag.instance(d),b+3]}function bH(a,b){return[{},a[b]?R.create(a[b]):null,b+1]}let bI=RegExp(`^T?${bx.source}$`),bJ=/^-?P(?:(?:(-?\d{1,20}(?:\.\d{1,20})?)Y)?(?:(-?\d{1,20}(?:\.\d{1,20})?)M)?(?:(-?\d{1,20}(?:\.\d{1,20})?)W)?(?:(-?\d{1,20}(?:\.\d{1,20})?)D)?(?:T(?:(-?\d{1,20}(?:\.\d{1,20})?)H)?(?:(-?\d{1,20}(?:\.\d{1,20})?)M)?(?:(-?\d{1,20})(?:[.,](-?\d{1,20}))?S)?)?)$/;function bK(a){let[b,c,d,e,f,g,h,i,j]=a,k="-"===b[0],l=i&&"-"===i[0],m=(a,b=!1)=>void 0!==a&&(b||a&&k)?-a:a;return[{years:m(aW(c)),months:m(aW(d)),weeks:m(aW(e)),days:m(aW(f)),hours:m(aW(g)),minutes:m(aW(h)),seconds:m(aW(i),"-0"===i),milliseconds:m(aX(j),l)}]}let bL={GMT:0,EDT:-240,EST:-300,CDT:-300,CST:-360,MDT:-360,MST:-420,PDT:-420,PST:-480};function bM(a,b,c,d,e,f,g){let h={year:2===b.length?a3(aV(b)):aV(b),month:bb.indexOf(c)+1,day:aV(d),hour:aV(e),minute:aV(f)};return g&&(h.second=aV(g)),a&&(h.weekday=a.length>3?be.indexOf(a)+1:bf.indexOf(a)+1),h}let bN=/^(?:(Mon|Tue|Wed|Thu|Fri|Sat|Sun),\s)?(\d{1,2})\s(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s(\d{2,4})\s(\d\d):(\d\d)(?::(\d\d))?\s(?:(UT|GMT|[ECMP][SD]T)|([Zz])|(?:([+-]\d\d)(\d\d)))$/;function bO(a){let[,b,c,d,e,f,g,h,i,j,k,l]=a;return[bM(b,e,d,c,f,g,h),new ag(i?bL[i]:j?0:a5(k,l))]}let bP=/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d\d) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d\d):(\d\d):(\d\d) GMT$/,bQ=/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d\d)-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d\d) (\d\d):(\d\d):(\d\d) GMT$/,bR=/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( \d|\d\d) (\d\d):(\d\d):(\d\d) (\d{4})$/;function bS(a){let[,b,c,d,e,f,g,h]=a;return[bM(b,e,d,c,f,g,h),ag.utcInstance]}function bT(a){let[,b,c,d,e,f,g,h]=a;return[bM(b,h,c,d,e,f,g),ag.utcInstance]}let bU=br(/([+-]\d{6}|\d{4})(?:-?(\d\d)(?:-?(\d\d))?)?/,bz),bV=br(/(\d{4})-?W(\d\d)(?:-?(\d))?/,bz),bW=br(/(\d{4})-?(\d{3})/,bz),bX=br(by),bY=bs(function(a,b){return[{year:bE(a,b),month:bE(a,b+1,1),day:bE(a,b+2,1)},null,b+3]},bF,bG,bH),bZ=bs(bA,bF,bG,bH),b$=bs(bB,bF,bG,bH),b_=bs(bF,bG,bH),b0=bs(bF),b1=br(/(\d{4})-(\d\d)-(\d\d)/,bD),b2=br(bC),b3=bs(bF,bG,bH),b4="Invalid Duration",b5={weeks:{days:7,hours:168,minutes:10080,seconds:604800,milliseconds:6048e5},days:{hours:24,minutes:1440,seconds:86400,milliseconds:864e5},hours:{minutes:60,seconds:3600,milliseconds:36e5},minutes:{seconds:60,milliseconds:6e4},seconds:{milliseconds:1e3}},b6={years:{quarters:4,months:12,weeks:52,days:365,hours:8760,minutes:525600,seconds:31536e3,milliseconds:31536e6},quarters:{months:3,weeks:13,days:91,hours:2184,minutes:131040,seconds:7862400,milliseconds:78624e5},months:{weeks:4,days:30,hours:720,minutes:43200,seconds:2592e3,milliseconds:2592e6},...b5},b7={years:{quarters:4,months:12,weeks:52.1775,days:365.2425,hours:8765.82,minutes:525949.2,seconds:525949.2*60,milliseconds:525949.2*60*1e3},quarters:{months:3,weeks:13.044375,days:91.310625,hours:2191.455,minutes:131487.3,seconds:525949.2*60/4,milliseconds:525949.2*60*1e3/4},months:{weeks:30.436875/7,days:30.436875,hours:730.485,minutes:43829.1,seconds:2629746,milliseconds:2629746e3},...b5},b8=["years","quarters","months","weeks","days","hours","minutes","seconds","milliseconds"],b9=b8.slice(0).reverse();function ca(a,b,c=!1){return new ce({values:c?b.values:{...a.values,...b.values||{}},loc:a.loc.clone(b.loc),conversionAccuracy:b.conversionAccuracy||a.conversionAccuracy,matrix:b.matrix||a.matrix})}function cb(a,b){var c;let d=null!=(c=b.milliseconds)?c:0;for(let c of b9.slice(1))b[c]&&(d+=b[c]*a[c].milliseconds);return d}function cc(a,b){let c=0>cb(a,b)?-1:1;b8.reduceRight((d,e)=>{if(aL(b[e]))return d;if(d){let f=b[d]*c,g=a[e][d],h=Math.floor(f/g);b[e]+=h*c,b[d]-=h*g*c}return e},null),b8.reduce((c,d)=>{if(aL(b[d]))return c;if(c){let e=b[c]%1;b[c]-=e,b[d]+=e*a[c][d]}return d},null)}function cd(a){let b={};for(let[c,d]of Object.entries(a))0!==d&&(b[c]=d);return b}class ce{constructor(a){let b="longterm"===a.conversionAccuracy,c=b?b7:b6;a.matrix&&(c=a.matrix),this.values=a.values,this.loc=a.loc||ae.create(),this.conversionAccuracy=b?"longterm":"casual",this.invalid=a.invalid||null,this.matrix=c,this.isLuxonDuration=!0}static fromMillis(a,b){return ce.fromObject({milliseconds:a},b)}static fromObject(a,b={}){if(null==a||"object"!=typeof a)throw new k(`Duration.fromObject: argument expected to be an object, got ${null===a?"null":typeof a}`);return new ce({values:a7(a,ce.normalizeUnit),loc:ae.fromObject(b),conversionAccuracy:b.conversionAccuracy,matrix:b.matrix})}static fromDurationLike(a){if(aM(a))return ce.fromMillis(a);if(ce.isDuration(a))return a;if("object"==typeof a)return ce.fromObject(a);throw new k(`Unknown duration argument ${a} of type ${typeof a}`)}static fromISO(a,b){let[c]=bt(a,[bJ,bK]);return c?ce.fromObject(c,b):ce.invalid("unparsable",`the input "${a}" can't be parsed as ISO 8601`)}static fromISOTime(a,b){let[c]=bt(a,[bI,b0]);return c?ce.fromObject(c,b):ce.invalid("unparsable",`the input "${a}" can't be parsed as ISO 8601`)}static invalid(a,b=null){if(!a)throw new k("need to specify a reason the Duration is invalid");let c=a instanceof ax?a:new ax(a,b);if(!aw.throwOnInvalid)return new ce({invalid:c});throw new h(c)}static normalizeUnit(a){let b={year:"years",years:"years",quarter:"quarters",quarters:"quarters",month:"months",months:"months",week:"weeks",weeks:"weeks",day:"days",days:"days",hour:"hours",hours:"hours",minute:"minutes",minutes:"minutes",second:"seconds",seconds:"seconds",millisecond:"milliseconds",milliseconds:"milliseconds"}[a?a.toLowerCase():a];if(!b)throw new j(a);return b}static isDuration(a){return a&&a.isLuxonDuration||!1}get locale(){return this.isValid?this.loc.locale:null}get numberingSystem(){return this.isValid?this.loc.numberingSystem:null}toFormat(a,b={}){let c={...b,floor:!1!==b.round&&!1!==b.floor};return this.isValid?bp.create(this.loc,c).formatDurationFromString(this,a):b4}toHuman(a={}){if(!this.isValid)return b4;let b=!1!==a.showZeros,c=b8.map(c=>{let d=this.values[c];return aL(d)||0===d&&!b?null:this.loc.numberFormatter({style:"unit",unitDisplay:"long",...a,unit:c.slice(0,-1)}).format(d)}).filter(a=>a);return this.loc.listFormatter({type:"conjunction",style:a.listStyle||"narrow",...a}).format(c)}toObject(){return this.isValid?{...this.values}:{}}toISO(){if(!this.isValid)return null;let a="P";return 0!==this.years&&(a+=this.years+"Y"),(0!==this.months||0!==this.quarters)&&(a+=this.months+3*this.quarters+"M"),0!==this.weeks&&(a+=this.weeks+"W"),0!==this.days&&(a+=this.days+"D"),(0!==this.hours||0!==this.minutes||0!==this.seconds||0!==this.milliseconds)&&(a+="T"),0!==this.hours&&(a+=this.hours+"H"),0!==this.minutes&&(a+=this.minutes+"M"),(0!==this.seconds||0!==this.milliseconds)&&(a+=aY(this.seconds+this.milliseconds/1e3,3)+"S"),"P"===a&&(a+="T0S"),a}toISOTime(a={}){if(!this.isValid)return null;let b=this.toMillis();return b<0||b>=864e5?null:(a={suppressMilliseconds:!1,suppressSeconds:!1,includePrefix:!1,format:"extended",...a,includeOffset:!1},cW.fromMillis(b,{zone:"UTC"}).toISOTime(a))}toJSON(){return this.toISO()}toString(){return this.toISO()}[Symbol.for("nodejs.util.inspect.custom")](){return this.isValid?`Duration { values: ${JSON.stringify(this.values)} }`:`Duration { Invalid, reason: ${this.invalidReason} }`}toMillis(){return this.isValid?cb(this.matrix,this.values):0/0}valueOf(){return this.toMillis()}plus(a){if(!this.isValid)return this;let b=ce.fromDurationLike(a),c={};for(let a of b8)(aR(b.values,a)||aR(this.values,a))&&(c[a]=b.get(a)+this.get(a));return ca(this,{values:c},!0)}minus(a){if(!this.isValid)return this;let b=ce.fromDurationLike(a);return this.plus(b.negate())}mapUnits(a){if(!this.isValid)return this;let b={};for(let c of Object.keys(this.values))b[c]=a6(a(this.values[c],c));return ca(this,{values:b},!0)}get(a){return this[ce.normalizeUnit(a)]}set(a){return this.isValid?ca(this,{values:{...this.values,...a7(a,ce.normalizeUnit)}}):this}reconfigure({locale:a,numberingSystem:b,conversionAccuracy:c,matrix:d}={}){return ca(this,{loc:this.loc.clone({locale:a,numberingSystem:b}),matrix:d,conversionAccuracy:c})}as(a){return this.isValid?this.shiftTo(a).get(a):0/0}normalize(){if(!this.isValid)return this;let a=this.toObject();return cc(this.matrix,a),ca(this,{values:a},!0)}rescale(){return this.isValid?ca(this,{values:cd(this.normalize().shiftToAll().toObject())},!0):this}shiftTo(...a){let b;if(!this.isValid||0===a.length)return this;a=a.map(a=>ce.normalizeUnit(a));let c={},d={},e=this.toObject();for(let f of b8)if(a.indexOf(f)>=0){b=f;let a=0;for(let b in d)a+=this.matrix[b][f]*d[b],d[b]=0;aM(e[f])&&(a+=e[f]);let g=Math.trunc(a);c[f]=g,d[f]=(1e3*a-1e3*g)/1e3}else aM(e[f])&&(d[f]=e[f]);for(let a in d)0!==d[a]&&(c[b]+=a===b?d[a]:d[a]/this.matrix[b][a]);return cc(this.matrix,c),ca(this,{values:c},!0)}shiftToAll(){return this.isValid?this.shiftTo("years","months","weeks","days","hours","minutes","seconds","milliseconds"):this}negate(){if(!this.isValid)return this;let a={};for(let b of Object.keys(this.values))a[b]=0===this.values[b]?0:-this.values[b];return ca(this,{values:a},!0)}removeZeros(){return this.isValid?ca(this,{values:cd(this.values)},!0):this}get years(){return this.isValid?this.values.years||0:0/0}get quarters(){return this.isValid?this.values.quarters||0:0/0}get months(){return this.isValid?this.values.months||0:0/0}get weeks(){return this.isValid?this.values.weeks||0:0/0}get days(){return this.isValid?this.values.days||0:0/0}get hours(){return this.isValid?this.values.hours||0:0/0}get minutes(){return this.isValid?this.values.minutes||0:0/0}get seconds(){return this.isValid?this.values.seconds||0:0/0}get milliseconds(){return this.isValid?this.values.milliseconds||0:0/0}get isValid(){return null===this.invalid}get invalidReason(){return this.invalid?this.invalid.reason:null}get invalidExplanation(){return this.invalid?this.invalid.explanation:null}equals(a){if(!this.isValid||!a.isValid||!this.loc.equals(a.loc))return!1;for(let d of b8){var b,c;if(b=this.values[d],c=a.values[d],void 0===b||0===b?void 0!==c&&0!==c:b!==c)return!1}return!0}}let cf="Invalid Interval";class cg{constructor(a){this.s=a.start,this.e=a.end,this.invalid=a.invalid||null,this.isLuxonInterval=!0}static invalid(a,b=null){if(!a)throw new k("need to specify a reason the Interval is invalid");let c=a instanceof ax?a:new ax(a,b);if(!aw.throwOnInvalid)return new cg({invalid:c});throw new g(c)}static fromDateTimes(a,b){var c,d;let e=cX(a),f=cX(b),g=(c=e,d=f,c&&c.isValid?d&&d.isValid?d<c?cg.invalid("end before start",`The end of an interval must be after its start, but you had start=${c.toISO()} and end=${d.toISO()}`):null:cg.invalid("missing or invalid end"):cg.invalid("missing or invalid start"));return null==g?new cg({start:e,end:f}):g}static after(a,b){let c=ce.fromDurationLike(b),d=cX(a);return cg.fromDateTimes(d,d.plus(c))}static before(a,b){let c=ce.fromDurationLike(b),d=cX(a);return cg.fromDateTimes(d.minus(c),d)}static fromISO(a,b){let[c,d]=(a||"").split("/",2);if(c&&d){let a,e,f,g;try{e=(a=cW.fromISO(c,b)).isValid}catch(a){e=!1}try{g=(f=cW.fromISO(d,b)).isValid}catch(a){g=!1}if(e&&g)return cg.fromDateTimes(a,f);if(e){let c=ce.fromISO(d,b);if(c.isValid)return cg.after(a,c)}else if(g){let a=ce.fromISO(c,b);if(a.isValid)return cg.before(f,a)}}return cg.invalid("unparsable",`the input "${a}" can't be parsed as ISO 8601`)}static isInterval(a){return a&&a.isLuxonInterval||!1}get start(){return this.isValid?this.s:null}get end(){return this.isValid?this.e:null}get lastDateTime(){return this.isValid&&this.e?this.e.minus(1):null}get isValid(){return null===this.invalidReason}get invalidReason(){return this.invalid?this.invalid.reason:null}get invalidExplanation(){return this.invalid?this.invalid.explanation:null}length(a="milliseconds"){return this.isValid?this.toDuration(a).get(a):0/0}count(a="milliseconds",b){let c;if(!this.isValid)return 0/0;let d=this.start.startOf(a,b);return Math.floor((c=(c=null!=b&&b.useLocaleWeeks?this.end.reconfigure({locale:d.locale}):this.end).startOf(a,b)).diff(d,a).get(a))+(c.valueOf()!==this.end.valueOf())}hasSame(a){return!!this.isValid&&(this.isEmpty()||this.e.minus(1).hasSame(this.s,a))}isEmpty(){return this.s.valueOf()===this.e.valueOf()}isAfter(a){return!!this.isValid&&this.s>a}isBefore(a){return!!this.isValid&&this.e<=a}contains(a){return!!this.isValid&&this.s<=a&&this.e>a}set({start:a,end:b}={}){return this.isValid?cg.fromDateTimes(a||this.s,b||this.e):this}splitAt(...a){if(!this.isValid)return[];let b=a.map(cX).filter(a=>this.contains(a)).sort((a,b)=>a.toMillis()-b.toMillis()),c=[],{s:d}=this,e=0;for(;d<this.e;){let a=b[e]||this.e,f=+a>+this.e?this.e:a;c.push(cg.fromDateTimes(d,f)),d=f,e+=1}return c}splitBy(a){let b=ce.fromDurationLike(a);if(!this.isValid||!b.isValid||0===b.as("milliseconds"))return[];let{s:c}=this,d=1,e,f=[];for(;c<this.e;){let a=this.start.plus(b.mapUnits(a=>a*d));e=+a>+this.e?this.e:a,f.push(cg.fromDateTimes(c,e)),c=e,d+=1}return f}divideEqually(a){return this.isValid?this.splitBy(this.length()/a).slice(0,a):[]}overlaps(a){return this.e>a.s&&this.s<a.e}abutsStart(a){return!!this.isValid&&+this.e==+a.s}abutsEnd(a){return!!this.isValid&&+a.e==+this.s}engulfs(a){return!!this.isValid&&this.s<=a.s&&this.e>=a.e}equals(a){return!!this.isValid&&!!a.isValid&&this.s.equals(a.s)&&this.e.equals(a.e)}intersection(a){if(!this.isValid)return this;let b=this.s>a.s?this.s:a.s,c=this.e<a.e?this.e:a.e;return b>=c?null:cg.fromDateTimes(b,c)}union(a){if(!this.isValid)return this;let b=this.s<a.s?this.s:a.s,c=this.e>a.e?this.e:a.e;return cg.fromDateTimes(b,c)}static merge(a){let[b,c]=a.sort((a,b)=>a.s-b.s).reduce(([a,b],c)=>b?b.overlaps(c)||b.abutsStart(c)?[a,b.union(c)]:[a.concat([b]),c]:[a,c],[[],null]);return c&&b.push(c),b}static xor(a){let b=null,c=0,d=[],e=a.map(a=>[{time:a.s,type:"s"},{time:a.e,type:"e"}]);for(let a of Array.prototype.concat(...e).sort((a,b)=>a.time-b.time))1===(c+="s"===a.type?1:-1)?b=a.time:(b&&+b!=+a.time&&d.push(cg.fromDateTimes(b,a.time)),b=null);return cg.merge(d)}difference(...a){return cg.xor([this].concat(a)).map(a=>this.intersection(a)).filter(a=>a&&!a.isEmpty())}toString(){return this.isValid?`[${this.s.toISO()} – ${this.e.toISO()})`:cf}[Symbol.for("nodejs.util.inspect.custom")](){return this.isValid?`Interval { start: ${this.s.toISO()}, end: ${this.e.toISO()} }`:`Interval { Invalid, reason: ${this.invalidReason} }`}toLocaleString(a=p,b={}){return this.isValid?bp.create(this.s.loc.clone(b),a).formatInterval(this):cf}toISO(a){return this.isValid?`${this.s.toISO(a)}/${this.e.toISO(a)}`:cf}toISODate(){return this.isValid?`${this.s.toISODate()}/${this.e.toISODate()}`:cf}toISOTime(a){return this.isValid?`${this.s.toISOTime(a)}/${this.e.toISOTime(a)}`:cf}toFormat(a,{separator:b=" – "}={}){return this.isValid?`${this.s.toFormat(a)}${b}${this.e.toFormat(a)}`:cf}toDuration(a,b){return this.isValid?this.e.diff(this.s,a,b):ce.invalid(this.invalidReason)}mapEndpoints(a){return cg.fromDateTimes(a(this.s),a(this.e))}}class ch{static hasDST(a=aw.defaultZone){let b=cW.now().setZone(a).set({month:12});return!a.isUniversal&&b.offset!==b.set({month:6}).offset}static isValidIANAZone(a){return R.isValidZone(a)}static normalizeZone(a){return ai(a,aw.defaultZone)}static getStartOfWeek({locale:a=null,locObj:b=null}={}){return(b||ae.create(a)).getStartOfWeek()}static getMinimumDaysInFirstWeek({locale:a=null,locObj:b=null}={}){return(b||ae.create(a)).getMinDaysInFirstWeek()}static getWeekendWeekdays({locale:a=null,locObj:b=null}={}){return(b||ae.create(a)).getWeekendDays().slice()}static months(a="long",{locale:b=null,numberingSystem:c=null,locObj:d=null,outputCalendar:e="gregory"}={}){return(d||ae.create(b,c,e)).months(a)}static monthsFormat(a="long",{locale:b=null,numberingSystem:c=null,locObj:d=null,outputCalendar:e="gregory"}={}){return(d||ae.create(b,c,e)).months(a,!0)}static weekdays(a="long",{locale:b=null,numberingSystem:c=null,locObj:d=null}={}){return(d||ae.create(b,c,null)).weekdays(a)}static weekdaysFormat(a="long",{locale:b=null,numberingSystem:c=null,locObj:d=null}={}){return(d||ae.create(b,c,null)).weekdays(a,!0)}static meridiems({locale:a=null}={}){return ae.create(a).meridiems()}static eras(a="short",{locale:b=null}={}){return ae.create(b,null,"gregory").eras(a)}static features(){return{relative:aO(),localeWeek:aP()}}}function ci(a,b){let c=a=>a.toUTC(0,{keepLocalTime:!0}).startOf("day").valueOf(),d=c(b)-c(a);return Math.floor(ce.fromMillis(d).as("days"))}function cj(a,b=a=>a){return{regex:a,deser:([a])=>b(function(a){let b=parseInt(a,10);if(!isNaN(b))return b;b="";for(let c=0;c<a.length;c++){let d=a.charCodeAt(c);if(-1!==a[c].search(aj.hanidec))b+=al.indexOf(a[c]);else for(let a in ak){let[c,e]=ak[a];d>=c&&d<=e&&(b+=d-c)}}return parseInt(b,10)}(a))}}let ck=String.fromCharCode(160),cl=`[ ${ck}]`,cm=RegExp(cl,"g");function cn(a){return a.replace(/\./g,"\\.?").replace(cm,cl)}function co(a){return a.replace(/\./g,"").replace(cm," ").toLowerCase()}function cp(a,b){return null===a?null:{regex:RegExp(a.map(cn).join("|")),deser:([c])=>a.findIndex(a=>co(c)===co(a))+b}}function cq(a,b){return{regex:a,deser:([,a,b])=>a5(a,b),groups:b}}function cr(a){return{regex:a,deser:([a])=>a}}let cs={year:{"2-digit":"yy",numeric:"yyyyy"},month:{numeric:"M","2-digit":"MM",short:"MMM",long:"MMMM"},day:{numeric:"d","2-digit":"dd"},weekday:{short:"EEE",long:"EEEE"},dayperiod:"a",dayPeriod:"a",hour12:{numeric:"h","2-digit":"hh"},hour24:{numeric:"H","2-digit":"HH"},minute:{numeric:"m","2-digit":"mm"},second:{numeric:"s","2-digit":"ss"},timeZoneName:{long:"ZZZZZ",short:"ZZZ"}},ct=null;function cu(a,b){return Array.prototype.concat(...a.map(a=>(function(a,b){if(a.literal)return a;let c=cx(bp.macroTokenToFormatOpts(a.val),b);return null==c||c.includes(void 0)?a:c})(a,b)))}class cv{constructor(a,b){if(this.locale=a,this.format=b,this.tokens=cu(bp.parseFormat(b),a),this.units=this.tokens.map(b=>{let c,d,e,f,g,h,i,j,k,l,m,n,o;return c=an(a),d=an(a,"{2}"),e=an(a,"{3}"),f=an(a,"{4}"),g=an(a,"{6}"),h=an(a,"{1,2}"),i=an(a,"{1,3}"),j=an(a,"{1,6}"),k=an(a,"{1,9}"),l=an(a,"{2,4}"),m=an(a,"{4,6}"),n=a=>({regex:RegExp(a.val.replace(/[\-\[\]{}()*+?.,\\\^$|#\s]/g,"\\$&")),deser:([a])=>a,literal:!0}),(o=(o=>{if(b.literal)return n(o);switch(o.val){case"G":return cp(a.eras("short"),0);case"GG":return cp(a.eras("long"),0);case"y":return cj(j);case"yy":case"kk":return cj(l,a3);case"yyyy":case"kkkk":return cj(f);case"yyyyy":return cj(m);case"yyyyyy":return cj(g);case"M":case"L":case"d":case"H":case"h":case"m":case"q":case"s":case"W":return cj(h);case"MM":case"LL":case"dd":case"HH":case"hh":case"mm":case"qq":case"ss":case"WW":return cj(d);case"MMM":return cp(a.months("short",!0),1);case"MMMM":return cp(a.months("long",!0),1);case"LLL":return cp(a.months("short",!1),1);case"LLLL":return cp(a.months("long",!1),1);case"o":case"S":return cj(i);case"ooo":case"SSS":return cj(e);case"u":return cr(k);case"uu":return cr(h);case"uuu":case"E":case"c":return cj(c);case"a":return cp(a.meridiems(),0);case"EEE":return cp(a.weekdays("short",!1),1);case"EEEE":return cp(a.weekdays("long",!1),1);case"ccc":return cp(a.weekdays("short",!0),1);case"cccc":return cp(a.weekdays("long",!0),1);case"Z":case"ZZ":return cq(RegExp(`([+-]${h.source})(?::(${d.source}))?`),2);case"ZZZ":return cq(RegExp(`([+-]${h.source})(${d.source})?`),2);case"z":return cr(/[a-z_+-/]{1,256}?/i);case" ":return cr(/[^\S\n\r]/);default:return n(o)}})(b)||{invalidReason:"missing Intl.DateTimeFormat.formatToParts support"}).token=b,o}),this.disqualifyingUnit=this.units.find(a=>a.invalidReason),!this.disqualifyingUnit){var c;let a,[b,d]=(a=(c=this.units).map(a=>a.regex).reduce((a,b)=>`${a}(${b.source})`,""),[`^${a}$`,c]);this.regex=RegExp(b,"i"),this.handlers=d}}explainFromTokens(a){if(!this.isValid)return{input:a,tokens:this.tokens,invalidReason:this.invalidReason};{let b,c,[d,e]=function(a,b,c){let d=a.match(b);if(!d)return[d,{}];{let a={},b=1;for(let e in c)if(aR(c,e)){let f=c[e],g=f.groups?f.groups+1:1;!f.literal&&f.token&&(a[f.token.val[0]]=f.deser(d.slice(b,b+g))),b+=g}return[d,a]}}(a,this.regex,this.handlers),[f,g,h]=e?(c=null,aL(e.z)||(c=R.create(e.z)),aL(e.Z)||(c||(c=new ag(e.Z)),b=e.Z),aL(e.q)||(e.M=(e.q-1)*3+1),aL(e.h)||(e.h<12&&1===e.a?e.h+=12:12===e.h&&0===e.a&&(e.h=0)),0===e.G&&e.y&&(e.y=-e.y),aL(e.u)||(e.S=aX(e.u)),[Object.keys(e).reduce((a,b)=>{let c=(a=>{switch(a){case"S":return"millisecond";case"s":return"second";case"m":return"minute";case"h":case"H":return"hour";case"d":return"day";case"o":return"ordinal";case"L":case"M":return"month";case"y":return"year";case"E":case"c":return"weekday";case"W":return"weekNumber";case"k":return"weekYear";case"q":return"quarter";default:return null}})(b);return c&&(a[c]=e[b]),a},{}),c,b]):[null,null,void 0];if(aR(e,"a")&&aR(e,"H"))throw new i("Can't include meridiem when specifying 24-hour format");return{input:a,tokens:this.tokens,regex:this.regex,rawMatches:d,matches:e,result:f,zone:g,specificOffset:h}}}get isValid(){return!this.disqualifyingUnit}get invalidReason(){return this.disqualifyingUnit?this.disqualifyingUnit.invalidReason:null}}function cw(a,b,c){return new cv(a,c).explainFromTokens(b)}function cx(a,b){if(!a)return null;let c=bp.create(b,a).dtFormatter((ct||(ct=cW.fromMillis(0x16a2e5618e3)),ct)),d=c.formatToParts(),e=c.resolvedOptions();return d.map(b=>(function(a,b,c){let{type:d,value:e}=a;if("literal"===d){let a=/^\s+$/.test(e);return{literal:!a,val:a?" ":e}}let f=b[d],g=d;"hour"===d&&(g=null!=b.hour12?b.hour12?"hour12":"hour24":null!=b.hourCycle?"h11"===b.hourCycle||"h12"===b.hourCycle?"hour12":"hour24":c.hour12?"hour12":"hour24");let h=cs[g];if("object"==typeof h&&(h=h[f]),h)return{literal:!1,val:h}})(b,a,e))}let cy="Invalid DateTime";function cz(a){return new ax("unsupported zone",`the zone "${a.name}" is not supported`)}function cA(a){return null===a.weekData&&(a.weekData=aE(a.c)),a.weekData}function cB(a){return null===a.localWeekData&&(a.localWeekData=aE(a.c,a.loc.getMinDaysInFirstWeek(),a.loc.getStartOfWeek())),a.localWeekData}function cC(a,b){let c={ts:a.ts,zone:a.zone,c:a.c,o:a.o,loc:a.loc,invalid:a.invalid};return new cW({...c,...b,old:c})}function cD(a,b,c){let d=a-60*b*1e3,e=c.offset(d);if(b===e)return[d,b];d-=(e-b)*60*1e3;let f=c.offset(d);return e===f?[d,e]:[a-60*Math.min(e,f)*1e3,Math.max(e,f)]}function cE(a,b){let c=new Date(a+=60*b*1e3);return{year:c.getUTCFullYear(),month:c.getUTCMonth()+1,day:c.getUTCDate(),hour:c.getUTCHours(),minute:c.getUTCMinutes(),second:c.getUTCSeconds(),millisecond:c.getUTCMilliseconds()}}function cF(a,b){let c=a.o,d=a.c.year+Math.trunc(b.years),e=a.c.month+Math.trunc(b.months)+3*Math.trunc(b.quarters),f={...a.c,year:d,month:e,day:Math.min(a.c.day,a_(d,e))+Math.trunc(b.days)+7*Math.trunc(b.weeks)},g=ce.fromObject({years:b.years-Math.trunc(b.years),quarters:b.quarters-Math.trunc(b.quarters),months:b.months-Math.trunc(b.months),weeks:b.weeks-Math.trunc(b.weeks),days:b.days-Math.trunc(b.days),hours:b.hours,minutes:b.minutes,seconds:b.seconds,milliseconds:b.milliseconds}).as("milliseconds"),[h,i]=cD(a0(f),c,a.zone);return 0!==g&&(h+=g,i=a.zone.offset(h)),{ts:h,o:i}}function cG(a,b,c,d,e,f){let{setZone:g,zone:h}=c;if((!a||0===Object.keys(a).length)&&!b)return cW.invalid(new ax("unparsable",`the input "${e}" can't be parsed as ${d}`));{let d=cW.fromObject(a,{...c,zone:b||h,specificOffset:f});return g?d:d.setZone(h)}}function cH(a,b,c=!0){return a.isValid?bp.create(ae.create("en-US"),{allowZ:c,forceSimple:!0}).formatDateTimeFromString(a,b):null}function cI(a,b,c){let d=a.c.year>9999||a.c.year<0,e="";if(d&&a.c.year>=0&&(e+="+"),e+=aU(a.c.year,d?6:4),"year"===c)return e;if(b){if(e+="-",e+=aU(a.c.month),"month"===c)return e;e+="-"}else if(e+=aU(a.c.month),"month"===c)return e;return e+aU(a.c.day)}function cJ(a,b,c,d,e,f,g){let h=!c||0!==a.c.millisecond||0!==a.c.second,i="";switch(g){case"day":case"month":case"year":break;default:if(i+=aU(a.c.hour),"hour"===g)break;if(b){if(i+=":",i+=aU(a.c.minute),"minute"===g)break;h&&(i+=":",i+=aU(a.c.second))}else{if(i+=aU(a.c.minute),"minute"===g)break;h&&(i+=aU(a.c.second))}if("second"===g)break;h&&(!d||0!==a.c.millisecond)&&(i+=".",i+=aU(a.c.millisecond,3))}return e&&(a.isOffsetFixed&&0===a.offset&&!f?i+="Z":a.o<0?(i+="-",i+=aU(Math.trunc(-a.o/60)),i+=":",i+=aU(Math.trunc(-a.o%60))):(i+="+",i+=aU(Math.trunc(a.o/60)),i+=":",i+=aU(Math.trunc(a.o%60)))),f&&(i+="["+a.zone.ianaName+"]"),i}let cK={month:1,day:1,hour:0,minute:0,second:0,millisecond:0},cL={weekNumber:1,weekday:1,hour:0,minute:0,second:0,millisecond:0},cM={ordinal:1,hour:0,minute:0,second:0,millisecond:0},cN=["year","month","day","hour","minute","second","millisecond"],cO=["weekYear","weekNumber","weekday","hour","minute","second","millisecond"],cP=["year","ordinal","hour","minute","second","millisecond"];function cQ(a){let b={year:"year",years:"year",month:"month",months:"month",day:"day",days:"day",hour:"hour",hours:"hour",minute:"minute",minutes:"minute",quarter:"quarter",quarters:"quarter",second:"second",seconds:"second",millisecond:"millisecond",milliseconds:"millisecond",weekday:"weekday",weekdays:"weekday",weeknumber:"weekNumber",weeksnumber:"weekNumber",weeknumbers:"weekNumber",weekyear:"weekYear",weekyears:"weekYear",ordinal:"ordinal"}[a.toLowerCase()];if(!b)throw new j(a);return b}function cR(a){switch(a.toLowerCase()){case"localweekday":case"localweekdays":return"localWeekday";case"localweeknumber":case"localweeknumbers":return"localWeekNumber";case"localweekyear":case"localweekyears":return"localWeekYear";default:return cQ(a)}}function cS(a,b){let c,e,f=ai(b.zone,aw.defaultZone);if(!f.isValid)return cW.invalid(cz(f));let g=ae.fromObject(b);if(aL(a.year))c=aw.now();else{for(let b of cN)aL(a[b])&&(a[b]=cK[b]);let b=aJ(a)||aK(a);if(b)return cW.invalid(b);let g=function(a){if(void 0===d&&(d=aw.now()),"iana"!==a.type)return a.offset(d);let b=a.name,c=cV.get(b);return void 0===c&&(c=a.offset(d),cV.set(b,c)),c}(f);[c,e]=cD(a0(a),g,f)}return new cW({ts:c,zone:f,loc:g,o:e})}function cT(a,b,c){let d=!!aL(c.round)||c.round,e=aL(c.rounding)?"trunc":c.rounding,f=(a,f)=>(a=aY(a,d||c.calendary?0:2,c.calendary?"round":e),b.loc.clone(c).relFormatter(c).format(a,f)),g=d=>c.calendary?b.hasSame(a,d)?0:b.startOf(d).diff(a.startOf(d),d).get(d):b.diff(a,d).get(d);if(c.unit)return f(g(c.unit),c.unit);for(let a of c.units){let b=g(a);if(Math.abs(b)>=1)return f(b,a)}return f(a>b?-0:0,c.units[c.units.length-1])}function cU(a){let b={},c;return a.length>0&&"object"==typeof a[a.length-1]?(b=a[a.length-1],c=Array.from(a).slice(0,a.length-1)):c=Array.from(a),[b,c]}let cV=new Map;class cW{constructor(a){let b=a.zone||aw.defaultZone,c=a.invalid||(Number.isNaN(a.ts)?new ax("invalid input"):null)||(b.isValid?null:cz(b));this.ts=aL(a.ts)?aw.now():a.ts;let d=null,e=null;if(!c)if(a.old&&a.old.ts===this.ts&&a.old.zone.equals(b))[d,e]=[a.old.c,a.old.o];else{let f=aM(a.o)&&!a.old?a.o:b.offset(this.ts);d=(c=Number.isNaN((d=cE(this.ts,f)).year)?new ax("invalid input"):null)?null:d,e=c?null:f}this._zone=b,this.loc=a.loc||ae.create(),this.invalid=c,this.weekData=null,this.localWeekData=null,this.c=d,this.o=e,this.isLuxonDateTime=!0}static now(){return new cW({})}static local(){let[a,b]=cU(arguments),[c,d,e,f,g,h,i]=b;return cS({year:c,month:d,day:e,hour:f,minute:g,second:h,millisecond:i},a)}static utc(){let[a,b]=cU(arguments),[c,d,e,f,g,h,i]=b;return a.zone=ag.utcInstance,cS({year:c,month:d,day:e,hour:f,minute:g,second:h,millisecond:i},a)}static fromJSDate(a,b={}){let c="[object Date]"===Object.prototype.toString.call(a)?a.valueOf():0/0;if(Number.isNaN(c))return cW.invalid("invalid input");let d=ai(b.zone,aw.defaultZone);return d.isValid?new cW({ts:c,zone:d,loc:ae.fromObject(b)}):cW.invalid(cz(d))}static fromMillis(a,b={}){if(aM(a))if(a<-864e13||a>864e13)return cW.invalid("Timestamp out of range");else return new cW({ts:a,zone:ai(b.zone,aw.defaultZone),loc:ae.fromObject(b)});throw new k(`fromMillis requires a numerical input, but received a ${typeof a} with value ${a}`)}static fromSeconds(a,b={}){if(aM(a))return new cW({ts:1e3*a,zone:ai(b.zone,aw.defaultZone),loc:ae.fromObject(b)});throw new k("fromSeconds requires a numerical input")}static fromObject(a,b={}){var c;let d,e;a=a||{};let f=ai(b.zone,aw.defaultZone);if(!f.isValid)return cW.invalid(cz(f));let g=ae.fromObject(b),h=a7(a,cR),{minDaysInFirstWeek:j,startOfWeek:k}=aI(h,g),l=aw.now(),m=aL(b.specificOffset)?f.offset(l):b.specificOffset,n=!aL(h.ordinal),o=!aL(h.year),p=!aL(h.month)||!aL(h.day),q=o||p,r=h.weekYear||h.weekNumber;if((q||n)&&r)throw new i("Can't mix weekYear/weekNumber units with year/month/day or ordinals");if(p&&n)throw new i("Can't mix ordinal dates with month/day");let s=r||h.weekday&&!q,t,u,v=cE(l,m);s?(t=cO,u=cL,v=aE(v,j,k)):n?(t=cP,u=cM,v=aG(v)):(t=cN,u=cK);let w=!1;for(let a of t)aL(h[a])?w?h[a]=u[a]:h[a]=v[a]:w=!0;let x=(s?function(a,b=4,c=1){let d=aN(a.weekYear),e=aT(a.weekNumber,1,a2(a.weekYear,b,c)),f=aT(a.weekday,1,7);return d?e?!f&&aA("weekday",a.weekday):aA("week",a.weekNumber):aA("weekYear",a.weekYear)}(h,j,k):n?(d=aN(h.year),e=aT(h.ordinal,1,a$(h.year)),d?!e&&aA("ordinal",h.ordinal):aA("year",h.year)):aJ(h))||aK(h);if(x)return cW.invalid(x);let[y,z]=(c=s?aF(h,j,k):n?aH(h):h,cD(a0(c),m,f)),A=new cW({ts:y,zone:f,o:z,loc:g});return h.weekday&&q&&a.weekday!==A.weekday?cW.invalid("mismatched weekday",`you can't specify both a weekday of ${h.weekday} and a date of ${A.toISO()}`):A.isValid?A:cW.invalid(A.invalid)}static fromISO(a,b={}){let[c,d]=bt(a,[bU,bY],[bV,bZ],[bW,b$],[bX,b_]);return cG(c,d,b,"ISO 8601",a)}static fromRFC2822(a,b={}){let[c,d]=bt(a.replace(/\([^()]*\)|[\n\t]/g," ").replace(/(\s\s+)/g," ").trim(),[bN,bO]);return cG(c,d,b,"RFC 2822",a)}static fromHTTP(a,b={}){let[c,d]=bt(a,[bP,bS],[bQ,bS],[bR,bT]);return cG(c,d,b,"HTTP",b)}static fromFormat(a,b,c={}){if(aL(a)||aL(b))throw new k("fromFormat requires an input string and a format");let{locale:d=null,numberingSystem:e=null}=c,[f,g,h,i]=function(a,b,c){let{result:d,zone:e,specificOffset:f,invalidReason:g}=cw(a,b,c);return[d,e,f,g]}(ae.fromOpts({locale:d,numberingSystem:e,defaultToEN:!0}),a,b);return i?cW.invalid(i):cG(f,g,c,`format ${b}`,a,h)}static fromString(a,b,c={}){return cW.fromFormat(a,b,c)}static fromSQL(a,b={}){let[c,d]=bt(a,[b1,bY],[b2,b3]);return cG(c,d,b,"SQL",a)}static invalid(a,b=null){if(!a)throw new k("need to specify a reason the DateTime is invalid");let c=a instanceof ax?a:new ax(a,b);if(!aw.throwOnInvalid)return new cW({invalid:c});throw new f(c)}static isDateTime(a){return a&&a.isLuxonDateTime||!1}static parseFormatForOpts(a,b={}){let c=cx(a,ae.fromObject(b));return c?c.map(a=>a?a.val:null).join(""):null}static expandFormat(a,b={}){return cu(bp.parseFormat(a),ae.fromObject(b)).map(a=>a.val).join("")}static resetCache(){d=void 0,cV.clear()}get(a){return this[a]}get isValid(){return null===this.invalid}get invalidReason(){return this.invalid?this.invalid.reason:null}get invalidExplanation(){return this.invalid?this.invalid.explanation:null}get locale(){return this.isValid?this.loc.locale:null}get numberingSystem(){return this.isValid?this.loc.numberingSystem:null}get outputCalendar(){return this.isValid?this.loc.outputCalendar:null}get zone(){return this._zone}get zoneName(){return this.isValid?this.zone.name:null}get year(){return this.isValid?this.c.year:0/0}get quarter(){return this.isValid?Math.ceil(this.c.month/3):0/0}get month(){return this.isValid?this.c.month:0/0}get day(){return this.isValid?this.c.day:0/0}get hour(){return this.isValid?this.c.hour:0/0}get minute(){return this.isValid?this.c.minute:0/0}get second(){return this.isValid?this.c.second:0/0}get millisecond(){return this.isValid?this.c.millisecond:0/0}get weekYear(){return this.isValid?cA(this).weekYear:0/0}get weekNumber(){return this.isValid?cA(this).weekNumber:0/0}get weekday(){return this.isValid?cA(this).weekday:0/0}get isWeekend(){return this.isValid&&this.loc.getWeekendDays().includes(this.weekday)}get localWeekday(){return this.isValid?cB(this).weekday:0/0}get localWeekNumber(){return this.isValid?cB(this).weekNumber:0/0}get localWeekYear(){return this.isValid?cB(this).weekYear:0/0}get ordinal(){return this.isValid?aG(this.c).ordinal:0/0}get monthShort(){return this.isValid?ch.months("short",{locObj:this.loc})[this.month-1]:null}get monthLong(){return this.isValid?ch.months("long",{locObj:this.loc})[this.month-1]:null}get weekdayShort(){return this.isValid?ch.weekdays("short",{locObj:this.loc})[this.weekday-1]:null}get weekdayLong(){return this.isValid?ch.weekdays("long",{locObj:this.loc})[this.weekday-1]:null}get offset(){return this.isValid?+this.o:0/0}get offsetNameShort(){return this.isValid?this.zone.offsetName(this.ts,{format:"short",locale:this.locale}):null}get offsetNameLong(){return this.isValid?this.zone.offsetName(this.ts,{format:"long",locale:this.locale}):null}get isOffsetFixed(){return this.isValid?this.zone.isUniversal:null}get isInDST(){return!this.isOffsetFixed&&(this.offset>this.set({month:1,day:1}).offset||this.offset>this.set({month:5}).offset)}getPossibleOffsets(){if(!this.isValid||this.isOffsetFixed)return[this];let a=a0(this.c),b=this.zone.offset(a-864e5),c=this.zone.offset(a+864e5),d=this.zone.offset(a-6e4*b),e=this.zone.offset(a-6e4*c);if(d===e)return[this];let f=a-6e4*d,g=a-6e4*e,h=cE(f,d),i=cE(g,e);return h.hour===i.hour&&h.minute===i.minute&&h.second===i.second&&h.millisecond===i.millisecond?[cC(this,{ts:f}),cC(this,{ts:g})]:[this]}get isInLeapYear(){return aZ(this.year)}get daysInMonth(){return a_(this.year,this.month)}get daysInYear(){return this.isValid?a$(this.year):0/0}get weeksInWeekYear(){return this.isValid?a2(this.weekYear):0/0}get weeksInLocalWeekYear(){return this.isValid?a2(this.localWeekYear,this.loc.getMinDaysInFirstWeek(),this.loc.getStartOfWeek()):0/0}resolvedLocaleOptions(a={}){let{locale:b,numberingSystem:c,calendar:d}=bp.create(this.loc.clone(a),a).resolvedOptions(this);return{locale:b,numberingSystem:c,outputCalendar:d}}toUTC(a=0,b={}){return this.setZone(ag.instance(a),b)}toLocal(){return this.setZone(aw.defaultZone)}setZone(a,{keepLocalTime:b=!1,keepCalendarTime:c=!1}={}){if((a=ai(a,aw.defaultZone)).equals(this.zone))return this;{if(!a.isValid)return cW.invalid(cz(a));let e=this.ts;if(b||c){var d;let b=a.offset(this.ts),c=this.toObject();[e]=(d=a,cD(a0(c),b,d))}return cC(this,{ts:e,zone:a})}}reconfigure({locale:a,numberingSystem:b,outputCalendar:c}={}){return cC(this,{loc:this.loc.clone({locale:a,numberingSystem:b,outputCalendar:c})})}setLocale(a){return this.reconfigure({locale:a})}set(a){var b,c,d;let e;if(!this.isValid)return this;let f=a7(a,cR),{minDaysInFirstWeek:g,startOfWeek:h}=aI(f,this.loc),j=!aL(f.weekYear)||!aL(f.weekNumber)||!aL(f.weekday),k=!aL(f.ordinal),l=!aL(f.year),m=!aL(f.month)||!aL(f.day),n=f.weekYear||f.weekNumber;if((l||m||k)&&n)throw new i("Can't mix weekYear/weekNumber units with year/month/day or ordinals");if(m&&k)throw new i("Can't mix ordinal dates with month/day");j?e=aF({...aE(this.c,g,h),...f},g,h):aL(f.ordinal)?(e={...this.toObject(),...f},aL(f.day)&&(e.day=Math.min(a_(e.year,e.month),e.day))):e=aH({...aG(this.c),...f});let[o,p]=(b=e,c=this.o,d=this.zone,cD(a0(b),c,d));return cC(this,{ts:o,o:p})}plus(a){return this.isValid?cC(this,cF(this,ce.fromDurationLike(a))):this}minus(a){return this.isValid?cC(this,cF(this,ce.fromDurationLike(a).negate())):this}startOf(a,{useLocaleWeeks:b=!1}={}){if(!this.isValid)return this;let c={},d=ce.normalizeUnit(a);switch(d){case"years":c.month=1;case"quarters":case"months":c.day=1;case"weeks":case"days":c.hour=0;case"hours":c.minute=0;case"minutes":c.second=0;case"seconds":c.millisecond=0}if("weeks"===d)if(b){let a=this.loc.getStartOfWeek(),{weekday:b}=this;b<a&&(c.weekNumber=this.weekNumber-1),c.weekday=a}else c.weekday=1;return"quarters"===d&&(c.month=(Math.ceil(this.month/3)-1)*3+1),this.set(c)}endOf(a,b){return this.isValid?this.plus({[a]:1}).startOf(a,b).minus(1):this}toFormat(a,b={}){return this.isValid?bp.create(this.loc.redefaultToEN(b)).formatDateTimeFromString(this,a):cy}toLocaleString(a=p,b={}){return this.isValid?bp.create(this.loc.clone(b),a).formatDateTime(this):cy}toLocaleParts(a={}){return this.isValid?bp.create(this.loc.clone(a),a).formatDateTimeParts(this):[]}toISO({format:a="extended",suppressSeconds:b=!1,suppressMilliseconds:c=!1,includeOffset:d=!0,extendedZone:e=!1,precision:f="milliseconds"}={}){if(!this.isValid)return null;f=cQ(f);let g="extended"===a,h=cI(this,g,f);return cN.indexOf(f)>=3&&(h+="T"),h+=cJ(this,g,b,c,d,e,f)}toISODate({format:a="extended",precision:b="day"}={}){return this.isValid?cI(this,"extended"===a,cQ(b)):null}toISOWeekDate(){return cH(this,"kkkk-'W'WW-c")}toISOTime({suppressMilliseconds:a=!1,suppressSeconds:b=!1,includeOffset:c=!0,includePrefix:d=!1,extendedZone:e=!1,format:f="extended",precision:g="milliseconds"}={}){return this.isValid?(g=cQ(g),(d&&cN.indexOf(g)>=3?"T":"")+cJ(this,"extended"===f,b,a,c,e,g)):null}toRFC2822(){return cH(this,"EEE, dd LLL yyyy HH:mm:ss ZZZ",!1)}toHTTP(){return cH(this.toUTC(),"EEE, dd LLL yyyy HH:mm:ss 'GMT'")}toSQLDate(){return this.isValid?cI(this,!0):null}toSQLTime({includeOffset:a=!0,includeZone:b=!1,includeOffsetSpace:c=!0}={}){let d="HH:mm:ss.SSS";return(b||a)&&(c&&(d+=" "),b?d+="z":a&&(d+="ZZ")),cH(this,d,!0)}toSQL(a={}){return this.isValid?`${this.toSQLDate()} ${this.toSQLTime(a)}`:null}toString(){return this.isValid?this.toISO():cy}[Symbol.for("nodejs.util.inspect.custom")](){return this.isValid?`DateTime { ts: ${this.toISO()}, zone: ${this.zone.name}, locale: ${this.locale} }`:`DateTime { Invalid, reason: ${this.invalidReason} }`}valueOf(){return this.toMillis()}toMillis(){return this.isValid?this.ts:0/0}toSeconds(){return this.isValid?this.ts/1e3:0/0}toUnixInteger(){return this.isValid?Math.floor(this.ts/1e3):0/0}toJSON(){return this.toISO()}toBSON(){return this.toJSDate()}toObject(a={}){if(!this.isValid)return{};let b={...this.c};return a.includeConfig&&(b.outputCalendar=this.outputCalendar,b.numberingSystem=this.loc.numberingSystem,b.locale=this.loc.locale),b}toJSDate(){return new Date(this.isValid?this.ts:0/0)}diff(a,b="milliseconds",c={}){if(!this.isValid||!a.isValid)return ce.invalid("created by diffing an invalid DateTime");let d={locale:this.locale,numberingSystem:this.numberingSystem,...c},e=(Array.isArray(b)?b:[b]).map(ce.normalizeUnit),f=a.valueOf()>this.valueOf(),g=function(a,b,c,d){let[e,f,g,h]=function(a,b,c){let d,e,f={},g=a;for(let[h,i]of[["years",(a,b)=>b.year-a.year],["quarters",(a,b)=>b.quarter-a.quarter+(b.year-a.year)*4],["months",(a,b)=>b.month-a.month+(b.year-a.year)*12],["weeks",(a,b)=>{let c=ci(a,b);return(c-c%7)/7}],["days",ci]])c.indexOf(h)>=0&&(d=h,f[h]=i(a,b),(e=g.plus(f))>b?(f[h]--,(a=g.plus(f))>b&&(e=a,f[h]--,a=g.plus(f))):a=e);return[a,f,e,d]}(a,b,c),i=b-e,j=c.filter(a=>["hours","minutes","seconds","milliseconds"].indexOf(a)>=0);0===j.length&&(g<b&&(g=e.plus({[h]:1})),g!==e&&(f[h]=(f[h]||0)+i/(g-e)));let k=ce.fromObject(f,d);return j.length>0?ce.fromMillis(i,d).shiftTo(...j).plus(k):k}(f?this:a,f?a:this,e,d);return f?g.negate():g}diffNow(a="milliseconds",b={}){return this.diff(cW.now(),a,b)}until(a){return this.isValid?cg.fromDateTimes(this,a):this}hasSame(a,b,c){if(!this.isValid)return!1;let d=a.valueOf(),e=this.setZone(a.zone,{keepLocalTime:!0});return e.startOf(b,c)<=d&&d<=e.endOf(b,c)}equals(a){return this.isValid&&a.isValid&&this.valueOf()===a.valueOf()&&this.zone.equals(a.zone)&&this.loc.equals(a.loc)}toRelative(a={}){if(!this.isValid)return null;let b=a.base||cW.fromObject({},{zone:this.zone}),c=a.padding?this<b?-a.padding:a.padding:0,d=["years","months","days","hours","minutes","seconds"],e=a.unit;return Array.isArray(a.unit)&&(d=a.unit,e=void 0),cT(b,this.plus(c),{...a,numeric:"always",units:d,unit:e})}toRelativeCalendar(a={}){return this.isValid?cT(a.base||cW.fromObject({},{zone:this.zone}),this,{...a,numeric:"auto",units:["years","months","days"],calendary:!0}):null}static min(...a){if(!a.every(cW.isDateTime))throw new k("min requires all arguments be DateTimes");return aQ(a,a=>a.valueOf(),Math.min)}static max(...a){if(!a.every(cW.isDateTime))throw new k("max requires all arguments be DateTimes");return aQ(a,a=>a.valueOf(),Math.max)}static fromFormatExplain(a,b,c={}){let{locale:d=null,numberingSystem:e=null}=c;return cw(ae.fromOpts({locale:d,numberingSystem:e,defaultToEN:!0}),a,b)}static fromStringExplain(a,b,c={}){return cW.fromFormatExplain(a,b,c)}static buildFormatParser(a,b={}){let{locale:c=null,numberingSystem:d=null}=b;return new cv(ae.fromOpts({locale:c,numberingSystem:d,defaultToEN:!0}),a)}static fromFormatParser(a,b,c={}){if(aL(a)||aL(b))throw new k("fromFormatParser requires an input string and a format parser");let{locale:d=null,numberingSystem:e=null}=c,f=ae.fromOpts({locale:d,numberingSystem:e,defaultToEN:!0});if(!f.equals(b.locale))throw new k(`fromFormatParser called with a locale of ${f}, but the format parser was created for ${b.locale}`);let{result:g,zone:h,specificOffset:i,invalidReason:j}=b.explainFromTokens(a);return j?cW.invalid(j):cG(g,h,c,`format ${b.format}`,a,i)}static get DATE_SHORT(){return p}static get DATE_MED(){return q}static get DATE_MED_WITH_WEEKDAY(){return r}static get DATE_FULL(){return s}static get DATE_HUGE(){return t}static get TIME_SIMPLE(){return u}static get TIME_WITH_SECONDS(){return v}static get TIME_WITH_SHORT_OFFSET(){return w}static get TIME_WITH_LONG_OFFSET(){return x}static get TIME_24_SIMPLE(){return y}static get TIME_24_WITH_SECONDS(){return z}static get TIME_24_WITH_SHORT_OFFSET(){return A}static get TIME_24_WITH_LONG_OFFSET(){return B}static get DATETIME_SHORT(){return C}static get DATETIME_SHORT_WITH_SECONDS(){return D}static get DATETIME_MED(){return E}static get DATETIME_MED_WITH_SECONDS(){return F}static get DATETIME_MED_WITH_WEEKDAY(){return G}static get DATETIME_FULL(){return H}static get DATETIME_FULL_WITH_SECONDS(){return I}static get DATETIME_HUGE(){return J}static get DATETIME_HUGE_WITH_SECONDS(){return K}}function cX(a){if(cW.isDateTime(a))return a;if(a&&a.valueOf&&aM(a.valueOf()))return cW.fromJSDate(a);if(a&&"object"==typeof a)return cW.fromObject(a);throw new k(`Unknown datetime argument: ${a}, of type ${typeof a}`)}c.DateTime=cW,c.Duration=ce,c.FixedOffsetZone=ag,c.IANAZone=R,c.Info=ch,c.Interval=cg,c.InvalidZone=ah,c.Settings=aw,c.SystemZone=N,c.VERSION="3.7.2",c.Zone=L},19243,a=>{var b=a.i(36340);let c=new WeakMap;a.s(["M",0,function(a){return c.get(a)??a},"e",0,function(a){let d=0,e=0,f=[],g=a=>async(...b)=>{d++,e++;try{return await a(...b)}finally{if(0==--d){let a=f;for(let b of(f=[],a))b()}}},h=(a,b)=>new Proxy(a,{get(a,c){if(Object.hasOwn(b,c))return b[c];let d=Reflect.get(a,c);return"function"==typeof d?d.bind(a):d},set:(a,c,d)=>Object.hasOwn(b,c)?(b[c]=d,!0):Reflect.set(a,c,d)}),i=a=>{let b={executeSql:g((...b)=>a.executeSql(...b))};"function"==typeof a.beginTransaction&&(b.beginTransaction=g(async()=>j(await a.beginTransaction())));let d=a.withTransaction;"function"==typeof d&&(b.withTransaction=g(b=>d.call(a,b)));let e=h(a,b);return c.set(e,a),e},j=a=>h(a,{db:i(a.db),commit:g(()=>a.commit()),rollback:g(()=>a.rollback())});return{db:i(a),idle:async function(){let a=!1;for(;;){if(d>0){a=!0,await new Promise(a=>f.push(a));continue}let c=e;if(await (0,b.setImmediate)(),0===d&&e===c)return a;a=!0}}}}])},71552,a=>{a.i(72940),a.s([],71552)},33807,a=>{var b=a.i(57328),c=a.i(59578),d=a.i(73123);let e=["noSkipLocked","noMultiMutationCte","noTablePartitioning","noDeferrableConstraints","noAdvisoryLocks","noCoveringIndexes","noAddColumnBackfill","noListenNotify","noIndexProgressView","noReindex","noMonitorVacuum","noTransactionalHeartbeat","inlineTableIndexes"],f={postgres:{kind:"standard",flags:{}},cockroachdb:{kind:"distributed",flags:{noSkipLocked:!0,noMultiMutationCte:!0,noTablePartitioning:!0,noDeferrableConstraints:!0,noAdvisoryLocks:!0,noCoveringIndexes:!0,noAddColumnBackfill:!0,noListenNotify:!0,noIndexProgressView:!0,noReindex:!0,noMonitorVacuum:!0,noTransactionalHeartbeat:!0,inlineTableIndexes:!0}},yugabytedb:{kind:"distributed",flags:{noAdvisoryLocks:!0,noTablePartitioning:!0,noIndexProgressView:!0,noReindex:!0,noMonitorVacuum:!0}},citus:{kind:"distributed",flags:{}},pglite:{kind:"embedded",flags:{}}};function g(a,c="Name"){(0,b.default)(/^[\w.\-/]+$/.test(a),`${c} can only contain alphanumeric characters, underscores, hyphens, periods, or forward slashes`)}let h=/^\d{4}-\d{2}-\d{2}/,i=/^(?:[T ]\d{2}(?::\d{2}(?::\d{2}(?:[.,]\d+)?)?)?)?$/;function j(a){return h.test(a)&&i.test(a.slice(10))?a+"Z":a}function k(a){return Object.fromEntries(Object.entries(a).filter(([,a])=>void 0!==a))}let l=["newest","oldest","all"];function m(a){"group"in a&&void 0!==a.group&&null!==a.group&&((0,b.default)("object"==typeof a.group,"group must be an object"),(0,b.default)("string"==typeof a.group.id&&a.group.id.length>0,"group.id must be a non-empty string"),(0,b.default)(void 0===a.group.tier||"string"==typeof a.group.tier&&a.group.tier.length>0,"group.tier must be a non-empty string if provided"))}function n(a,c){if("number"==typeof a)return void(0,b.default)(Number.isInteger(a)&&a>=1,`${c} must be an integer >= 1`);if((0,b.default)("object"==typeof a,`${c} must be a number or an object with { default, tiers? }`),(0,b.default)(Number.isInteger(a.default)&&a.default>=1,`${c}.default must be an integer >= 1`),"tiers"in a&&a.tiers)for(let[d,e]of((0,b.default)("object"==typeof a.tiers,`${c}.tiers must be an object`),Object.entries(a.tiers)))(0,b.default)("string"==typeof d&&d.length>0,`${c} tier keys must be non-empty strings`),(0,b.default)(Number.isInteger(e)&&e>=1,`${c}.tiers["${d}"] must be an integer >= 1`)}function o(a){void 0!==a.minPriority&&(0,b.default)(Number.isInteger(a.minPriority),"minPriority must be an integer"),void 0!==a.maxPriority&&(0,b.default)(Number.isInteger(a.maxPriority),"maxPriority must be an integer"),void 0!==a.minPriority&&void 0!==a.maxPriority&&(0,b.default)(a.minPriority<=a.maxPriority,"minPriority must be <= maxPriority")}let p=["now","setTimeout","clearTimeout","setInterval","clearInterval"];function q(a){return a.includes('"')?"cannot contain double quotes":a.includes("'")?"cannot contain single quotes":a.includes("%")?"cannot contain percent signs":a.includes("$")?"cannot contain dollar signs":a.includes(".")?"cannot contain periods":a.includes("\\")?"cannot contain backslashes":/[\x00-\x1f\x7f]/.test(a)?"cannot contain control characters":null}let r=/^(?:\{[0-9a-fA-F]{4}(?:-?[0-9a-fA-F]{4}){7}\}|[0-9a-fA-F]{4}(?:-?[0-9a-fA-F]{4}){7})$/;function s(a){(0,b.default)(!("retentionSeconds"in a)||a.retentionSeconds>=1,"configuration assert: retentionSeconds must be at least every second")}function t(a){(0,b.default)(!("expireInSeconds"in a)||a.expireInSeconds>=1,"configuration assert: expireInSeconds must be at least every second"),(0,b.default)(!a.expireInSeconds||a.expireInSeconds/86400<=14,"configuration assert: expiration cannot exceed 14 days")}function u(a){(0,b.default)(!("retryDelay"in a)||Number.isInteger(a.retryDelay)&&a.retryDelay>=0,"retryDelay must be an integer >= 0"),(0,b.default)(!("retryLimit"in a)||Number.isInteger(a.retryLimit)&&a.retryLimit>=0,"retryLimit must be an integer >= 0"),(0,b.default)(!("retryBackoff"in a)||!0===a.retryBackoff||!1===a.retryBackoff,"retryBackoff must be either true or false"),(0,b.default)(!("retryDelayMax"in a)||null===a.retryDelayMax||!0===a.retryBackoff,"retryDelayMax can only be set if retryBackoff is true"),(0,b.default)(!("retryDelayMax"in a)||null===a.retryDelayMax||Number.isInteger(a.retryDelayMax)&&a.retryDelayMax>=0,"retryDelayMax must be an integer >= 0")}function v(a){(0,b.default)(!("heartbeatSeconds"in a)||null===a.heartbeatSeconds||Number.isInteger(a.heartbeatSeconds)&&a.heartbeatSeconds>=10,"heartbeatSeconds must be an integer >= 10")}function w(a){(0,b.default)(!("deleteAfterSeconds"in a)||a.deleteAfterSeconds>=0,"configuration assert: deleteAfterSeconds must be at least 0 (0 disables deletion)")}let x=!1;a.s(["$",0,m,"B",0,function(a,c){var d,e,f,g;let h,i,j,l;return(0,b.default)(a,"queue name is required"),1===c.length?(i=c[0],h={}):c.length>1&&(h=c[0]||{},i=c[1]),(0,b.default)("function"==typeof i,"expected callback to be a function"),(0,b.default)("object"==typeof h,"expected config to be an object"),e=h=k(h),(0,b.default)(!("pollingIntervalSeconds"in e)||e.pollingIntervalSeconds>=.5,"configuration assert: pollingIntervalSeconds must be at least every 500ms"),e.pollingInterval="pollingIntervalSeconds"in e?1e3*e.pollingIntervalSeconds:2e3,(0,b.default)(!("notifyPollingIntervalSeconds"in e)||e.notifyPollingIntervalSeconds>=.5,"configuration assert: notifyPollingIntervalSeconds must be at least every 500ms"),"notifyPollingIntervalSeconds"in e?(e.notifyPollingInterval=1e3*e.notifyPollingIntervalSeconds,(0,b.default)(e.notifyPollingInterval>=e.pollingInterval,"configuration assert: notifyPollingIntervalSeconds must be at least pollingIntervalSeconds")):e.notifyPollingInterval=Math.max(3e4,e.pollingInterval),(0,b.default)(!("burstWhenReadyExceeds"in e)||Number.isInteger(e.burstWhenReadyExceeds)&&e.burstWhenReadyExceeds>=1,"configuration assert: burstWhenReadyExceeds must be an integer >= 1"),(0,b.default)(!("burstWhenBatchFull"in e)||"boolean"==typeof e.burstWhenBatchFull,"configuration assert: burstWhenBatchFull must be a boolean"),(0,b.default)(!("batchSize"in h)||Number.isInteger(h.batchSize)&&h.batchSize>=1,"batchSize must be an integer > 0"),(0,b.default)(!("includeMetadata"in h)||"boolean"==typeof h.includeMetadata,"includeMetadata must be a boolean"),(0,b.default)(!("priority"in h)||"boolean"==typeof h.priority,"priority must be a boolean"),(0,b.default)(!("localConcurrency"in h)||Number.isInteger(h.localConcurrency)&&h.localConcurrency>=1,"localConcurrency must be an integer >= 1"),(0,b.default)(!("perJobResults"in h)||"boolean"==typeof h.perJobResults,"perJobResults must be a boolean"),(0,b.default)(!("transactional"in h)||"boolean"==typeof h.transactional,"transactional must be a boolean"),o(h),j=null!=(d=h).groupConcurrency,l=null!=d.localGroupConcurrency,(0,b.default)(!(j&&l),"cannot specify both groupConcurrency and localGroupConcurrency"),j&&n(d.groupConcurrency,"groupConcurrency"),l&&(n(d.localGroupConcurrency,"localGroupConcurrency"),function(a,c){let d=c??1;if("number"==typeof a)(0,b.default)(a<=d,`localGroupConcurrency (${a}) cannot exceed localConcurrency (${d})`);else if("object"==typeof a&&((0,b.default)(a.default<=d,`localGroupConcurrency.default (${a.default}) cannot exceed localConcurrency (${d})`),a.tiers))for(let[c,e]of Object.entries(a.tiers))(0,b.default)(e<=d,`localGroupConcurrency.tiers["${c}"] (${e}) cannot exceed localConcurrency (${d})`)}(d.localGroupConcurrency,d.localConcurrency)),"heartbeatRefreshSeconds"in(f=h)&&null!=f.heartbeatRefreshSeconds&&(0,b.default)("number"==typeof f.heartbeatRefreshSeconds&&f.heartbeatRefreshSeconds>0,"heartbeatRefreshSeconds must be a number > 0"),g=h,((0,b.default)(!("transactionTimeoutSeconds"in g)||Number.isInteger(g.transactionTimeoutSeconds)&&g.transactionTimeoutSeconds>=0&&g.transactionTimeoutSeconds<=2147483,"transactionTimeoutSeconds must be an integer from 0 to 2147483"),g.transactional)?(0,b.default)(!g.perJobResults,"transactional cannot be combined with perJobResults"):(0,b.default)(!("transactionTimeoutSeconds"in g),"transactionTimeoutSeconds requires transactional"),{options:h,callback:i}},"C",0,j,"L",0,e,"M",0,function(a){var g,h,i,j,l,m,n,o;let r,s;(0,b.default)(a&&("object"==typeof a||"string"==typeof a),"configuration assert: string or config object is required to connect to postgres");let t="string"==typeof a?{connectionString:a}:k(a);return t.schedule=void 0===t.schedule||t.schedule,t.supervise=void 0===t.supervise||t.supervise,t.migrate=void 0===t.migrate||t.migrate,t.createSchema=void 0===t.createSchema||t.createSchema,t.useListenNotify=void 0!==t.useListenNotify&&t.useListenNotify,t.reindex=void 0===t.reindex||t.reindex,function(a){let c="backend"in a?a.backend:"postgres";(0,b.default)(c in f,`configuration assert: backend must be one of ${Object.keys(f).join(", ")}`),a.backend=c;let{flags:d}=f[c];for(let b of("yugabytedb"===c&&process.emitWarning("backend: 'yugabytedb' is deprecated and will be rejected in the next major. YugabyteDB is not supported: releases are not tested against it and upgrades do not work there. See https://pgboss.io/database-backends#not-supported-yugabytedb","DeprecationWarning","PGBOSS_DEP_YUGABYTEDB"),e))a[b]=d[b]??!1;a.__test__distributed&&(a.noSkipLocked=!0,a.noMultiMutationCte=!0),a.__test__noAdvisoryLocks&&(a.noAdvisoryLocks=!0),a.__test__noIndexProgressView&&(a.noIndexProgressView=!0),a.__test__noTransactionalHeartbeat&&(a.noTransactionalHeartbeat=!0),a.__test__noReindex&&(a.noReindex=!0)}(t),function(a){if(a.clock){let c=a.clock;for(let a of p)(0,b.default)("function"==typeof c[a],`configuration assert: clock must implement ${a}()`)}a.clock=a.clock||c.h}(t),(g=t).schema&&function(a){(0,b.default)("string"==typeof a,"Name must be a string");let c=a.startsWith('"')&&a.endsWith('"')&&a.length>1,d=c?a.slice(1,-1):a;if((0,b.default)(d.length>0,"Name cannot be empty"),(0,b.default)(50>=Buffer.byteLength(d,"utf8"),"Name cannot exceed 50 bytes"),c){let a=q(d);(0,b.default)(null===a,`Quoted name ${a}`);return}let e=q(a),f=null===e?` Pass it quoted to use it verbatim: schema: '"${a}"'`:` Quoting will not help: a quoted name ${e}.`;(0,b.default)(!/\W/.test(a),`Schema name ${JSON.stringify(a)} can only contain alphanumeric characters or underscores when unquoted.${f}`),(0,b.default)(!/^\d/.test(a),`Schema name ${JSON.stringify(a)} cannot start with a number when unquoted.${f}`)}(g.schema),g.schema=g.schema||d.gZ,h=t,(0,b.default)(!("superviseIntervalSeconds"in h)||h.superviseIntervalSeconds>=1,"configuration assert: superviseIntervalSeconds must be at least every second"),h.superviseIntervalSeconds=h.superviseIntervalSeconds||60,(0,b.default)(h.superviseIntervalSeconds/60/60<=24,"configuration assert: superviseIntervalSeconds cannot exceed 24 hours"),(0,b.default)(!("maintenanceIntervalSeconds"in h)||h.maintenanceIntervalSeconds>=1,"configuration assert: maintenanceIntervalSeconds must be at least every second"),h.maintenanceIntervalSeconds=h.maintenanceIntervalSeconds||86400,(0,b.default)(h.maintenanceIntervalSeconds/60/60<=24,"configuration assert: maintenanceIntervalSeconds cannot exceed 24 hours"),(0,b.default)(!("monitorIntervalSeconds"in h)||h.monitorIntervalSeconds>=1,"configuration assert: monitorIntervalSeconds must be at least every second"),h.monitorIntervalSeconds=h.monitorIntervalSeconds||60,(0,b.default)(h.monitorIntervalSeconds/60/60<=24,"configuration assert: monitorIntervalSeconds cannot exceed 24 hours"),(0,b.default)(!("queueCacheIntervalSeconds"in h)||h.queueCacheIntervalSeconds>=1,"configuration assert: queueCacheIntervalSeconds must be at least every second"),h.queueCacheIntervalSeconds=h.queueCacheIntervalSeconds||60,(0,b.default)(h.queueCacheIntervalSeconds/60/60<=24,"configuration assert: queueCacheIntervalSeconds cannot exceed 24 hours"),"queueStatRetentionDays"in h&&((0,b.default)(Number.isInteger(h.queueStatRetentionDays)&&h.queueStatRetentionDays>=1,"configuration assert: queueStatRetentionDays must be an integer >= 1"),(0,b.default)(h.queueStatRetentionDays<=365,"configuration assert: queueStatRetentionDays cannot exceed 365 days")),h.queueStatRetentionDays=h.queueStatRetentionDays||7,function(a){if((0,b.default)(!("reindex"in a)||"boolean"==typeof a.reindex||"object"==typeof a.reindex&&null!==a.reindex,"configuration assert: reindex must be a boolean or an options object"),"object"==typeof a.reindex&&null!==a.reindex){let{minPages:c,maxEntriesPerPage:d,minSizeRatio:e,maxIndexBytes:f,force:g}=a.reindex;(0,b.default)(void 0===c||Number.isInteger(c)&&c>=0,"configuration assert: reindex.minPages must be an integer >= 0"),(0,b.default)(void 0===d||"number"==typeof d&&d>0,"configuration assert: reindex.maxEntriesPerPage must be a number > 0"),(0,b.default)(void 0===e||"number"==typeof e&&e>=0,"configuration assert: reindex.minSizeRatio must be a number >= 0"),(0,b.default)(void 0===f||Number.isInteger(f)&&f>0,"configuration assert: reindex.maxIndexBytes must be an integer > 0"),(0,b.default)(void 0===g||!1===g,"configuration assert: reindex.force cannot be set in constructor options. Pass it to supervise()")}(0,b.default)(!("reindexIntervalSeconds"in a)||a.reindexIntervalSeconds>=1,"configuration assert: reindexIntervalSeconds must be at least every second"),a.reindexIntervalSeconds=a.reindexIntervalSeconds||86400,(0,b.default)(a.reindexIntervalSeconds/60/60<=24,"configuration assert: reindexIntervalSeconds cannot exceed 24 hours")}(h),i=h,(0,b.default)(!("monitorVacuum"in i)||"boolean"==typeof i.monitorVacuum,"configuration assert: monitorVacuum must be a boolean"),j=t,(0,b.default)(!("clockMonitorIntervalSeconds"in j)||j.clockMonitorIntervalSeconds>=1&&j.clockMonitorIntervalSeconds<=600,"configuration assert: clockMonitorIntervalSeconds must be between 1 second and 10 minutes"),j.clockMonitorIntervalSeconds=j.clockMonitorIntervalSeconds||600,(0,b.default)(!("cronMonitorIntervalSeconds"in j)||j.cronMonitorIntervalSeconds>=1&&j.cronMonitorIntervalSeconds<=45,"configuration assert: cronMonitorIntervalSeconds must be between 1 and 45 seconds"),j.cronMonitorIntervalSeconds=j.cronMonitorIntervalSeconds||30,(0,b.default)(!("cronWorkerIntervalSeconds"in j)||j.cronWorkerIntervalSeconds>=1&&j.cronWorkerIntervalSeconds<=45,"configuration assert: cronWorkerIntervalSeconds must be between 1 and 45 seconds"),"cronWorkerIntervalSeconds"in j&&void 0!==j.cronWorkerIntervalSeconds&&!x&&(x=!0,process.emitWarning("cronWorkerIntervalSeconds is deprecated and does nothing. Schedules no longer go through a send-it worker. The option will be rejected in the next major. See https://pgboss.io/api/scheduling","DeprecationWarning","PGBOSS_DEP_CRON_WORKER_INTERVAL")),r=(l=t).__test__bypass_bam_interval_check?1:10,(0,b.default)(!("bamIntervalSeconds"in l)||l.bamIntervalSeconds>=r,`configuration assert: bamIntervalSeconds must be at least ${r} seconds`),l.bamIntervalSeconds=l.bamIntervalSeconds||60,s=(m=t).__test__bypass_flow_interval_check?.5:1,(0,b.default)(!("flowIntervalSeconds"in m)||m.flowIntervalSeconds>=s,`configuration assert: flowIntervalSeconds must be at least ${s} seconds`),m.flowIntervalSeconds=m.flowIntervalSeconds||5,(n=t).registerInstance=!("registerInstance"in n)||!1!==n.registerInstance,(0,b.default)(!("instanceName"in n)||void 0===n.instanceName||"string"==typeof n.instanceName&&n.instanceName.length>0,"configuration assert: instanceName must be a non-empty string"),(0,b.default)(!("instanceHeartbeatSeconds"in n)||void 0===n.instanceHeartbeatSeconds||Number.isInteger(n.instanceHeartbeatSeconds)&&n.instanceHeartbeatSeconds>=1&&n.instanceHeartbeatSeconds<=3600,"configuration assert: instanceHeartbeatSeconds must be an integer from 1 to 3600"),n.instanceHeartbeatSeconds=n.instanceHeartbeatSeconds||30,o=t,(0,b.default)(!("warningQueueSize"in o)||o.warningQueueSize>=1,"configuration assert: warningQueueSize must be at least 1"),(0,b.default)(!("warningSlowQuerySeconds"in o)||o.warningSlowQuerySeconds>=1,"configuration assert: warningSlowQuerySeconds must be at least 1"),(0,b.default)(!("warningRetentionDays"in o)||Number.isInteger(o.warningRetentionDays)&&o.warningRetentionDays>=1,"configuration assert: warningRetentionDays must be an integer >= 1"),(0,b.default)(!("warningRetentionDays"in o)||o.warningRetentionDays<=365,"configuration assert: warningRetentionDays cannot exceed 365 days"),o.warningRetentionDays=o.warningRetentionDays||365,function(a){let c=a.openTelemetry;if(null!=c){for(let a of((0,b.default)("object"==typeof c,"configuration assert: openTelemetry must be an object"),["enabled","propagateContext"]))(0,b.default)(void 0===c[a]||"boolean"==typeof c[a],`configuration assert: openTelemetry.${a} must be a boolean`);(0,b.default)(void 0===c.tracerProvider||"function"==typeof c.tracerProvider?.getTracer,"configuration assert: openTelemetry.tracerProvider must implement getTracer()"),(0,b.default)(void 0===c.meterProvider||"function"==typeof c.meterProvider?.getMeter,"configuration assert: openTelemetry.meterProvider must implement getMeter()"),(0,b.default)(void 0===c.propagator||"function"==typeof c.propagator?.inject&&"function"==typeof c.propagator?.extract,"configuration assert: openTelemetry.propagator must implement inject() and extract()")}}(t),t},"Q",0,function(a={}){(0,b.default)(!("deadLetter"in a)||null===a.deadLetter||"string"==typeof a.deadLetter,"deadLetter must be a string"),(0,b.default)(!("notify"in a)||"boolean"==typeof a.notify,"notify must be a boolean"),a.deadLetter&&g(a.deadLetter,"deadLetter"),u(a),t(a),s(a),w(a),v(a)},"R",0,function(a,{upsert:c=!1}={}){let d,e,f,g=c?"upsert()":"update()";if("string"==typeof a[0])d=a[0],e=a[1],f=a[2];else if("object"==typeof a[0]){(0,b.default)(1===a.length,`${g} object API only accepts 1 argument`);let c=a[0];(0,b.default)(c,"boss requires all jobs to have a name"),d=c.name,e=c.data,f=c.options}(0,b.default)(d,"boss requires all jobs to have a queue name"),(0,b.default)("function"!=typeof e,`${g} cannot accept a function as the payload.  Did you intend to use work()?`);let h=k(f||{});(0,b.default)("object"==typeof h,"options should be an object");let{id:i,singletonKey:n,match:o}=h;if((0,b.default)(!!i!=!!n,`${g} requires exactly one of id or singletonKey`),(0,b.default)(!(i&&void 0!==o),"match is only valid when targeting jobs by singletonKey"),(0,b.default)(void 0===o||l.includes(o),`match must be one of: ${l.join(", ")}`),(0,b.default)(!("priority"in h)||Number.isInteger(h.priority),"priority must be an integer"),"startAfter"in h){let a=h.startAfter;h.startAfter=a instanceof Date&&"function"==typeof a.toISOString?a.toISOString():"number"==typeof a&&Number.isFinite(a)?""+a:"string"==typeof a?j(a):void 0}return u(h),t(h),s(h),w(h),m(h),v(h),{name:d,data:e,options:h}},"W",0,k,"_",0,function(a){(0,b.default)(Array.isArray(a),"flow requires an array of jobs"),(0,b.default)(a.length>=2,"flow requires at least 2 jobs");let c=new Set;for(let d of a)(0,b.default)("string"==typeof d.ref&&d.ref.length>0,"each flow job must have a non-empty ref"),(0,b.default)(!c.has(d.ref),`duplicate ref: "${d.ref}"`),c.add(d.ref),(0,b.default)("string"==typeof d.name&&d.name.length>0,"each flow job must have a non-empty name"),g(d.name);let d=a.some(a=>a.dependsOn&&a.dependsOn.length>0);for(let e of((0,b.default)(d,"flow requires at least one job with dependsOn"),a))if(e.dependsOn)for(let a of((0,b.default)(Array.isArray(e.dependsOn),`dependsOn for ref "${e.ref}" must be an array`),e.dependsOn))(0,b.default)("string"==typeof a&&a.length>0,"dependsOn entries must be non-empty strings"),(0,b.default)(a!==e.ref,`job "${e.ref}" cannot depend on itself`),(0,b.default)(c.has(a),`dependsOn ref "${a}" not found in flow`);let e=new Map,f=new Map;for(let b of a)e.set(b.ref,0),f.set(b.ref,[]);for(let b of a)if(b.dependsOn)for(let a of b.dependsOn)f.get(a).push(b.ref),e.set(b.ref,e.get(b.ref)+1);let h=[];for(let[a,b]of e)0===b&&h.push(a);let i=0;for(;h.length>0;){let a=h.shift();for(let b of(i++,f.get(a))){let a=e.get(b)-1;e.set(b,a),0===a&&h.push(b)}}if(i!==a.length){let a=function(a){let b=new Set,c=new Set,d=[],e=null;for(let f of a.keys())if(e=function e(f){if(b.has(f)){let a=d.indexOf(f);return[...d.slice(a),f]}if(c.has(f))return null;for(let c of(b.add(f),d.push(f),a.get(f)||[])){let a=e(c);if(a)return a}return d.pop(),b.delete(f),c.add(f),null}(f))break;return e}(f);(0,b.default)(!1,`flow contains a dependency cycle: ${a.join(" -> ")}`)}},"i",0,function(a){a&&((0,b.default)("string"==typeof a,"Key must be a string"),g(a,"Key"))},"j",0,function(a){(0,b.default)(a,"Name is required"),(0,b.default)("string"==typeof a,"Name must be a string"),g(a)},"l",0,function(a,c){(0,b.default)(a,"missing queue name");let d=k(c);return(0,b.default)(!("batchSize"in d)||Number.isInteger(d.batchSize)&&d.batchSize>=1,"batchSize must be an integer > 0"),(0,b.default)(!("includeMetadata"in d)||"boolean"==typeof d.includeMetadata,"includeMetadata must be a boolean"),(0,b.default)(!("priority"in d)||"boolean"==typeof d.priority,"priority must be a boolean"),(0,b.default)(!("ignoreStartAfter"in d)||"boolean"==typeof d.ignoreStartAfter,"ignoreStartAfter must be a boolean"),o(d),d},"o",0,function(a){let c,d,e;if("string"==typeof a[0])c=a[0],d=a[1],(0,b.default)("function"!=typeof d,"send() cannot accept a function as the payload.  Did you intend to use work()?"),e=a[2];else if("object"==typeof a[0]){(0,b.default)(1===a.length,"send object API only accepts 1 argument");let f=a[0];(0,b.default)(f,"boss requires all jobs to have a name"),c=f.name,d=f.data,e=f.options}return e=e||{},(0,b.default)(c,"boss requires all jobs to have a queue name"),(0,b.default)("object"==typeof e,"options should be an object"),e=k(e),(0,b.default)(!("priority"in e)||Number.isInteger(e.priority),"priority must be an integer"),e.priority=e.priority||0,e.startAfter=e.startAfter instanceof Date&&"function"==typeof e.startAfter.toISOString?e.startAfter.toISOString():+e.startAfter>0?""+e.startAfter:"string"==typeof e.startAfter?j(e.startAfter):void 0,u(e),t(e),s(e),w(e),m(e),v(e),{name:c,data:d,options:e}},"q",0,function(a,c,d=!1){(0,b.default)(void 0===c||"string"==typeof c&&c.length>0,`${a}: after must be a non-empty string`),(0,b.default)(!d||void 0===c||r.test(c),`${a}: after must be a uuid`)},"u",0,function(a,c,d,e){var f;(0,b.default)(void 0===c||"object"==typeof c&&null!==c&&d.every(a=>"string"==typeof c[a]),`${a}: after must be an object with string ${d.join(" and ")}`),(0,b.default)(!e||void 0===c||(f=c[e],r.test(f)),`${a}: after.${e} must be a uuid`)},"x",0,function(a,c=1e3){return(0,b.default)(Number.isInteger(c)&&c>=1&&c<=1e5,`${a}: limit must be an integer between 1 and 100000`),c}])},96076,a=>{return a.a(async(b,c)=>{try{var d=a.i(57328),e=a.i(66680),f=a.i(87769),g=a.i(30531),h=a.i(84912),i=a.i(28433),j=a.i(73123),k=a.i(72940),l=b([h]);[h]=l.then?(await l)():l;let m={error:"error",bam:"bam"};class n extends f.default{#a;#b;#c;#d;#e;#f;#g;events=m;constructor(a,b){super(),this.#e=a,this.#f=b,this.#a=!0,this.#b=!1}get working(){return this.#b}async start(){this.#a&&(this.#a=!1,this.#c=new g.f(this.#f.clock,this.#f.bamIntervalSeconds,()=>this.#h()),setImmediate(()=>this.#h()),this.#c.start())}async stop(a){if(this.#a)return;this.#a=!0,this.#c.stop(),this.#c=void 0;let b=!1;a?.then(()=>{b=!0});let c=0;for(;this.#b;){let a=this.#d;b&&a&&(a.stopped=!0,!a.ended&&"wait"!==a.ending&&Date.now()-c>=1e3&&(c=Date.now(),await this.#i(a))),await (0,k.W)(10)}}async #i(a){if("abandon"===a.ending||"drop"===a.ending){a.abort.abort(),a.ended=!0;return}a.abort.abort();try{let{rows:b}=await this.#e.executeSql(j.$u(a.id));b.some(a=>a.cancelled)&&(a.ended=!0)}catch(b){a.ending="wait",this.emit(m.error,b)}}async #j(a,b){a.stopped&&this.#k(a);let c="cockroachdb"===this.#f.backend;this.#e instanceof h.U?c?a.ending="drop":a.ending=!this.#f.noIndexProgressView&&j.qz(b)?"abandon":"cancel":a.ending=c?"wait":"cancel";let d=c?b:`${j.Zg(a.id)}
${b}`;try{let b=this.#e instanceof h.U?await this.#e.executeSql(d,void 0,"cancel"===a.ending?{retire:a.abort.signal}:{signal:a.abort.signal}):await this.#e.executeSql(d);return a.ending="wait",b}catch(b){throw a.abort.signal.aborted&&b===a.abort.signal.reason&&this.#k(a),b}}#k(a){throw a.ending="wait",a.ended=!0,Error("stop() ended the command before it ran")}async #h(){if(!this.#a&&!this.#b&&this.#f.migrate){this.#b=!0;try{if(this.#f.__test__throw_bam)throw Error(this.#f.__test__throw_bam);this.#f.__test__delay_bam_ms&&await (0,k.W)(this.#f.__test__delay_bam_ms);let a=j.Zy(this.#f.schema,this.#f.bamIntervalSeconds),{rows:b}=await this.#e.executeSql(a);this.#c?.anchor(),1===b.length&&await this.#l()}catch(a){this.emit(m.error,a)}finally{this.#b=!1}}}async #l(){let a=!1;for(;!this.#a&&await this.#m(a);)a=!0}async #m(a){let b=await this.#n(a);if(!b)return!1;if(this.#f.__test__delay_bam_claim_ms&&await (0,k.W)(this.#f.__test__delay_bam_claim_ms),this.#a){try{await this.#o(b)}catch(a){this.emit(m.error,a)}return!1}if(!this.#p(b))return await this.#q(b),!0;let c={id:b.id,stopped:!1,ended:!1,ending:"wait",abort:new AbortController};this.#d=c,this.emit(m.bam,{id:b.id,name:b.name,status:"in_progress",queue:b.queue,table:b.table});let d=!1;try{let a=!1,e=j.Qw(this.#f.schema,b.command);if(b.reattempt&&e){let{rows:d}=await this.#e.executeSql(e);d[0]?.invalid?this.#f.noIndexProgressView||await this.#j(c,j.iQ(this.#f.schema,b.command)):d[0]&&(a=!0)}if(!a&&(await this.#j(c,b.command),e)){let{rows:a}=await this.#e.executeSql(e);if(!a[0]||a[0].invalid&&!this.#f.noIndexProgressView){d=!a[0]&&"cockroachdb"===this.#f.backend;let c=j.BM(b.command);throw Error(a[0]?`index ${c} is invalid after the build`:`index ${c} does not exist after the build. An earlier build of it may still be running.`)}}await this.#r(b.id),this.emit(m.bam,{id:b.id,name:b.name,status:"completed",queue:b.queue,table:b.table})}catch(a){if(c.ended&&"abandon"===c.ending)return!0;try{await this.#s(b.id,a)}catch(a){this.emit(m.error,a)}c.ended||d||this.emit(m.error,a),this.emit(m.bam,{id:b.id,name:b.name,status:"failed",queue:b.queue,table:b.table,error:String(a)})}finally{this.#d=void 0}return!0}#p(a){return!!this.#f.__test__run_any_bam_command||i.e(this.#t(),a)}#t(){return this.#g??=this.#f.migrations??i.v(this.#f),this.#g}async #q(a){let b=(0,e.createHash)("sha256").update(a.command).digest("hex"),c=Buffer.byteLength(a.command),d=Object.assign(Error(`bam command ${a.id} (${a.name}, version ${a.version}, table ${a.table}) does not match a pg-boss migration and was not run (command sha256 ${b}, ${c} bytes)`),{command:a.command.slice(0,2e3),commandSha256:b,commandTruncated:a.command.length>2e3});try{await this.#e.executeSql(j.DH(this.#f.schema,a.id,d.message))}catch(a){this.emit(m.error,a)}this.emit(m.error,d),this.emit(m.bam,{id:a.id,name:a.name,status:"rejected",queue:a.queue,table:a.table,error:d.message,commandSha256:b})}async #n(a){let b=j.IU(this.#f.schema,{useLiveness:!this.#f.noIndexProgressView,pendingOnly:a,noAdvisoryLocks:this.#f.noAdvisoryLocks,versions:i.b(this.#t())}),{rows:c}=(0,k.H)(await this.#e.executeSql(b));return(0,d.default)(this.#f.noAdvisoryLocks||c.some(a=>a&&"pg_advisory_xact_lock"in a),"bam claim returned no lock row: a custom db must return the rows of every statement in a multi-statement query"),c.find(a=>a?.claimedStartedOn!==void 0)??null}async #o(a){let b=j.$G(this.#f.schema,a.id,a.priorStatus,a.priorStartedOn??null,a.claimedStartedOn);await this.#e.executeSql(b)}async #r(a){let b=j.K_(this.#f.schema,a);await this.#e.executeSql(b)}async #s(a,b){let c=j.lU(this.#f.schema,a,String(b));await this.#e.executeSql(c)}}a.s(["f",0,n]),c()}catch(a){c(a)}},!1)},35784,a=>{var b=a.i(57328),c=a.i(87769),d=a.i(30531),e=a.i(73123),f=a.i(72940),g=a.i(2350);let h={error:"error",warning:"warning"},i=30,j="Warning: slow query. Your queues and/or database server should be reviewed",k=1e4,l="Warning: large queue backlog",m="Warning: paused queue holds jobs",n="Warning: the database transaction horizon is pinned, so completed jobs cannot be cleaned up",o="Warning: autovacuum is disabled, so nothing is reclaiming completed jobs",p="Warning: queue monitoring spent long enough scanning the job table to risk holding back autovacuum, so the next stats refresh is deferred",q="xmin_horizon",r={backends:"a backend holding an open transaction",slots:"a replication slot",slotsCatalog:"a replication slot (catalog xmin)",standbys:"a standby with hot_standby_feedback enabled",prepared:"a prepared transaction"};function s(a){return"pgboss"===a||!!a?.startsWith("pgboss:")}function t(a,b){return!!a&&(a===b||s(a)&&s(b))}function u(a,b){let c="backends"===a?b.backendHolder:null;if(!c)return r[a];let d=c.applicationName||null,e=[d&&`application_name '${d}'`,c.userName&&`role ${c.userName}`,`pid ${c.pid}`].filter(Boolean).join(", "),f=null===c.xactSeconds||void 0===c.xactSeconds?"for an unreadable length of time":`for ${c.xactSeconds}s`,g=d?d===b.selfApplicationName?"this application's own connection":t(d,b.selfApplicationName)?"another pg-boss instance's connection":"another application":"a backend with no application_name";return`${g} (${e}) has held a transaction open ${f}`}class v extends c.default{#a;#b;#c;#d;#e;#f;#g;#h;#i;#j=null;#k=new Set;#l=new Map;#m=0;#n=!1;#o=!1;#p=new Map;#q=null;#r=0;events=h;constructor(a,b,c){super(),this.#e=a,this.#f=c,this.#g=b,this.#a=!0,this.#b=!1,this.#h=c.warningSlowQuerySeconds||i,this.#i=c.warningQueueSize||k}get maintaining(){return!!this.#c}async start(){this.#a&&(this.#b=!1,this.#f.supervise&&(this.#d=new d.f(this.#f.clock,this.#f.superviseIntervalSeconds,()=>this.#s()),this.#d.start()),this.#a=!1)}async stop(){if(!this.#a)for(this.#b=!0,this.#d&&this.#d.stop(),this.#a=!0;this.#c;)await (0,f.W)(10)}get #t(){return{emitter:this,db:this.#e,schema:this.#f.schema,persistWarnings:this.#f.persistWarnings,warningEvent:h.warning,errorEvent:h.error}}async #u(a){"string"==typeof a&&(a={text:a,values:[]});let b=Date.now(),c=(0,f.H)(await this.#e.executeSql(a.text,a.values)),d=(Date.now()-b)/1e3;return(d>this.#h||this.#f.__test__warn_slow_query)&&await (0,g.I)(this.#t,"slow_query",j,{elapsed:d,sql:a.text,values:a.values}),c}async #s(){if(!this.#a&&!this.#c){this.#c=!0;try{if(this.#f.__test__throw_maint)throw Error(this.#f.__test__throw_maint);this.#f.__test__delay_maint_ms&&await (0,f.W)(this.#f.__test__delay_maint_ms);let a=await this.#g.getQueues();this.#a||await this.#v(a,void 0,()=>this.#d?.anchor())}catch(a){this.emit(h.error,a)}finally{this.#c=!1}}}async #w(){if(!this.#f.persistWarnings||!this.#f.warningRetentionDays)return;let a=e.kn(this.#f.schema,this.#f.warningRetentionDays);await this.#u(a)}async #x(){try{await this.#u(e.YB(this.#f.schema,e.mf)),await this.#u(e.na(this.#f.schema,e.vp))}catch(a){this.emit(h.error,a)}}async #y(){let a=e.s(this.#f.schema);await this.#u(a)}async #z(){if(!this.#f.persistQueueStats||!this.#f.queueStatRetentionDays)return;let{schema:a,queueStatRetentionDays:b}=this.#f;if(this.#f.noTablePartitioning){let c=this.#f.__test__walk_batch_size;await this.#A(d=>e.xL(a,b,{after:d,batchSize:c}))}else await this.#u(e.MG(a,b))}async supervise(a,b){for(;this.#c;)await (0,f.W)(10);if(!this.#b){this.#c=!0;try{await this.#v(a,b)}finally{this.#c=!1}}}async #v(a,b,c){let d;d=Array.isArray(a)?a:await this.#g.getQueues(a),!this.#f.persistQueueStats||this.#f.noTablePartitioning||this.#b||await this.#y();let e=d.reduce((a,b)=>{let{table:c}=b;return a[c]=a[c]||{table:c,queues:[]},a[c].queues.push(b),a},{});for(let a of Object.values(e)){if(this.#b)return;let{table:b,queues:c}=a,d=c.map(a=>a.name);for(;d.length;){if(this.#b)return;let a=d.splice(0,100);await this.#B(b,a),await this.#C(b,a)}}c?.(),this.#b||(await this.#D(),await this.#E(),await this.#w(),await this.#z(),await this.#x(),await this.#F(Object.keys(e),b))}async #B(a,b){if(this.#b)return;let c=e.DV(this.#f.schema,b,this.#f.monitorIntervalSeconds,e.v5(this.#f.backend,this.#f.noSkipLocked)),{rows:d}=await this.#u(c);if(!this.#b&&d.length){let b=d.map(a=>a.name),c=!1!==d[0].refreshStats,f=new Map;if(c){let c=Math.max(this.#f.monitorIntervalSeconds,this.#f.superviseIntervalSeconds),d=e.fa(this.#f.schema,a,b,this.#f.noAdvisoryLocks,this.#f.persistQueueStats,{resetMax:e.jE(c)}),h=Date.now(),{rows:i}=await this.#u(d);for(let a of i)f.set(a.name,Number(a.queuedCount));let j=i.reduce((a,b)=>Math.max(a,Number(b.pinSeconds)||0),0);if(i.length&&(this.#r+=j||(Date.now()-h)/1e3),this.#f.persistQueueStats&&i.length){let b=i.map(a=>a.name),c=e.pZ(this.#f.schema,b,this.#f.noAdvisoryLocks);await this.#u(c);let d=i.filter(a=>a.trueUp).map(a=>a.name);if(d.length&&!this.#b){let b=Date.now(),c=e.h6(this.#f.schema,a,d,this.#f.noAdvisoryLocks),{rows:[f]}=await this.#u(c);f&&(this.#r+=Number(f.pinSeconds)||(Date.now()-b)/1e3)}}if(this.#b)return;for(let{row:a,threshold:b}of i.map(a=>({row:a,threshold:Number(a.warningQueueSize)||this.#i})).filter(({row:a,threshold:b})=>Number(a.queuedCount)>b))await (0,g.I)(this.#t,"queue_backlog",`${l}: queue "${a.name}" has ${Number(a.queuedCount)} jobs in the created or retry state, over its warning threshold of ${b}. Your queue should be reviewed`,a)}if(this.#b||(await this.#G(d,f),this.#b))return;let h=this.#f.__test__expiry_batch_size??e.Cz;if(await this.#H(h,()=>this.#f.noMultiMutationCte?this.#g.failJobsByTimeoutDistributed(a,b,h):this.#I(e.sa(this.#f.schema,a,b,this.#f.noAdvisoryLocks,h))),this.#b)return;await this.#H(h,()=>this.#f.noMultiMutationCte?this.#g.failJobsByHeartbeatDistributed(a,b,h):this.#I(e.n7(this.#f.schema,a,b,this.#f.noAdvisoryLocks,h)))}}async #G(a,b){let c=this.#f.clock.now();for(let d of a){if(this.#b)return;if(null===d.pausedOn){this.#l.delete(d.name);continue}let a=new Date(d.pausedOn),e=b.get(d.name)??Number(d.queuedCount),f=this.#l.get(d.name);e&&(f&&f.pausedOn===a.getTime()&&c-f.at<36e5||(this.#l.set(d.name,{pausedOn:a.getTime(),at:c}),await (0,g.I)(this.#t,"queue_paused",`${m}: queue "${d.name}" has been paused since ${a.toISOString()} and has ${e} jobs in the created or retry state. Fetches return none of them until resumeQueue() is called`,{name:d.name,pausedOn:a,queuedCount:e})))}}async #H(a,b){for(;!this.#b;)if(await b()<a)return}async #I(a){let{rows:b}=await this.#u(a);return Number(b.find(a=>void 0!==a.expiryPicked)?.expiryPicked??0)}async #C(a,b){if(this.#b)return;let c=e.v5(this.#f.backend,this.#f.noSkipLocked),d=e.lu(this.#f.schema,b,this.#f.maintenanceIntervalSeconds,c),{rows:f}=await this.#u(d),g=f.map(a=>a.name),i=f[0]?.claimedOn,j=0;try{for(;j<g.length&&await this.#J(a,g[j]);)j++}finally{if(j<g.length)try{await this.#u(e.kq(this.#f.schema,g.slice(j),i,c))}catch(a){this.emit(h.error,a)}}}async #J(a,b){if(this.#b)return!1;let{schema:c,noAdvisoryLocks:d,backend:f}=this.#f,g=this.#f.__test__walk_batch_size,{rows:[{time:i}]}=await this.#u(e.H3(c)),j=Number(i)-1e3*e.rG,k={retained:0,deleted:0,deletedRetained:0},l=!1;try{l=await this.#A(h=>e.x6(c,a,b,{after:h,batchSize:g,backend:f,noAdvisoryLocks:d,retainedBefore:j}),k)}finally{if(!l&&k.deleted)try{await this.#u({text:e.uO(c),values:[b,k.deletedRetained,k.deleted]})}catch(a){this.emit(h.error,a)}}l&&await this.#u({text:e.XN(c,a),values:[b,k.retained,j]});let m=await this.#A(h=>e.Kq(c,a,b,"child",{after:h,batchSize:g,backend:f,noAdvisoryLocks:d})),n=await this.#A(h=>e.Kq(c,a,b,"parent",{after:h,batchSize:g,backend:f,noAdvisoryLocks:d}));return l&&m&&n}async #A(a,c){let d;for(;!this.#b;){let{rows:e}=await this.#u(a(d)),f=e.find(a=>void 0!==a.walkCursor);if((0,b.default)(f,"maintenance batch returned no result row: a custom db must return the rows of every statement in a multi-statement query"),c&&(c.retained+=Number(f.retained??0),c.deleted+=Number(f.deleted??0),c.deletedRetained+=Number(f.deletedRetained??0)),!f.walkCursor)return!0;d=f.walkCursor}return!1}async #D(){let a=this.#f.__test__monitor_stats_seconds??this.#r;if(this.#r=0,!a||!1===this.#f.monitorVacuum||this.#f.noMonitorVacuum)return;let{rows:b}=await this.#u(e.kW(this.#f.schema,a)),c=b.at(0);c&&await (0,g.I)(this.#t,"monitor_backoff",`${p}: ${a.toFixed(1)}s of aggregate against an autovacuum_naptime of ${Number(c.naptimeSeconds)}s. Shrink the job table (retention, deleteAfterSeconds) or partition its busiest queues.`,{elapsedSeconds:a,naptimeSeconds:Number(c.naptimeSeconds),backoffSeconds:Number(c.backoffSeconds),backoffUntil:c.backoffUntil})}async #E(){if(this.#b||!1===this.#f.monitorVacuum||this.#f.noMonitorVacuum)return;let{rows:a}=await this.#u(e.P4(this.#f.schema));if(this.#b)return;let b=[],c=[],d=!1,f=!1,g=new Set(a.map(a=>a.name));for(let a of this.#p.keys())g.has(a)||this.#p.delete(a);for(let e of a){let a=e.name,g=Number(e.liveTuples),h=Number(e.deadTuples),i=Number(e.threshold)+Number(e.scaleFactor)*g,j=!1===e.autovacuumEnabled,k=null==e.lastVacuum?0:Number(e.lastVacuum);if(h<=i){this.#p.delete(a);continue}j?f=!0:d=!0;let l=this.#p.get(a);if(this.#p.set(a,{deadTuples:h,lastVacuum:k}),!l)continue;let m={name:a,liveTuples:g,deadTuples:h,budget:i,vacuumAgeSeconds:null===e.vacuumAgeSeconds?null:Number(e.vacuumAgeSeconds),lastVacuum:k};j?k===l.lastVacuum&&h>l.deadTuples&&c.push(m):k>l.lastVacuum&&h>=l.deadTuples&&b.push(m)}d||(this.#n=!1),f||(this.#o=!1),await this.#K(c),await this.#L(b)}async #K(a){if(!a.length||this.#o||this.#b)return;this.#o=!0;let b=a.reduce((a,b)=>b.deadTuples>a.deadTuples?b:a),c=null===b.vacuumAgeSeconds?"has never been vacuumed":`was last vacuumed ${b.vacuumAgeSeconds}s ago`;await (0,g.I)(this.#t,"autovacuum_disabled",`${o}: ${b.name} has autovacuum_enabled = false, holds ${b.deadTuples} dead rows and is still growing, and ${c} (Postgres would vacuum this table at ${Math.round(b.budget)})`,{table:b.name,tables:a.map(a=>a.name),liveTuples:b.liveTuples,deadTuples:b.deadTuples,budget:Math.round(b.budget),vacuumAgeSeconds:b.vacuumAgeSeconds})}async #L(a){if(!a.length||this.#n||this.#b)return;let b=new Date(Math.max(...a.map(a=>a.lastVacuum))),c=await this.#M(b);if(!c||this.#b)return;let d=this.#N(c.row);if(!d)return;this.#n=!0;let e=a.reduce((a,b)=>b.deadTuples>a.deadTuples?b:a),f=Number(c.row.oldestTransactionSeconds),h="backends"===d.source?c.row.backendHolder??null:null,i=Number(c.row.opaqueBackends)||0,j=i&&!h?` ${i} backend(s) could not be inspected by this role; GRANT pg_read_all_stats to name them.`:"";await (0,g.I)(this.#t,q,`${n}: ${u(d.source,c.row)}, holding it ${d.age} transactions back. ${e.name} has ${e.deadTuples} dead rows that a vacuum ${e.vacuumAgeSeconds}s ago could not reclaim (Postgres vacuums this table at ${Math.round(e.budget)}).${j}`,{source:d.source,holder:u(d.source,c.row),holderClass:r[d.source],holderPid:h?.pid??null,holderApplicationName:h?.applicationName??null,holderUserName:h?.userName??null,holderState:h?.state??null,holderTransactionSeconds:h?.xactSeconds??null,self:h?t(h.applicationName||null,c.row.selfApplicationName):null,opaqueBackends:i,transactions:d.age,table:e.name,liveTuples:e.liveTuples,deadTuples:e.deadTuples,budget:Math.round(e.budget),vacuumAgeSeconds:e.vacuumAgeSeconds,tables:a.map(a=>a.name),oldestTransactionSeconds:Number.isFinite(f)?f:null,unreadableSources:c.unreadable})}#N(a){let b=null;for(let c of Object.keys(r)){let d=a[c],e=null==d?0/0:Number(d);Number.isFinite(e)&&(!b||e>b.age)&&(b={source:c,age:e})}return b}async #M(a){let b=this.#q??e.lD;if(!b.length)return null;try{let{rows:c}=await this.#u(e.Cc(a,b)),d=e.lD.filter(a=>!b.includes(a));return{row:c[0]??{},unreadable:d}}catch(d){let c=await this.#O(b,a);return this.#q=c,c.length||await (0,g.I)(this.#t,q,"Unable to read the transaction horizon; the xmin_horizon check is disabled for this instance.",{type:q,instance:this.#g.instanceId,error:d?.message}),null}}async #O(a,b){let c=[];for(let d of a)try{await this.#u(e.Cc(b,[d])),c.push(d)}catch{}return c}async #P(a){return(0,f.H)(await this.#e.executeSql(a))}#Q(a){let b=a?.reindex!==void 0?a.reindex:this.#f.reindex;return!1===b?null:!0===b||void 0===b?{}:b}async #F(a,b){if(this.#b||this.#f.noReindex)return;let c=this.#Q(b),d=!!c?.force,f=null!==c&&!this.#j;if(!d)if(f){let a=e.Em(this.#f.schema,this.#f.reindexIntervalSeconds),{rows:b}=await this.#u(a);if(!b.length)return}else{if(this.#f.clock.now()<this.#m)return;this.#m=this.#f.clock.now()+1e3*this.#f.reindexIntervalSeconds}if(this.#b)return;let g=a.length?a:void 0,h=e.TO(this.#f.schema,g,c??void 0),{rows:i}=await this.#u(h),j=[];if(f){let a=c.maxIndexBytes??e.Nf.maxIndexBytes;(j=(d?(await this.#u(e.jo(this.#f.schema,g))).rows:i).filter(b=>b.owned&&Number(b.bytes)<=a)).length&&await this.#R(g)}let k=new Set,l=new Map;for(let a of j){if(this.#b)return;try{await this.#P(e.oU(this.#f.schema,a.name)),k.add(a.name)}catch(b){if(b?.code==="25001"){this.#j=b.message,l.set(a.name,this.#j);break}l.set(a.name,b.message)}}await this.#S(i,k,l,f)}async #R(a){try{let{rows:b}=await this.#u(e.FH(this.#f.schema,a,this.#f.noIndexProgressView));for(let a of b){if(this.#b)return;await this.#P(e.al(this.#f.schema,a.name))}}catch(a){this.emit(h.error,a)}}async #S(a,b,c,d){let e=new Set;for(let f of a){if(b.has(f.name)||(e.add(f.name),this.#k.has(f.name)))continue;let a=c.get(f.name)??(f.owned?this.#j??(d?"the index is larger than maxIndexBytes":"automatic reindexing is disabled"):"the connected role does not own the index");await (0,g.I)(this.#t,"index_bloat",`Warning: index "${f.name}" is bloated (${Math.round(Number(f.bytes)/1024/1024)} MB across ${f.pages} pages for ~${f.entries} live entries) and was not rebuilt: ${a}. See getReindexCommands()`,f)}this.#k=e}async getReindexCommands(a){if(this.#f.noReindex)return[];let b=this.#f.schema,c=a?.force?e.jo(b):e.TO(b,void 0,a),{rows:d}=await this.#u(c),f=a?.maxIndexBytes===void 0?d:d.filter(b=>Number(b.bytes)<=a.maxIndexBytes);if(!f.length)return[];let{rows:g}=await this.#u(e.FH(b,void 0,this.#f.noIndexProgressView,!0));return e.lf(b,f,g)}}a.s(["f",0,v])},30531,a=>{a.s(["f",0,class{#a;#b;#c;#d;#e=0;#f=!0;#g=!1;constructor(a,b,c){this.#a=a,this.#b=1e3*b,this.#c=c}start(){this.#f&&(this.#f=!1,this.#h())}stop(){this.#f=!0,this.#i()}anchor(a=this.#b){this.#f||(this.#g=!0,this.#h(a))}#h(a=this.#b){this.#i(),this.#f||(this.#e=this.#a.now()+a,this.#j(a))}#j(a){this.#d=this.#a.setTimeout(()=>{let a=this.#e-this.#a.now();a>0?this.#j(a):this.#k()},a)}#i(){void 0!==this.#d&&(this.#a.clearTimeout(this.#d),this.#d=void 0)}async #k(){this.#d=void 0,this.#g=!1;try{await this.#c()}finally{this.#g||this.#h()}}}])},59578,a=>{a.i(36340),a.i(73123),a.s(["N",0,function(a){return"function"==typeof a.attach},"h",0,{now:()=>Date.now(),setTimeout:(a,b)=>setTimeout(a,b),clearTimeout:a=>clearTimeout(a),setInterval:(a,b)=>setInterval(a,b),clearInterval:a=>clearInterval(a)}])},81743,a=>{var b=a.i(57328),c=a.i(73123),d=a.i(38782),e=a.i(28433),f=a.i(33807);let g=a.i(44781).f.pgboss.schema,h=/^[a-z_][a-z0-9_]*$/;function i(a,b){return(0,f.M)(b?{schema:a,backend:b}:{schema:a})}let j=class{static constructionPlans(a=c.gZ,b={}){let{createSchema:d=!0,backend:e}=b,f=i(a,e);return c.WT(a,g,{createSchema:d,noTablePartitioning:f.noTablePartitioning,noDeferrableConstraints:f.noDeferrableConstraints,noAdvisoryLocks:f.noAdvisoryLocks,noCoveringIndexes:f.noCoveringIndexes,inlineTableIndexes:f.inlineTableIndexes})}static migrationPlans(a=c.gZ,b=g-1,d={}){let f=i(a,d.backend);return e.S(a,b,e.v(f),f.noAdvisoryLocks,{inlineAsync:!0,partitionTables:d.partitionTables})}static uninstallPlans(a=c.gZ,b={}){let d=i(a,b.backend);return c.P$(a,!d.noTablePartitioning)}static rollbackPlans(a=c.gZ,b=g,d={}){let f=i(a,d.backend);return e.E(a,b,e.v(f),f.noAdvisoryLocks)}config;db;migrations;constructor(a,c){for(let a of f.L)(0,b.default)("boolean"==typeof c[a],`contractor assert: config was not resolved (${a} is ${typeof c[a]}). Pass a config from attorney.getConfig().`);this.config=c,this.db=a,this.migrations=this.config.migrations||e.v(this.config)}async schemaVersion(){let a=await this.db.executeSql(c.c$(this.config.schema));return a.rows.length?parseInt(a.rows[0].version):null}async isInstalled(){return!!(await this.db.executeSql(c.NZ(this.config.schema))).rows[0].name}async start(){if(await this.isInstalled()){let a=await this.schemaVersion();return null!==a&&g>a&&await this.migrate(a),a}return await this.assertNoSchemaCaseVariant(),await this.create(),null}async assertNoSchemaCaseVariant(){let a;if(this.config.allowSchemaCaseVariant)return;let b=this.config.schema;try{a=(await this.db.executeSql(c.Yh(b))).rows.map(a=>a.name)}catch{return}if(0===a.length)return;let d=a.map(a=>h.test(a)?`'${a}'`:`'"${a}"'`);throw Error(`pg-boss is not installed in schema ${b}, but is installed in ${a.map(a=>`"${a}"`).join(", ")}, which differs only in case. PostgreSQL folds unquoted names to lower case and stores quoted names verbatim, so these are different schemas. To use the existing installation, set schema: ${d.join(" or ")}. To install a new schema beside it anyway, set allowSchemaCaseVariant: true.`)}async detectDrift(a={}){let b=this.config.schema,f=!!(await this.db.executeSql(c.Tr(b))).rows[0].name,g=f?(await this.db.executeSql(c.rH(b))).rows:[],h=(await this.db.executeSql(d.i(b))).rows.map(a=>({name:a.name,table:a.table,valid:a.valid,def:a.def,constraintBacked:a.constraintBacked})),i=[];try{i=(await this.db.executeSql(c.NL(b,e.b(this.migrations)))).rows.map(a=>a.command)}catch{i=[]}let j=[],k=!0;try{j=(await this.db.executeSql(d.B(b))).rows.map(a=>({name:a.name,def:a.def}))}catch{k=!1}let l=[];try{l=(await this.db.executeSql(d.L(b))).rows.map(a=>a.label)}catch{l=[]}let m=null;try{m=(await this.db.executeSql(d.W(b))).rows.map(a=>a.table)}catch{m=null}let n=[];try{n=(await this.db.executeSql(d.A(b))).rows.map(a=>({table:a.table,column:a.column,default:a.default,type:a.type,notNull:a.notNull}))}catch{n=[]}let o=[];try{o=(await this.db.executeSql(d.h(b))).rows.map(a=>({table:a.table,def:a.def}))}catch{o=[]}let p=new Set(i.map(c.BM).filter(a=>null!==a)),q="cockroachdb"!==this.config.backend,r=c.p$(b,f,g).map(a=>q?a:{table:a.table,columns:a.columns}),s=c.tp(b,f,g).map(a=>this.config.noCoveringIndexes?{...a,include:""}:a);return d.e({indexes:{expected:s,live:h,building:p,presenceOnly:!q},tables:{expected:c.Ay(b,f,g),live:m??[...new Set(n.map(a=>a.table))]},functions:k?{expected:c.HG(b,f,a),live:j,presenceOnly:!q}:void 0,columns:{expected:r,live:n},constraints:q?{expected:c.bL(b,f),live:o}:void 0,enum:{name:"job_state",expected:c.nI,actual:l}})}async detectClockOverride(){try{let a=await this.db.executeSql(c.q3(this.config.schema));return c.K9(a.rows[0]?.source)}catch{return!1}}async restoreClockFunction(){await this.db.executeSql(c.vV(this.config.schema))}async check(){if(!await this.isInstalled())throw Error("pg-boss is not installed");let a=await this.schemaVersion();if(null===a||a<g)throw Error("pg-boss database requires migrations");return a}async create(){try{let a=c.WT(this.config.schema,g,await async function(a,b){if(!b.inlineTableIndexes)return b;let{rows:d}=await a.executeSql(c.XK);return/cockroachdb/i.test(String(d[0]?.version??""))?b:{...b,inlineTableIndexes:!1}}(this.db,this.config));await this.db.executeSql(a)}catch(a){(0,b.default)(a.message.includes(c.lT),a)}}async migrate(a){try{let b=e.S(this.config.schema,a,this.migrations,this.config.noAdvisoryLocks);await this.db.executeSql(b)}catch(a){(0,b.default)(a.message.includes(c.eW),a)}}async next(a){let b=e.O(this.config.schema,a,this.migrations,this.config.noAdvisoryLocks);await this.db.executeSql(b)}async rollback(a){let b=e.E(this.config.schema,a,this.migrations,this.config.noAdvisoryLocks);await this.db.executeSql(b)}};a.s(["f",0,j])},84912,a=>{return a.a(async(b,c)=>{try{var d=a.i(87769),e=a.i(23862),f=a.i(57328),g=a.i(72940),h=a.i(59578),i=b([e]);[e]=i.then?(await i)():i;class j extends d.default{pool;config;clock;sessionStatements=[];_pgbdb;opened;constructor(a){super(),this.clock=a.clock??h.h,a.application_name=a.application_name||"pgboss",a.connectionTimeoutMillis??=1e4,this.config=a,this._pgbdb=!0,this.opened=!1}events={error:"error"};async open(){this.pool=new e.default.Pool({...this.config,onConnect:async a=>{for(let b of this.sessionStatements)await a.query(b)}}),this.pool.on("error",a=>this.emit("error",a)),this.opened=!0}async close(){this.pool.ending||(this.opened=!1,await this.pool.end())}poolCounts(){return this.opened?{max:this.pool.options.max??10,total:this.pool.totalCount,idle:this.pool.idleCount,waiting:this.pool.waitingCount}:null}async setSessionStatements(a){if(!this.opened||0===a.length){this.sessionStatements=a;return}(0,f.default)(this.pool.idleCount===this.pool.totalCount&&0===this.pool.waitingCount,"configuration assert: setSessionStatements cannot reach connections that are already checked out - call it before open(), or while the pool is idle"),this.sessionStatements=a;let b=await Promise.all(Array.from({length:this.pool.totalCount},async()=>await this.pool.connect()));try{await Promise.all(b.map(async b=>{for(let c of a)await b.query(c)}))}finally{for(let a of b)a.release()}}async executeSql(a,b,{signal:c,retire:d}={}){if((0,f.default)(this.opened,"Database not opened. Call start() before using pg-boss, or again after stop()."),c||d){c?.throwIfAborted(),d?.throwIfAborted();let e=await this.pool.connect();(c?.aborted||d?.aborted)&&(e.release(),c?.throwIfAborted(),d?.throwIfAborted());let f=!1,g=()=>{f=!0,e.release(Error("connection dropped by stop()"))};c?.addEventListener("abort",g,{once:!0});let h=!1,i=()=>{h=!0};e.on("error",i);try{return await e.query(a,b)}catch(a){throw h=!0,a}finally{c?.removeEventListener("abort",g),e.removeListener("error",i),f||e.release(h||d?.aborted)}}return await this.pool.query(a,b)}async listen(a,b,c){(0,f.default)(this.opened,"Database not opened. Call start() before using pg-boss, or again after stop().");let d=!1,h=null,i=null,j=null,k=0,l=this.config.notifyHeartbeatIntervalMs??1e4,m=this.config.notifyHeartbeatTimeoutMs??5e3,n=this.config.notifyKeepAliveInitialDelayMs??1e4,o=!1,p=()=>{j&&(this.clock.clearTimeout(j),j=null)},q=()=>{if(d||i)return;let a=(0,g.G)(k);k++,i=this.clock.setTimeout(()=>{i=null,u().catch(()=>q())},a)},r=(a,b)=>{!d&&h===a&&(p(),h=null,a.removeAllListeners(),a.end().catch(()=>{}),this.emit("error",b),o&&q())},s=a=>{d||h!==a||(j=this.clock.setTimeout(()=>{j=null,t(a).catch(b=>r(a,b))},l))},t=async b=>{if(d||h!==b)return;let c=null,e=b.query(`SELECT EXISTS (
           SELECT 1
             FROM pg_listening_channels() AS active(channel)
            WHERE channel = $1
         ) AS listening`,[a]);e.catch(()=>{});try{let a=await Promise.race([e,new Promise((a,b)=>{c=this.clock.setTimeout(()=>b(Error("LISTEN/NOTIFY heartbeat timed out")),m)})]);if(!a.rows[0]?.listening)throw Error("LISTEN/NOTIFY channel registration was lost")}finally{c&&this.clock.clearTimeout(c)}s(b)},u=async()=>{if(d)return;let f=new e.default.Client({...this.config,keepAlive:!0,keepAliveInitialDelayMillis:n});f.on("error",a=>{r(f,a)}),f.on("end",()=>r(f,Error("LISTEN/NOTIFY connection ended"))),f.on("notification",a=>{void 0!==a.payload&&b(a.payload)}),h=f;try{await f.connect(),await f.query(`LISTEN "${a}"`)}catch(a){throw f.removeAllListeners(),await f.end().catch(()=>{}),h===f&&(h=null),a}k=0,o=!0,s(f),c()};return await u(),{close:async()=>{d=!0,i&&(this.clock.clearTimeout(i),i=null),p(),h&&(h.removeAllListeners(),await h.end().catch(()=>{}),h=null)}}}async beginTransaction(){(0,f.default)(this.opened,"Database not opened. Call start() before using pg-boss, or again after stop().");let a=await this.pool.connect(),b=!1,c=null,d=a=>{c??=a,e(a)},e=c=>{b||(b=!0,a.removeListener("error",d),a.release(c))};a.on("error",d);try{await a.query("BEGIN")}catch(a){throw e(a),a}return{db:{executeSql:(d,e)=>b?Promise.reject(c??Error("Transaction is already settled")):a.query(d,e)},commit:async()=>{if(b)throw c??Error("Transaction is already settled");try{await a.query("COMMIT")}catch(a){throw e(a),a}e()},rollback:async()=>{if(b)return;let c=a.query("ROLLBACK"),d=(0,g.W)(5e3,"ROLLBACK did not complete in time");try{await Promise.race([c,d]),e()}catch(a){e(a)}finally{d.abort()}}}}async withTransaction(a){let b=await this.beginTransaction();try{let c=await a(b.db);return await b.commit(),c}catch(a){throw await b.rollback(),a}}}a.s(["Q",0,5e3,"U",0,j]),c()}catch(a){c(a)}},!1)},14503,a=>{return a.a(async(b,c)=>{try{var d=a.i(57328),e=a.i(66680),f=a.i(87769),g=a.i(33807),h=a.i(81743),i=a.i(54373),j=a.i(35434),k=a.i(35784),l=a.i(96076),m=a.i(99424),n=a.i(49634),o=a.i(90987),p=a.i(72940),q=a.i(59578),r=a.i(19243),s=a.i(73123),t=a.i(84912),u=a.i(44781);a.i(5354),a.i(71552);var v=b([i,l,t]);[i,l,t]=v.then?(await v)():v;let w=Object.freeze({error:"error",warning:"warning",wip:"wip",stopped:"stopped",bam:"bam",flow:"flow",listening:"listening"});class x extends f.default{#a;#b;#c=null;#d=null;#e=!1;#f=null;#g=null;#h;#i;#j;#k;#l;#m;#n;#o;#p;#q;#r;constructor(a){super(),this.#a=!0;let b=g.M(a);this.#i=b;let c=(0,e.randomUUID)();!b.registerInstance||b.db||b.application_name||(b.application_name=`pgboss:${c.slice(0,8)}`);let d=this.getDb();if((0,q.N)(b.clock)){let a=(0,r.e)(d);d=a.db,this.#h=a.idle}this.#j=d,"_pgbdb"in this.#j&&this.#j._pgbdb&&this.#s(this.#j);let f=new h.f(d,b),p=new i.f(d,b,c),s=new k.f(d,p,b),t=new j.U(d,p,b);p.timekeeper=t;let u=new l.f(d,b),v=new m.f(d,p,b);p.navigator=v;let w=new n.f(d,p,b);p.notifier=w;let x=new o.f(c,d,p,b);this.#s(p),this.#s(s),this.#s(t),this.#s(u),this.#s(v),this.#s(w),this.#s(x),this.#k=s,this.#l=f,this.#m=p,this.#n=t,this.#o=u,this.#p=v,this.#q=w,this.#r=x}#s(a){for(let b of Object.values(a?.events))a.on(b,a=>this.emit(b,a))}async start(a={}){let{attempts:b=1}=a;if((0,d.default)(Number.isInteger(b)&&b>=1,"start() attempts must be an integer of 1 or more"),this.#f&&await this.#f.catch(()=>{}),this.#c)return this.#c;if(this.#b)return this;this.#a=!1,this.#c=this.#t(b);try{return await this.#c}finally{this.#c=null}}async #t(a){let b={cancelled:!1,wait:null};this.#d=b,this.#e=!1;try{for(let c=1;;c++)try{return await this.#u(c)}catch(f){if(c>=a||b.cancelled||f instanceof d.AssertionError)throw f;let e=Math.min(2**(c-1),30);if(1===c&&this.emit(w.warning,{message:`start() failed and will try again, up to ${a-1} more times: ${f?.message}`,data:{type:"start_retry",attempts:a,error:f?.message}}),b.wait=(0,p.W)(1e3*e),await b.wait,b.wait=null,b.cancelled)throw f}}finally{this.#d=null}}async #u(a=1){(0,q.N)(this.#i.clock)&&((0,d.default)("function"==typeof this.#j.setSessionStatements,"configuration assert: this db adapter does not implement setSessionStatements(), so a TestClock cannot reach every session it opens. Implement it to run the given statements on each new connection (or once, if the adapter has a single session)."),await this.#j.setSessionStatements([s.sq()])),this.#j._pgbdb&&!this.#j.opened&&await this.#j.open(),await this.#v();let b=this.#i.migrate?await this.#l.start():await this.#l.check();return this.#w(b),(0,q.N)(this.#i.clock)&&(this.#g=await this.#i.clock.attach({db:this.#j,schema:this.#i.schema,idle:this.#h})),await this.#m.start(),this.#i.useListenNotify&&await this.#q.start(),await this.#k.start(),await this.#p.start(),this.#i.schedule&&await this.#n.start(),this.#i.migrate&&await this.#o.start(),await this.#r.start(a),this.#b=!0,this}#w(a){let b=u.f.pgboss.schema;null===a||a<=b||this.#e||(this.#e=!0,this.emit(w.warning,{message:`The database has pg-boss schema version ${a}, newer than version ${b} that this release of pg-boss uses. This instance runs on it without honoring what the newer versions added. Upgrade pg-boss on every instance to match.`,data:{type:"schema_newer",schemaVersion:a,releaseSchemaVersion:b}}))}async #v(){try{let{rows:a}=await this.#j.executeSql("SELECT version()"),b=a?.[0]?.version||"";!/yugabyte|-yb-/i.test(b)||this.#i.noTablePartitioning&&this.#i.noAdvisoryLocks||this.emit(w.warning,{message:"YugabyteDB detected. YugabyteDB is not supported. Until the next major, backend: 'yugabytedb' avoids the table partitioning and advisory locks that fail there.",data:{backend:"yugabytedb"}})}catch{}}async stop(a={}){if(this.#d&&(this.#d.cancelled=!0,this.#d.wait?.abort()),this.#c&&await this.#c.catch(()=>{}),this.#f)return this.#f;let{close:b=!0,graceful:c=!0,timeout:d=3e4}=a;if(this.#a&&b&&this.#j._pgbdb&&this.#j.opened){this.#f=this.#x();try{return await this.#f}finally{this.#f=null}}if(!this.#a){d=Math.max(d,1e3),this.#f=this.#y(b,c,d);try{return await this.#f}finally{this.#f=null}}}async #y(a,b,c){let d,e,f=b?new Promise(a=>{d=setTimeout(a,c)}):Promise.resolve();try{await this.#q.stop(),await this.#m.stop(),await this.#n.stop(),await this.#k.stop(),await this.#p.stop(),await this.#o.stop(f)}finally{clearTimeout(d)}let g=async()=>{await this.#m.failWip(),await this.#m.settleCleanups(),await this.#r.stop();let b=this.#g;this.#g=null;try{b&&await b[Symbol.asyncDispose]()}finally{(0,q.N)(this.#i.clock)&&await this.#j.setSessionStatements?.([])}a&&await this.#x(),this.#a=!0,this.#b=!1,this.emit(w.stopped)};if(!b)return void await g();let h=new Promise(a=>{e=setTimeout(a,c)});try{await Promise.race([this.#m.settleCleanups(),h])}finally{clearTimeout(e)}await g()}async #x(){this.#j._pgbdb&&this.#j.opened&&(await this.#j.close(),await (0,p.W)(10))}async send(...a){return await this.#m.send(...a)}async sendAfter(a,b,c,d){return this.#m.sendAfter(a,b,c,d)}sendThrottled(a,b,c,d,e){return this.#m.sendThrottled(a,b,c,d,e)}update(...a){return this.#m.update(...a)}upsert(...a){return this.#m.upsert(...a)}sendDebounced(a,b,c,d,e){return this.#m.sendDebounced(a,b,c,d,e)}insert(a,b,c){return this.#m.insert(a,b,c)}flow(a,b){return this.#m.flow(a,b)}fetch(a,b={}){return this.#m.fetch(a,b)}work(...a){return this.#m.work(...a)}offWork(a,b){return this.#m.offWork(a,b)}notifyWorker(a){return this.#m.notifyWorker(a)}drain(a,b){return this.#m.drain(a,b)}subscribe(a,b){return this.#m.subscribe(a,b)}unsubscribe(a,b){return this.#m.unsubscribe(a,b)}async getSubscriptions(a,b){let c=g.x("getSubscriptions",b?.limit);return g.u("getSubscriptions",b?.after,["event","name"]),this.#m.getSubscriptions(a,c,b?.after)}publish(a,b,c){return this.#m.publish(a,b,c)}cancel(a,b,c){return this.#m.cancel(a,b,c)}resume(a,b,c){return this.#m.resume(a,b,c)}retry(a,b,c){return this.#m.retry(a,b,c)}deleteJob(a,b,c){return this.#m.deleteJob(a,b,c)}redrive(a,b){return this.#m.redrive(a,b)}previewRedrive(a,b){return this.#m.previewRedrive(a,b)}deleteQueuedJobs(a){return this.#m.deleteQueuedJobs(a)}deleteStoredJobs(a){return this.#m.deleteStoredJobs(a)}deleteAllJobs(a){return this.#m.deleteAllJobs(a)}complete(a,b,c,d){return this.#m.complete(a,b,c,d)}fail(a,b,c,d){return this.#m.fail(a,b,c,d)}touch(a,b,c){return this.#m.touch(a,b,c)}getJobById(a,b,c){return this.#m.getJobById(a,b,c)}findJobs(a,b){return this.#m.findJobs(a,b)}createQueue(a,b){return this.#m.createQueue(a,b)}getBlockedKeys(a,b){return this.#m.getBlockedKeys(a,b)}getDependencies(a,b,c){return this.#m.getDependencies(a,b,c)}getDependents(a,b,c){return this.#m.getDependents(a,b,c)}updateQueue(a,b){return this.#m.updateQueue(a,b)}deleteQueue(a){return this.#m.deleteQueue(a)}pauseQueue(a){return this.#m.pauseQueue(a)}resumeQueue(a){return this.#m.resumeQueue(a)}async getQueues(a,b){let c=g.x("getQueues",b?.limit);return g.q("getQueues",b?.after),this.#m.getQueues(a,c,b?.after)}getQueue(a){return this.#m.getQueue(a)}getQueueStats(a,b){return this.#m.getQueueStats(a,b)}async getInstances(a){let b=g.x("getInstances",a?.limit);return g.q("getInstances",a?.after,!0),this.#r.getInstances(b,a?.after)}isMaintaining(){return this.#k.maintaining}isBamWorking(){return this.#o.working}isResolvingFlow(){return this.#p.working}isCheckingSkew(){return this.#n.checkingSkew}isTimekeeping(){return this.#n.timekeeping}supervise(a,b){return this.#k.supervise(a,b)}getReindexCommands(a){return this.#k.getReindexCommands(a)}async resolveFlow(){await this.#p.resolveNow()}getWipData(a){return this.#m.getWipData(a)}getSpy(a){return this.#m.getSpy(a)}clearSpies(){this.#m.clearSpies()}isInstalled(){return this.#l.isInstalled()}schemaVersion(){return this.#l.schemaVersion()}detectSchemaDrift(){return this.#l.detectDrift({clockOverride:null!==this.#g})}schedule(a,b,c,d){return this.#n.schedule(a,b,c,d)}unschedule(a,b,c){return this.#n.unschedule(a,b,c)}async getSchedules(a,b,c){let d=g.x("getSchedules",c?.limit);return g.u("getSchedules",c?.after,["name","key"]),this.#n.getSchedules(a,b,d,c?.after)}getSchedule(a,b){return this.#n.getSchedule(a,b)}previewSchedule(a,b){return this.#n.previewSchedule(a,b)}async getBamStatus(){let a=s.R6(this.#i.schema),{rows:b}=await this.#j.executeSql(a);return b}async getBamEntries(a){let b=g.x("getBamEntries",a?.limit),c=a?.after;g.q("getBamEntries",c,!0);let e=s.Ng(this.#i.schema,void 0!==c),{rows:f}=await this.#j.executeSql(e,void 0!==c?[c,b]:[b]);if(void 0!==c&&0===f.length){let{rows:a}=await this.#j.executeSql(s.ws(this.#i.schema),[c]);(0,d.default)(a.length>0,"getBamEntries: after names a row that no longer exists")}return f}async getWarnings(a){let b=g.x("getWarnings",a?.limit),c=a?.after;g.q("getWarnings",c,!0),(0,d.default)(a?.type===void 0||"string"==typeof a.type&&a.type.length>0,"getWarnings: type must be a non-empty string");let e=a?.type??null,f=s.fZ(this.#i.schema,void 0!==c),{rows:h}=await this.#j.executeSql(f,void 0!==c?[e,b,c]:[e,b]);if(void 0!==c&&0===h.length){let{rows:a}=await this.#j.executeSql(s.bF(this.#i.schema),[c]);(0,d.default)(a.length>0,"getWarnings: after names a row that no longer exists")}return h}getDb(){return this.#j?this.#j:this.#i.db?this.#i.db:new t.U(this.#i)}}a.s(["f",0,x]),c()}catch(a){c(a)}},!1)},5354,a=>{var b=a.i(57328),c=a.i(73123);a.s(["f",0,function(a,d){if((0,b.default)("number"==typeof d&&d>=1&&d<=100,"percentile: p must be a percent from 1 to 100, such as 95"),!a)return null;let e=a.reduce((a,b)=>a+b,0);if(0===e)return null;let f=d/100*e,g=0,h=0;for(;g<a.length-1&&!(a[g]>0&&h+a[g]>=f);)h+=a[g++];if(0===g)return c.wH;let i=c.wH*Math.SQRT2**(g-1);return g===a.length-1?i:i*Math.SQRT2**((f-h)/a[g])}])},54373,a=>{return a.a(async(b,c)=>{try{var d=a.i(57328),e=a.i(66680),f=a.i(87769),g=a.i(26691),h=a.i(33807),i=a.i(19243),j=a.i(84912),k=a.i(73123),l=a.i(5354),m=a.i(35434),n=a.i(72940),o=a.i(91615),p=a.i(34460),q=a.i(2350),r=a.i(67383),s=b([j]);[j]=s.then?(await s)():s;let x=[250,1e3],y=Object.values(m.R).reduce((a,b)=>({...a,[b]:b}),{}),z="PGBOSS_QUEUE_NOT_FOUND",A="handler_overrun";function t(a,b){return`a handler on queue ${a} is still running after exceeding ${b}s. Its jobs were failed and their signals aborted, and this worker fetches nothing until it returns. Stop the handler on job.signal.`}let B="transactional jobs with expiration above 24 hours require transactionTimeoutSeconds",C=["transaction_timeout","idle_in_transaction_session_timeout"],D=`SELECT ${C.map(a=>`current_setting('${a}', true) AS ${a}`).join(", ")}`,E="LEAST($2::bigint, NULLIF((SELECT s.setting::bigint FROM pg_settings s WHERE s.name = $1), 0))",F=`SELECT set_config($1, ${E}::text, true)`,G=`SELECT ${E}`,H=["priority","retryLimit","retryCount","retryDelay","retryDelayMax","expireInSeconds","heartbeatSeconds","deleteAfterSeconds","pendingDependencies","sourceRetryCount"],I=["blockedCount","retryLimit","retryDelay","retryDelayMax","expireInSeconds","retentionSeconds","deleteAfterSeconds","heartbeatSeconds","deferredCount","warningQueueSize","queuedCount","readyCount","activeCount","failedCount","totalCount","createdDelta","completedDelta","failedDelta","deltaSeconds","readyOldestSeconds"],J=["deferredCount","queuedCount","readyCount","activeCount","failedCount","totalCount"];function u(a){return Array.isArray(a)?a.map(a=>null==a?0:Number(a)):null}let K=["completedDelta","failedDelta","createdDelta","deltaSeconds"],L={error:"error",warning:"warning",wip:"wip"},M=["priority","orderByCreatedOn"];function v(a){return null==a?null:JSON.stringify(a)}function w(a,b){return a.filter(a=>null!=a.id).map(a=>{for(let c of b)delete a[c];return a})}class N extends f.default{events=L;#a=new Set;#b=new Map;#c=new Map;db;config;wipTs;workers;stopped;queueCacheInterval;wipInterval;timekeeper;notifier;navigator;queues;pendingOffWorkCleanups;#d;#e;#f;#g;#h;#i;#j;#k;#l;#m;#n;#o;#p;#q;#r;#s;#t;#u;#v;#w;constructor(a,b,c=(0,e.randomUUID)()){super(),this.config=b,this.db=a,this.wipTs=b.clock.now(),this.workers=new Map,this.queues={},this.pendingOffWorkCleanups=new Set,this.#d=new Map,this.#e=new WeakMap,this.#f=new WeakMap,this.#g=null,this.#h=0,this.#i=b.__test__transactionTimeoutProbeCooldownMs??6e4,this.#j=!1,this.#k=new Map,this.#l=new Map,this.#m=new Map,this.#n=c,this.#o=new Map,this.#p=b.__test__handlerOverrunWindowMs??36e5,this.#q=new Set,this.#r=new r.f(b.openTelemetry,b.schema,()=>this.queues),this.#s=new WeakMap,this.#t=new Set,this.#u=0,this.#v=new Map,this.#w=0}get instanceId(){return this.#n}getSpy(a){if(!this.config.__test__enableSpies)throw Error("Spy is not enabled. Set __test__enableSpies: true in constructor options to use spies.");let b=this.#d.get(a);return b||(b=new p.f,this.#d.set(a,b)),b}clearSpies(){for(let a of this.#d.values())a.clear();this.#d.clear()}#x(a,b){let c=this.#l.get(a);return c?b&&c.tiers&&b in c.tiers?c.tiers[b]:c.default:1/0}#y(a){let b=this.#l.get(a);if(!b)return[];let c=this.#k.get(a);if(!c)return[];let d=this.#m.get(a)??b.default,e=[];for(let[a,b]of c.entries())b>=d&&e.push(a);return e}#z(a,b){let c=this.#k.get(a);c||(c=new Map,this.#k.set(a,c));let d=c.get(b)||0;c.set(b,d+1)}#A(a,b){let c=this.#k.get(a);if(!c)return;let d=c.get(b)||0;d<=1?(c.delete(b),0===c.size&&this.#k.delete(a)):c.set(b,d-1)}#B(a,b){let c=this.config.__test__enableSpies?this.#d.get(a):void 0;if(c)for(let d of b)c.addJob(d.id,a,d.data,"active")}async #C(a,b,c,d){let e=this.config.__test__enableSpies?this.#d.get(a):void 0;if(e){if(d===b.length){let d=1===b.length?c:void 0;for(let c of b)e.addJob(c.id,a,c.data,"completed",d);return}for(let c of b){let b=await this.getJobById(a,c.id),d=b?.state;"completed"===d||"failed"===d||"active"===d||"created"===d?e.addJob(c.id,a,c.data,d,b?.output):b||e.addJob(c.id,a,c.data,"completed",void 0)}}}async #D(a,b,c){let d=this.config.__test__enableSpies?this.#d.get(a):void 0;if(d)for(let e of b){let b=await this.getJobById(a,e.id);b?.state==="failed"&&d.addJob(e.id,a,e.data,"failed",b.output??{message:c?.message,stack:c?.stack})}}#E(a,b,c){let d=this.config.__test__enableSpies?this.#d.get(a):void 0;if(d){for(let{job:c,output:e}of b)d.addJob(c.id,a,c.data,"completed",e);for(let{job:b,output:e}of c)d.addJob(b.id,a,b.data,"failed",(0,g.f)(e))}}async #F(a){for(let b=0;;b++)try{return await a()}catch(a){if(b>=x.length||!(0,n.u)(a))throw a;await (0,n.W)(x[b])}}async #G(a,b,c,d){if(!Array.isArray(c)){let c=Error("perJobResults handler must resolve with an array of job results");return d.failed=b.length,await this.#F(()=>this.fail(a,b,c)),await this.#D(a,b,c),c}let e=new Map(b.map(a=>[a.id,a])),f=new Map;for(let a of c)a&&e.has(a.id)&&("completed"===a.status||"failed"===a.status||"deadletter"===a.status)&&f.set(a.id,a);let g=[],h=[],i=[];for(let a of b){let b=f.get(a.id);b?.status==="completed"?g.push({job:a,output:b.output}):b?.status==="failed"?h.push({job:a,output:b.output}):b?.status==="deadletter"?i.push({job:a,output:b.output}):h.push({job:a,output:Error("no disposition returned by handler")})}d.failed=h.length+i.length;let j=a=>a.map(({job:a,output:b})=>({id:a.id,retryCount:a.retryCount,output:b})),k=a=>a.map(({job:a})=>a.id),l=g.length>0?await this.#r.settle("complete",a,k(g),()=>this.#F(()=>this.#H(a,j(g)))):null,m=h.length>0?await this.#r.settle("fail",a,k(h),()=>this.#F(()=>this.#I(a,j(h)))):null,n=i.length>0?await this.#r.settle("fail",a,k(i),()=>this.#F(()=>this.#I(a,j(i),!0))):null,o=(a,b)=>{let c=new Set(b?.settled??[]);return a.filter(a=>c.has(a.job.id))};this.#E(a,o(g,l),[...o(h,m),...o(i,n)])}async #H(a,b){let{table:c}=await this.getQueueCache(a),d=b.map(a=>({id:a.id,retry_count:a.retryCount,output:this.mapCompletionDataArg(a.output)})),e=b.map(a=>a.id);if(this.config.noMultiMutationCte){let b=k.RH(this.config.schema,c),{rows:f}=await this.db.executeSql(b,[a,JSON.stringify(d)]);return{jobs:e,requested:e.length,affected:f.length,settled:f.map(a=>a.id)}}let f=k.$H(this.config.schema,c),g=await this.db.executeSql(f,[a,JSON.stringify(d)]);return this.mapCommandResponse(e,g)}async #I(a,b,c=!1){let{table:d}=await this.getQueueCache(a),e=b.map(a=>a.id);if(this.config.noMultiMutationCte){let f=new Map(b.map(a=>[a.id,this.mapCompletionDataArg(a.output)]));return this.ensureTransaction(this.db,async g=>{let h=k.Rl(this.config.schema,d,!0),{rows:i}=await g.executeSql(h.text,[a,e,k.rX(e,b.map(a=>a.retryCount))]);if(0===i.length)return{jobs:e,requested:e.length,affected:0,settled:[]};let j=k.hN(this.config.schema,d);await g.executeSql(j.text,[a,i.map(a=>a.id)]);let l=await this.reinsertFailedJobs(g,d,i,null,f,c);return{jobs:e,requested:e.length,affected:l,settled:i.map(a=>a.id)}})}let f=b.map(a=>({id:a.id,retry_count:a.retryCount,output:this.mapCompletionDataArg(a.output)})),g=c?k.ZU(this.config.schema,d):k.TW(this.config.schema,d),h=await this.db.executeSql(g,[a,JSON.stringify(f)]);return this.mapCommandResponse(e,h)}#J(a,b){let c="number"==typeof b?{default:b}:b;this.#l.set(a,c),this.#m.set(a,c.tiers?Math.max(c.default,...Object.values(c.tiers)):c.default)}#K(a){this.getWorkers().some(b=>b.name===a&&!b.stopping&&!b.stopped)||(this.#l.delete(a),this.#m.delete(a))}#L(a,b){let c=[],d=[],e=[];for(let f of b){if(!f.groupId){c.push(f);continue}let b=this.#k.get(a)?.get(f.groupId)||0,g=this.#x(a,f.groupTier);b<g?(this.#z(a,f.groupId),c.push(f),e.push(f)):d.push(f)}return{allowed:c,excess:d,groupedJobs:e}}#M(a,b){for(let c of b)c.groupId&&this.#A(a,c.groupId)}async #N(a,b,c,e,f,g=!1,h=!1,k,l={}){let m,o,p,q,r=b.map(a=>a.id),s=b.reduce((a,b)=>Math.max(a,b.expireInSeconds),0),t=b.map(a=>a.heartbeatSeconds||0).filter(a=>a>0),u=t.length?Math.min(...t):0,v=new AbortController,w=new Map(b.map(a=>[a.id,new AbortController]));b.forEach(a=>{a.signal=AbortSignal.any([v.signal,w.get(a.id).signal])}),e&&(e.abortController=v,e.aborted=!1);let x=null;u>0&&(x=this.config.clock.setInterval(async()=>{let c,d=b.filter(a=>!w.get(a.id).signal.aborted);if(0===d.length)return;try{c=await this.touch(a,d)}catch(a){this.emit(L.error,a);return}if(!c.settled)return;let e=new Set(c.settled);for(let a of d)e.has(a.id)||w.get(a.id).abort(Error(`job ${a.id} is no longer active under this worker's claim`))},1e3*(f??u/2)));let y=0,z=!1,A=null,C=!1;try{if((0,d.default)(!(h&&u>0&&this.config.noTransactionalHeartbeat),"this backend cannot run a transactional handler over a job with heartbeatSeconds: the heartbeat refreshes the claimed row from a pooled connection, which the handler transaction is then refused a write to. The queue carried no heartbeat when this worker registered, so it came from the job (heartbeatSeconds on send()) or from the queue after registration. Drop it there and let expireInSeconds bound the job, or drop transactional and settle it with complete({ db })"),h){(0,d.default)(s<=86400||void 0!==k,B);let a=void 0!==k?1e3*k:1e3*s+j.Q,c=a>0?await this.#O():null;A=await this.db.beginTransaction();let e=new Set,f=new Map(b.map(a=>[a.id,a.retryCount]));for(let a of[A.db,(0,i.M)(A.db)])this.#e.set(a,e),this.#f.set(a,f);c&&await this.#P(A,c,a)}if(e?.graceExpired)throw Error("pg-boss shut down before the handler started");let f=Promise.resolve(A?c(b,(0,i.M)(A.db)):c(b));q=f,f.then(()=>{C=!0},()=>{C=!0});let o=await (0,n.z)(this.config.clock,f,s,`handler execution exceeded ${s}s`,v);if(A&&e?.aborted)throw Error("pg-boss shut down while the handler was still running");if(g)p=await this.#G(a,b,o,l);else{let c=A?this.#Q(A):null,d=1===r.length?o:void 0,e=A?await this.complete(a,b,d,{db:A.db}):await this.#F(()=>this.complete(a,b,d));m=o,y=e.affected,c&&this.#R(r,e.affected,c)}A&&await A.commit()}catch(c){A&&(await A.rollback(),c?.code==="25P02"&&(c.message=`${c.message} (the handler left its transaction aborted: let a SQL error raised through tx propagate out of the handler, or isolate the statement with a SAVEPOINT)`)),l.failed=b.length,await this.#F(()=>this.fail(a,b,c)),o=c,z=!0}finally{if(x&&this.config.clock.clearInterval(x),e&&(e.abortController=null),q&&!C){let b=q;l.wait=async()=>{C||(await this.#S(a,r,s,b,e),e&&!C&&(e.abandonedHandler=b))}}}return this.config.__test__enableSpies&&this.#d.has(a)&&(z?await this.#D(a,b,o):g||await this.#C(a,b,m,y)),z?o??Error("handler rejected without a reason"):p}async #S(a,b,c,d,e){let f,g=e?.stopSignal;if(!g?.aborted){e&&(e.jobs=[]),this.emit(L.warning,{message:t(a,c),data:{type:A,instance:this.#n,queue:a,jobs:b,expireInSeconds:c}}),this.#T(a,b,c);try{await new Promise(a=>{f=a,g?.addEventListener("abort",f,{once:!0}),d.then(()=>a(),()=>a())})}finally{f&&g?.removeEventListener("abort",f)}}}#T(a,b,c){if(!this.config.persistWarnings||this.stopped)return;let d=this.#o.get(a);if(d){d.count++,d.expireInSeconds=Math.max(d.expireInSeconds,c),d.jobs=[...d.jobs,...b].slice(-10);return}let e=this.config.clock.now();this.#U(a,e,e,1,c,b),this.#o.set(a,{since:e,count:0,expireInSeconds:0,jobs:[],timer:this.#V(a)})}#V(a){return this.config.clock.setTimeout(()=>this.#W(a,!0),this.#p)}#W(a,b){let c=this.#o.get(a);if(!c||(this.config.clock.clearTimeout(c.timer),c.count&&b||this.#o.delete(a),!c.count))return;let d=this.config.clock.now();this.#U(a,c.since,d,c.count,c.expireInSeconds,c.jobs),b&&this.#o.set(a,{since:d,count:0,expireInSeconds:0,jobs:[],timer:this.#V(a)})}#U(a,b,c,d,e,f){let g=1===d?t(a,e):`${d} handlers on queue ${a} kept running after exceeding their timeout of up to ${e}s between ${new Date(b).toISOString()} and ${new Date(c).toISOString()}. Their jobs were failed and their signals aborted, and each held its worker until it returned. Stop the handler on job.signal.`,h={type:A,instance:this.#n,queue:a,count:d,since:new Date(b).toISOString(),until:new Date(c).toISOString(),expireInSeconds:e,jobs:f.slice(0,10)},i=(0,q.R)({emitter:this,db:this.db,schema:this.config.schema,errorEvent:L.error},A,g,h).finally(()=>this.#q.delete(i));this.#q.add(i)}async #X(){for(let a of[...this.#o.keys()])this.#W(a,!1);await Promise.allSettled([...this.#q])}async #P(a,b,c){await a.db.executeSql(F,[b,`${Math.round(c)}`])}#O(){return!this.#g&&Date.now()<this.#h?Promise.resolve(null):(this.#g??=this.db.executeSql(D).then(({rows:a})=>C.find(b=>null!==a[0][b])??null).then(async a=>(a&&await this.db.executeSql(G,[a,"0"]),a)).catch(a=>(this.#g=null,this.#h=Date.now()+this.#i,this.#j||(this.#j=!0,this.emit(L.warning,{message:`could not ask this server which transaction timeout it supports, or read the bound it already carries, so transactional handlers run with no database-side bound until the next probe: ${a.message}`,data:{type:"transaction_timeout_probe"}})),null)),this.#g)}#R(a,b,c){let d=b+a.filter(a=>c.has(a)).length;if(d<a.length)throw Error(`${a.length-d} of ${a.length} job(s) were no longer claimed by this worker when the handler returned, so the transaction was rolled back. Either something took the claim away (expireInSeconds, a heartbeat the database stopped seeing, an operator's cancel() or fail(), another instance's supervisor), or the handler settled the job with SQL of its own instead of complete(), fail(), cancel() or deleteJob() on { db: tx }`)}#Q(a){let b=this.#e.get(a.db)??new Set;return this.#e.delete(a.db),this.#e.delete((0,i.M)(a.db)),b}#Y(a,b){let c=a.db&&this.#e.get(a.db);if(c)for(let a of b.settled??(b.affected<b.requested?[]:b.jobs))c.add(a)}#Z(a,b){let c=a.db&&this.#f.get(a.db);if(c&&b.every(a=>c.has(a)))return b.map(a=>c.get(a))}async start(){if(this.stopped=!1,this.#r.enabled){let{rows:a}=await this.db.executeSql(k.g7());this.#r.setDatabase(a[0].name)}this.queueCacheInterval=this.config.clock.setInterval(()=>this.onCacheQueues({emit:!0}),1e3*this.config.queueCacheIntervalSeconds),this.wipInterval=this.config.clock.setInterval(()=>{let a=this.config.clock.now();if(a-this.wipTs<2e3)return;let b=this.getWipData();b.some(a=>a.count>0)&&(this.emit(L.wip,b),this.wipTs=a)},2e3),await this.onCacheQueues(),this.#r.observeQueues()}async onCacheQueues({emit:a=!1}={}){try{(0,d.default)(!this.config.__test__throw_queueCache,"test error");let a=await this.getQueues();this.queues=a.reduce((a,b)=>(a[b.name]=b,a),{}),this.#r.refreshInstruments()}catch(b){a&&this.emit(L.error,{...b,message:b.message,stack:b.stack})}}async getQueueCache(a){(0,d.default)(this.queues,"Queue cache is not initialized");let b=this.queues[a];if(b)return b;if(!(b=await this.getQueue(a)))throw Object.assign(Error(`Queue ${a} does not exist`),{code:z});return this.queues[a]=b,b}#$(a){this.queues&&delete this.queues[a]}async #_(a,b,c){let d=function(a){if(a?.code!==k.G8.foreignKeyViolation&&a?.errno!==k.G8.foreignKeyViolation)return;let b=a.constraint??a.constraint_name??/foreign key constraint "(\w+)"/.exec(a.message)?.[1],c=/\)=\('?(.*?)'?\) is not present/.exec(a.detail??a.message)?.[1];return{constraint:b,value:c}}(a);if(d?.constraint==="q_fkey"&&this.#aa(d.value&&b.includes(d.value)?[d.value]:b,a,c),a?.code===k.G8.undefinedTable||a?.code===k.G8.checkViolation){let d=await Promise.all(b.map(a=>this.getQueue(a))).catch(()=>null);if(d){let e=b.filter((a,b)=>!d[b]);e.length&&this.#aa(e,a,c),d.forEach(a=>{a&&this.queues&&(this.queues[a.name]=a)})}}if(d?.constraint==="dlq_fkey")throw Error(d.value?`Dead letter queue ${d.value} does not exist`:"Dead letter queue does not exist",{cause:a});if(a?.code===k.G8.divisionByZero)throw Error("one or more jobs could not be created. This usually means a job id was duplicated, collided with an existing job, or was rejected by a queue policy (short, singleton, stately, or exclusive).",{cause:a});throw a}#aa(a,b,c){throw a.forEach(a=>this.#$(a)),Object.assign(Error(`Queue ${a.join(", ")} does not exist`,{cause:b}),c?{code:z}:{})}async #ab(a){if(!this.queues)return;let b=await this.getQueue(a);b?this.queues[a]=b:this.#$(a)}async stop(){this.stopped=!0,this.config.clock.clearInterval(this.queueCacheInterval),this.config.clock.clearInterval(this.wipInterval),this.#r.unobserveQueues();let a=new Set([...this.workers.values()].filter(a=>!y[a.name]).map(a=>a.name));await Promise.allSettled([...a].map(a=>this.offWork(a,{wait:!1}))),this.#l.clear(),this.#m.clear(),this.#b.clear(),this.#c.clear(),await this.#X()}async failWip(){for(let a of this.workers.values())a.graceExpired=!0;for(let a of this.workers.values()){if(a.jobs.map(a=>a.id).length)try{await this.fail(a.name,a.jobs,"pg-boss shut down while active")}catch(b){try{this.emit(L.error,{...b,message:b.message,stack:b.stack,queue:a.name,worker:a.id})}catch{}}a.abort()}}async work(a,...b){let{options:c,callback:f}=h.B(a,b);if(this.stopped)throw Error("Workers are disabled. pg-boss is stopped");let{pollingInterval:g,notifyPollingInterval:i,burstWhenReadyExceeds:j,burstWhenBatchFull:l=!1,batchSize:m=1,includeMetadata:n=!1,priority:p=!0,localConcurrency:q=1,localGroupConcurrency:r,groupConcurrency:s,orderByCreatedOn:t=!0,heartbeatRefreshSeconds:u,minPriority:v,maxPriority:w,perJobResults:x=!1,transactional:y=!1,transactionTimeoutSeconds:z}=c;if(y){if((0,d.default)("function"==typeof this.db.beginTransaction,"transactional workers require a database connection pg-boss can open a transaction on: the built-in pool, or a db adapter implementing beginTransaction"),await this.#ac(a),void 0===z){let b=await this.getQueue(a).catch(()=>null);(0,d.default)(!((b?.expireInSeconds??0)>86400),B)}if(this.stopped)throw Error("Workers are disabled. pg-boss is stopped");this.#ad(q)}null!=r&&this.#J(a,r);let A=(0,e.randomUUID)({disableEntropyCache:!0}),C=()=>!!(this.notifier?.available&&this.queues?.[a]?.notify),D=()=>this.queues?.[a]?.readyCount??0,E=a=>a>=m&&(void 0!==j&&D()>j||l)?0:C()?i:g,F=async()=>{if(!C())return null;let{table:b}=this.queues[a],{rows:c}=await this.db.executeSql(k.vX(this.config.schema,b,a)),d=c[0]?.delayMs;return null==d?null:Number(d)},G=(b,d)=>{let e=()=>{let b=null!=r?this.#y(a):void 0,c=null!=r?{maxLimit:this.#m.get(a),active:this.#k.get(a)}:void 0;return this.#ae(a,{batchSize:m,includeMetadata:n,priority:p,orderByCreatedOn:t,groupConcurrency:s,ignoreGroups:b,minPriority:v,maxPriority:w},c)},g=async(b,c)=>{this.#r.consumed(a,b.length);let d={},e=this.#w++,g=b.length,h=this.#r.process(a,b,a=>this.#s.get(a),()=>this.#N(a,b,f,c,u,x,y,z,d));try{await h,g=d.failed??0}finally{this.#af(a,e,b.length,g),await d.wait?.()}},h=async c=>{if(!c.length)return;if(this.config.__test__throw_worker)throw Error("__test__throw_worker");this.emitWip(a),this.#B(a,c);let d=this.workers.get(b);if(null==r)await g(c,d);else{let{allowed:b,excess:e,groupedJobs:f}=this.#L(a,c);try{if(e.length>0){let c=e.map(a=>a.id);await this.restore(a,c),d&&(d.jobs=b)}b.length>0&&await g(b,d)}finally{let b=d?.abandonedHandler;if(d&&b){d.abandonedHandler=null;let c=()=>this.#M(a,f);b.then(c,c)}else this.#M(a,f)}}this.emitWip(a)},i=c=>{this.emit(L.error,{...c,message:c.message,stack:c.stack,queue:a,worker:b})},j=async()=>{let a=this.#u,c=await e();return c.length?this.#v.delete(b):this.#ag(b,a),c},k=async a=>{try{await h(a)}finally{a.length&&this.#ah()}};return new o.f({id:b,workId:d,name:a,options:c,resolveInterval:E,getNextDeferredDelay:F,fetch:j,onFetch:k,onError:i,clock:this.config.clock})};for(let a=0;a<q;a++){let b=0===a?A:(0,e.randomUUID)({disableEntropyCache:!0}),c=G(b,A);this.addWorker(c),c.start()}return A}async #ac(a){if(!this.config.noTransactionalHeartbeat)return;let b=await this.getQueue(a).catch(()=>null);(0,d.default)(!b?.heartbeatSeconds,"this backend cannot run a transactional worker on a queue with heartbeatSeconds: the heartbeat refreshes the claimed row from a pooled connection, which the handler transaction is then refused a write to. Drop heartbeatSeconds and let expireInSeconds bound the job, or drop transactional and settle it with complete({ db })")}#ad(a){if(!this.db._pgbdb)return;let b=this.config.max??10,c=[...this.workers.values()].filter(a=>a.options.transactional).length+a;c<b||this.emit(L.warning,{message:`transactional workers can hold ${c} of this pool's ${b} connections while their handlers run, leaving nothing for fetches, failures, or maintenance. Raise max above ${c}, or lower localConcurrency.`,data:{type:"transactional_pool_headroom",max:b,transactionalWorkers:c}})}addWorker(a){this.workers.set(a.id,a)}removeWorker(a){this.workers.delete(a.id),this.#v.delete(a.id),this.#ai()}getWorkers(){return Array.from(this.workers.values())}emitWip(a){if(!y[a]){let a=this.config.clock.now();a-this.wipTs>2e3&&(this.emit(L.wip,this.getWipData()),this.wipTs=a)}}getWipData(a={}){let{includeInternal:b=!1}=a;return this.getWorkers().map(a=>a.toWipData()).filter(a=>"stopped"!==a.state&&(!y[a.name]||b))}trackCleanup(a){this.pendingOffWorkCleanups.add(a);let b=()=>{this.pendingOffWorkCleanups.delete(a)};a.then(b,b)}async settleCleanups(){for(;this.pendingOffWorkCleanups.size>0;)await Promise.allSettled([...this.pendingOffWorkCleanups])}async offWork(a,b={wait:!0}){(0,d.default)(a,"queue name is required"),(0,d.default)("string"==typeof a,"queue name must be a string");let c=this.getWorkers().filter(c=>c.name===a&&(!b?.id||c.id===b.id||c.workId===b.id));if(0===c.length)return;let e=Promise.allSettled(c.map(async a=>{await a.stop(),this.removeWorker(a)}));b.wait?(await e,this.#K(a)):(this.trackCleanup(e),e.finally(()=>this.#K(a)))}notifyWorker(a){this.workers.get(a)?.notify()}async drain(a,b){let c="string"==typeof a?a:null,{timeoutSeconds:e}=("string"==typeof a||void 0===a?b:a)??{};null!==c&&h.j(c),(0,d.default)(void 0===e||"number"==typeof e&&e>0,"timeoutSeconds must be a number > 0");let f=void 0===e?null:this.config.clock.now()+1e3*e,g={processed:0,failed:0,timedOut:!1};for(;;){let a=null===f?null:f-this.config.clock.now();if(null!==a&&a<=0)return g.timedOut=!0,g;let b=await this.#aj(c,a);if(g.processed+=b.processed,g.failed+=b.failed,b.timedOut||0===b.processed||!this.navigator)return g.timedOut=b.timedOut,g;if(await this.navigator.resolveNow()===0)return g}}async #aj(a,b){let c,d=new Promise(a=>{c=a}),e={name:a,processed:0,failed:0,timedOut:!1,closedAt:null,close:a=>{null===e.closedAt&&(e.closedAt=this.#w,e.timedOut=a,c())}};this.#t.add(e);let f=null!==b?this.config.clock.setTimeout(()=>e.close(!0),b):null;try{this.#ah(),this.#ai(),await d}finally{f&&this.config.clock.clearTimeout(f),this.#t.delete(e)}return{processed:e.processed,failed:e.failed,timedOut:e.timedOut}}#ak(){for(let a of this.#t)if(null===a.closedAt)return!0;return!1}#al(a,b){return null===a.name?!y[b]:a.name===b}#am(a){return this.getWorkers().filter(b=>this.#al(a,b.name)&&!b.stopping&&!b.stopped)}#ah(){if(!this.#ak())return;this.#u++;let a=new Set;for(let b of this.#t)if(null===b.closedAt)for(let c of this.#am(b))a.add(c);for(let b of a)b.notify()}#ag(a,b){b===this.#u&&this.#ak()&&(this.#v.set(a,b),this.#ai())}#ai(){for(let a of this.#t)null===a.closedAt&&this.#am(a).every(a=>this.#v.get(a.id)===this.#u)&&a.close(!1)}#af(a,b,c,d){for(let e of this.#t)(null===e.closedAt||b<e.closedAt)&&this.#al(e,a)&&(e.processed+=c,e.failed+=d)}#an(a){return!!a&&!this.config.noListenNotify}notifyQueue(a){let b=a.indexOf("|"),c=-1===b?a:a.slice(0,b),d=-1===b?null:Number(a.slice(b+1));for(let a of this.workers.values())a.name===c&&(null!==d?a.notifyDeferred(d):a.notify())}forceFetchLnWorkers(){for(let a of this.workers.values())this.queues?.[a.name]?.notify&&a.notify()}async subscribe(a,b){(0,d.default)(a,"Missing required argument"),(0,d.default)(b,"Missing required argument");let c=k.KM(this.config.schema);await this.db.executeSql(c,[a,b])}async unsubscribe(a,b){(0,d.default)(a,"Missing required argument"),(0,d.default)(b,"Missing required argument");let c=k.YV(this.config.schema);await this.db.executeSql(c,[a,b])}async getSubscriptions(a,b,c){let d=void 0!==b,e=[...c?[c.event,c.name]:[],...d?[b]:[]],f=a?k.Ei(this.config.schema,d,!!c):k.XG(this.config.schema,d,!!c),{rows:g}=await this.db.executeSql(f,a?[a,...e]:e);return g}async publish(a,b,c){(0,d.default)(a,"Missing required argument"),await this.#r.send("publish",a,0,()=>this.#ao(a,b,c))}async #ao(a,b,c){let d=k.jN(this.config.schema),{rows:e}=await this.assertDb(c??{}).executeSql(d,[a]),f=await Promise.allSettled(e.map(({name:a})=>this.send(a,b,c))),g=f.map((a,b)=>({result:a,name:e[b].name})).filter(a=>"rejected"===a.result.status&&a.result.reason?.code!==z);if(g.length>0)throw AggregateError(g.map(({name:a,result:b})=>`${a}: ${b.reason?.message??b.reason}`),`publish('${a}') failed for ${g.length} of ${f.length} subscribed queue(s)`)}async send(...a){let b=h.o(a);return await this.createJob(b)}async sendAfter(a,b,c,d){(c=c?{...c}:{}).startAfter=d;let e=h.o([a,b,c]);return await this.createJob(e)}async sendThrottled(a,b,c,d,e){(c=c?{...c}:{}).singletonSeconds=d,c.singletonNextSlot=!1,c.singletonKey=e;let f=h.o([a,b,c]);return await this.createJob(f)}async sendDebounced(a,b,c,d,e){(c=c?{...c}:{}).singletonSeconds=d,c.singletonNextSlot=!0,c.singletonKey=e;let f=h.o([a,b,c]);return await this.createJob(f)}#ap(a,b,c){let{id:d=null,priority:e,startAfter:f,singletonKey:g=null,singletonSeconds:h,expireInSeconds:i,deleteAfterSeconds:j,retentionSeconds:k,retryLimit:l,retryDelay:m,retryBackoff:n,retryDelayMax:o,heartbeatSeconds:p,group:q,deadLetter:r=null}=c;return{id:d,name:a,data:b,priority:e,startAfter:f,singletonKey:g,singletonSeconds:h,singletonOffset:0,groupId:q?.id??null,groupTier:q?.tier??null,expireInSeconds:i,deleteAfterSeconds:j,retentionSeconds:k,retryLimit:l,retryDelay:m,retryBackoff:n,retryDelayMax:o,heartbeatSeconds:p,deadLetter:r}}scheduledJobFields(a,b,c={}){let d=h.o([a,b??null,c]);return this.#ap(d.name,d.data??null,d.options??{})}async sendScheduled(a,b){return this.#r.send("send",null,a,async a=>{let{text:c,values:d,data:e}=b(a),{rows:f}=await this.db.executeSql(c,d);if(this.config.__test__enableSpies)for(let a of f){let b=a.id?this.#d.get(a.name):void 0;b?.addJob(a.id,a.name,e.get(a.id)??{},"created")}return f},a=>a.filter(a=>a.id).map(a=>a.id))}async createJob(a){return this.#r.send("send",a.name,1,b=>this.#aq(a,b),a=>a?[a]:null)}async #aq(a,b){let{name:c,data:d=null,options:e={}}=a,{db:f,singletonSeconds:g,singletonNextSlot:h}=e,i={...this.#ap(c,d,e),__traceContext:b},j=f||this.db,{table:l,policy:m,notify:n}=await this.getQueueCache(c);if(m===k.$O.key_strict_fifo&&!i.singletonKey)throw Error(`${k.$O.key_strict_fifo} queues require a singletonKey`);let o=k.YX(this.config.schema,{table:l,name:c,returnId:!0,notify:this.#an(n)}),p=()=>j.executeSql(o,[JSON.stringify([i])]).catch(a=>this.#_(a,[c],!f)),{rows:q}=await p();if(1===q.length){let a=q[0].id;if(this.config.__test__enableSpies){let b=this.#d.get(c);b&&b.addJob(a,c,d||{},"created")}return a}if(h){i.startAfter=this.getDebounceStartAfter(g,this.timekeeper.clockSkew),i.singletonOffset=g;let{rows:a}=await p();if(1===a.length){let b=a[0].id;if(this.config.__test__enableSpies){let a=this.#d.get(c);a&&a.addJob(b,c,d||{},"created")}return b}}return null}#ar(a,b){return{data:a,priority:b.priority,startAfter:b.startAfter,retentionSeconds:b.retentionSeconds,expireInSeconds:b.expireInSeconds,deleteAfterSeconds:b.deleteAfterSeconds,retryLimit:b.retryLimit,retryDelay:b.retryDelay,retryBackoff:b.retryBackoff,retryDelayMax:b.retryDelayMax,deadLetter:b.deadLetter,heartbeatSeconds:b.heartbeatSeconds,groupId:b.group?.id,groupTier:b.group?.tier,id:b.id,singletonKey:b.singletonKey}}async update(...a){let b=h.R(a),{name:c,data:d}=b,e=b.options??{};h.j(c);let f=this.assertDb(e),{table:g,notify:i}=await this.getQueueCache(c),j=e.id?"id":"singletonKey",l=e.match??"newest",m=JSON.stringify(this.#ar(d,e)),n=k.ku(this.config.schema,g,c,j,l,this.#an(i)),{rows:o}=await f.executeSql(n,[m]),p=o.map(a=>a.id);return{jobs:p,updated:p.length}}async upsert(...a){let b=h.R(a,{upsert:!0});return h.j(b.name),this.#r.send("upsert",b.name,a=>a.inserted,a=>this.#as(b,a),a=>a.jobs)}async #as(a,b){let c,{name:d,data:e}=a,f=a.options??{},g=this.assertDb(f),{table:h,policy:i,notify:j}=await this.getQueueCache(d),l=f.id?"id":"singletonKey",m=f.match??"newest";if(i===k.$O.key_strict_fifo&&!f.singletonKey)throw Error(`${k.$O.key_strict_fifo} queues require a singletonKey`);let n=this.#an(j),o=k.ku(this.config.schema,h,d,l,m,n),p=k.YX(this.config.schema,{table:h,name:d,returnId:!0,notify:n,upsertByKey:"singletonKey"===l}),q=this.#ar(e,f),r=JSON.stringify(q),s=JSON.stringify([{...q,__traceContext:b}]),t=()=>this.ensureTransaction(g,async a=>{let{rows:b}=await a.executeSql(o,[r]);if(b.length){let a=b.map(a=>a.id);return{jobs:a,updated:a.length,inserted:0}}let{rows:c}=await a.executeSql(p,[s]);if(c.length){let a=c.map(a=>a.id);return{jobs:a,updated:0,inserted:a.length}}let{rows:d}=await a.executeSql(o,[r]),e=d.map(a=>a.id);return{jobs:e,updated:e.length,inserted:0}}).catch(a=>this.#_(a,[d],!f.db));for(let a=1;;a++)try{c=await t();break}catch(b){if(f.db||b?.code!=="40001"||3===a)throw b}if(c.inserted&&this.config.__test__enableSpies){let a=this.#d.get(d);if(a)for(let b of c.jobs)a.addJob(b,d,e||{},"created")}return c}async insert(a,b,c={}){return(0,d.default)(Array.isArray(b),"jobs argument should be an array"),this.#r.send("insert",a,b.length,d=>this.#at(a,b,c,d))}async #at(a,b,c,d){let f=!0===c.__singletonSlots,g=new Set;for(let a of b){if(null!=a.id){if(g.has(a.id))throw Error(`duplicate job id in insert batch: ${a.id}`);g.add(a.id)}h.$(a)}let{table:i,policy:j,notify:l}=await this.getQueueCache(a);if(j===k.$O.key_strict_fifo){for(let a of b)if(!a.singletonKey)throw Error(`${k.$O.key_strict_fifo} queues require a singletonKey`)}let m=this.config.__test__enableSpies?this.#d.get(a):void 0,n=m?new Map:void 0,o=b.map(a=>{let{blocked:b,blocking:c,pendingDependencies:g,group:i,__singletonSlot:j,...k}=a;return Object.assign(k,{__traceContext:d}),f&&void 0!==j&&Object.assign(k,{__singletonSlot:j}),i&&Object.assign(k,{groupId:i.id,groupTier:i.tier}),"string"==typeof k.startAfter&&(k.startAfter=h.C(k.startAfter)),n&&(k.id??=(0,e.randomUUID)(),n.set(k.id,a.data??{})),k}),p=this.assertDb(c),q=!!m||!!c.returnId,r=k.YX(this.config.schema,{table:i,name:a,returnId:q,notify:this.#an(l),slots:f}),{rows:s}=await p.executeSql(r,[JSON.stringify(o)]).catch(b=>this.#_(b,[a],!c.db));if(s.length){if(m)for(let b of s)m.addJob(b.id,a,n.get(b.id),"created");return s.map(a=>a.id)}return null}async flow(a,b={}){h._(a);let c=new Set(a.map(a=>a.name)),d=1===c.size?a[0].name:null;return this.#r.send("flow",d,a.length,c=>this.#au(a,b,c),a=>Object.values(a))}async #au(a,b,c){let d=a.map(a=>({...a,options:h.o([{name:a.name,data:a.data,options:a.options}]).options})),f={};for(let a of d)f[a.ref]=a.options?.id??(0,e.randomUUID)();let g=new Map(d.map(a=>[a.ref,a])),i=new Map,j=new Set,l=[];for(let a of d){let b=[...new Set(a.dependsOn??[])];for(let c of(i.set(a.ref,b.length),b)){let b=g.get(c);j.add(c),l.push({child_name:a.name,child_id:f[a.ref],parent_name:b.name,parent_id:f[c]})}}let m=new Map;for(let a of d){let b=m.get(a.name)||[];b.push(a),m.set(a.name,b)}let n=[];for(let[a,b]of m){let{table:d,notify:e}=await this.getQueueCache(a),g=b.map(b=>{let d=i.get(b.ref)??0;return{id:f[b.ref],name:a,data:b.data??null,priority:b.options?.priority,startAfter:b.options?.startAfter,singletonKey:b.options?.singletonKey??void 0,singletonSeconds:b.options?.singletonSeconds,groupId:b.options?.group?.id??void 0,groupTier:b.options?.group?.tier??void 0,expireInSeconds:b.options?.expireInSeconds,deleteAfterSeconds:b.options?.deleteAfterSeconds,retentionSeconds:b.options?.retentionSeconds,retryLimit:b.options?.retryLimit,retryDelay:b.options?.retryDelay,retryBackoff:b.options?.retryBackoff,retryDelayMax:b.options?.retryDelayMax,heartbeatSeconds:b.options?.heartbeatSeconds,deadLetter:b.options?.deadLetter??void 0,blocked:d>0||void 0,blocking:j.has(b.ref)||void 0,pendingDependencies:d||void 0,__traceContext:c}});n.push(k.ji(this.config.schema,{table:d,name:a},g)),this.#an(e)&&n.push(k.lr(this.config.schema,a))}l.length>0&&n.push(k.Uv(this.config.schema,l));let o=b.db??this.db,p=b.db?n.join(";\n"):k.Lk(n);try{await o.executeSql(p)}catch(a){await this.#_(a,[...m.keys()],!b.db)}return f}getDebounceStartAfter(a,b){let c=1e3*a,d=this.config.clock.now()+b,e=Math.floor(d/c)*c,f=a-Math.floor((d-e)/1e3)||1;return a>1&&f++,f}#av(a){for(let b of M)!1!==a[b]||this.#a.has(b)||(this.#a.add(b),process.emitWarning(`${b}: false is deprecated and now ignored. Jobs are always fetched in priority and creation order. Remove it; it will be rejected in the next major.`,"DeprecationWarning","PGBOSS_DEP_FETCH_SORT"))}async fetch(a,b={}){return b=h.l(a,b),this.#r.receive(a,()=>this.#ae(a,b),a=>this.#s.get(a))}async #ae(a,b,c,d=1){this.#av(b);let e=this.assertDb(b),{table:f,policy:g,notify:h}=await this.getQueueCache(a),i={...b,schema:this.config.schema,table:f,name:a,policy:g,limit:b.batchSize||1,includeTraceContext:this.#r.enabled},j=g!==k.$O.key_strict_fifo&&!b.db&&(null!=b.groupConcurrency||(b.ignoreGroups?.length??0)>0)?await this.#aw(e,i,c):await this.#ax(e,k.Ag(i,this.config.noSkipLocked));if(null!=b.groupConcurrency&&j.some(a=>a.groupId)){let g="number"==typeof b.groupConcurrency?{default:b.groupConcurrency}:b.groupConcurrency,{rows:i}=await e.executeSql(k.Pl(this.config.schema,f),[a,j.map(a=>a.groupId).filter(Boolean)]),l=new Map(i.map(a=>[a.group_id,Number(a.count)])),m=[];for(let a of[...j].reverse()){let b=l.get(a.groupId)??0;b>(g.tiers?.[a.groupTier]??g.default)&&(m.push(a.id),l.set(a.groupId,b-1))}if(m.length>0){let f=await this.#ay(a,m,e);if(j=j.filter(a=>!f.has(a.id)),0===j.length&&d<3&&!b.db)return await (0,n.W)(50*Math.random()),this.#ae(a,b,c,d+1);f.size>0&&(this.#an(h)&&await e.executeSql(k.lr(this.config.schema,a)),b.db||this.notifyQueue(a))}}for(let a of j){let b="string"==typeof a.__traceContext?JSON.parse(a.__traceContext):a.__traceContext;delete a.__traceContext,b&&this.#s.set(a,b)}return this.#az(j)}async #ax(a,b){try{let c=await a.executeSql(b.text,b.values);return c?.rows||[]}catch(a){if(a?.code!=="23505")throw a;return[]}}async #aw(a,b,c){let{limit:d}=b,e=!0===this.config.noSkipLocked,f=Math.max(500,4*d),g=await this.#ax(a,k.lh(b,e,f)),h=g[0]&&{...g[0]},i=w(g,["__locked","__read","__filtered","__index_ready"]);if(!h||h.__locked>=d||h.__read<f)return i;let j={...b,limit:d-i.length},l={};if(c){let a=new Map(this.#k.get(b.name));for(let b of i)b.groupId&&a.set(b.groupId,(a.get(b.groupId)??0)+1);j.ignoreGroups=[...a].filter(([,a])=>a>=c.maxLimit).map(([a])=>a),l={localMaxLimit:c.maxLimit,localActive:Object.fromEntries(a)}}try{return i.concat(await this.#aA(a,j,h,l))}catch(a){if(!i.length)throw a;try{this.emit(L.error,{...a,message:a.message,stack:a.stack,queue:b.name})}catch{}return i}}async #aA(a,b,c,d){let{name:e}=b,f=!0===this.config.noSkipLocked,g=this.config.clock.now(),h=c.__filtered>0&&!0===c.__index_ready,i=function({name:a,minPriority:b,maxPriority:c,ignoreStartAfter:d}){return[a,b??"",c??"",+!!d].join("|")}(b),j=g-(this.#c.get(i)??-1/0)>=6e4;if(!h||j){this.#c.set(i,g);let c=await this.#ax(a,k.Ag(b,f));return c.some(a=>null==a.groupId)&&this.#c.delete(i),c}let l=this.#b.get(e)??null,m=await this.#ax(a,k.tO(b,f,{cursor:l,maxGroups:50,maxVisits:500,...d})),n=m[0]?.__cursor;return null!=n&&this.#b.set(e,n),w(m,["__cursor"])}async #ay(a,b,c){try{return await this.restore(a,b,{db:c}),new Set(b)}catch(a){if(a?.code!=="23505")throw a}let d=new Set;if(1===b.length)return d;for(let e of b)try{await this.restore(a,e,{db:c}),d.add(e)}catch(a){if(a?.code==="25P02")break;if(a?.code!=="23505")throw a}return d}mapAttemptArg(a,b){(0,d.default)(a,`${b}() requires an id`);let c=Array.isArray(a)?a:[a];return((0,d.default)(c.length,`${b}() requires an id`),c.every(a=>"string"==typeof a))?{ids:c}:((0,d.default)(c.every(a=>a&&"object"==typeof a&&"string"==typeof a.id&&Number.isInteger(a.retryCount)&&a.retryCount>=0),`${b}() requires either ids or jobs with an id and an integer retryCount, not a mix`),{ids:c.map(a=>a.id),attempts:c.map(a=>a.retryCount)})}mapCompletionIdArg(a,b){let c=`${b}() requires an id`;(0,d.default)(a,c);let e=Array.isArray(a)?a:[a];return(0,d.default)(e.length,c),e}mapCompletionDataArg(a){if(null==a||"function"==typeof a)return null;let b=(0,g.f)("object"!=typeof a||Array.isArray(a)?{value:a}:a);return"object"!=typeof b||Array.isArray(b)?{value:b}:b}mapCommandResponse(a,b){return{jobs:a,requested:a.length,affected:b&&b.rows?parseInt(b.rows[0].count):0,settled:b?.rows?.[0]?.ids}}async complete(a,b,c,d={}){h.j(a);let e=this.assertDb(d),{ids:f,attempts:g}=this.mapAttemptArg(b,"complete"),i=g??this.#Z(d,f);return this.#r.settle("complete",a,f,async()=>{let b,{table:g}=await this.getQueueCache(a),h=this.mapCompletionDataArg(c);if(this.config.noMultiMutationCte)b=await this.completeDistributed(a,f,h,g,e,d.includeQueued,i);else{let c=k.wI(this.config.schema,g,d.includeQueued,!!i),j=await e.executeSql(c,i?[a,f,h,k.rX(f,i)]:[a,f,h]);b=this.mapCommandResponse(f,j)}return this.#Y(d,b),b})}async ensureTransaction(a,b){return a===this.db&&this.db._pgbdb?this.db.withTransaction(b):b(a)}async completeDistributed(a,b,c,d,e,f,g){let h=k.zt(this.config.schema,d,f,!!g),{rows:i}=await e.executeSql(h,g?[a,b,c,k.rX(b,g)]:[a,b,c]);return{jobs:b,requested:b.length,affected:i.length,settled:i.map(a=>a.id)}}async fail(a,b,c,d={}){h.j(a);let e=this.assertDb(d),{ids:f,attempts:g}=this.mapAttemptArg(b,"fail"),i=g??this.#Z(d,f);return this.#r.settle("fail",a,f,async()=>{let b,{table:g}=await this.getQueueCache(a),h=this.mapCompletionDataArg(c);if(this.config.noMultiMutationCte)b=await this.failDistributed(a,f,h,g,e,i);else{let c=k.XI(this.config.schema,g,!!i),d=await e.executeSql(c,i?[a,f,h,k.rX(f,i)]:[a,f,h]);b=this.mapCommandResponse(f,d)}return this.#Y(d,b),b})}async failDistributed(a,b,c,d,e,f){return this.ensureTransaction(e,async e=>{let g=k.Rl(this.config.schema,d,!!f),{rows:h}=await e.executeSql(g.text,f?[a,b,k.rX(b,f)]:[a,b]);if(0===h.length)return{jobs:b,requested:b.length,affected:0,settled:[]};let i=k.hN(this.config.schema,d);await e.executeSql(i.text,[a,h.map(a=>a.id)]);let j=await this.reinsertFailedJobs(e,d,h,c);return{jobs:b,requested:b.length,affected:j,settled:h.map(a=>a.id)}})}async failJobsByTimeoutDistributed(a,b,c){let d=k.ZR(this.config.schema,a,b,c);return this.expireJobsDistributed(a,d,{value:{message:"job timed out"}})}async failJobsByHeartbeatDistributed(a,b,c){let d=k.Ch(this.config.schema,a,b,c);return this.expireJobsDistributed(a,d,{value:{message:"job heartbeat timeout"}})}async resolveFlowJobsDistributed(a,b){let c=k.x5(this.config.schema,a,b,this.config.noSkipLocked);return this.ensureTransaction(this.db,async a=>{let{rows:b}=await a.executeSql(c.text,c.values);if(0===b.length)return 0;let d=new Map;for(let a of b){let b=d.get(a.name)||[];b.push(a.id),d.set(a.name,b)}let e=k.v0(this.config.schema),f=k.o4(this.config.schema);for(let[b,c]of d)await a.executeSql(e,[b,c]),await a.executeSql(f,[b,c]);return b.length})}async expireJobsDistributed(a,b,c){return this.ensureTransaction(this.db,async d=>{let{rows:e}=await d.executeSql(b.text,[]);if(0===e.length)return 0;let f=k.wY(this.config.schema,a);return await d.executeSql(f.text,[e.map(a=>a.name),e.map(a=>a.id)]),this.reinsertFailedJobs(d,a,e,c)})}async reinsertFailedJobs(a,b,c,d,e,f=!1){let g=k.is(this.config.schema,b),h=k.He(this.config.schema),i=0;for(let b of c){let c=e?e.get(b.id)??null:d,j=Number(b.retry_count),k=Number(b.retry_limit),l=Number(b.retry_delay),m=null!=b.retry_delay_max?Number(b.retry_delay_max):null,n=b.started_on_text??b.started_on,o=b.singleton_on_text??b.singleton_on,p=b.created_on_text??b.created_on,q=b.keep_until_text??b.keep_until,r=b.start_after_text??b.start_after,s=b.source_created_on_text??b.source_created_on,t=v(b.data),u=v(c),w=v(b.source_output),x=v(b.trace_context),y=!f&&j<k,z=!1;if(y){let c=r;if(b.retry_backoff){let a=Math.min(16,j+1),b=Math.max(l,1)*(Math.pow(2,a)/2+Math.pow(2,a)/2*Math.random()),d=null!=m?Math.min(m,b):b;c=new Date(this.config.clock.now()+1e3*d)}else c=new Date(this.config.clock.now()+1e3*l);let{rows:d}=await a.executeSql(g,[b.id,b.name,b.priority,t,"retry",b.retry_limit,b.retry_count,b.retry_delay,b.retry_backoff,b.retry_delay_max,c,n,b.singleton_key,o,b.group_id,b.group_tier,b.expire_seconds,b.deletion_seconds,p,null,q,b.policy,u,b.dead_letter,null,b.heartbeat_seconds,b.blocked,b.blocking,b.pending_dependencies,b.source_name,b.source_id,s,b.source_retry_count,w,b.source_root_id,x,r]);z=d.length>0}!z&&(await a.executeSql(g,[b.id,b.name,b.priority,t,"failed",b.retry_limit,b.retry_count,b.retry_delay,b.retry_backoff,b.retry_delay_max,r,n,b.singleton_key,o,b.group_id,b.group_tier,b.expire_seconds,b.deletion_seconds,p,new Date(this.config.clock.now()),q,b.policy,u,b.dead_letter,null,b.heartbeat_seconds,b.blocked,b.blocking,b.pending_dependencies,b.source_name,b.source_id,s,b.source_retry_count,w,b.source_root_id,x,r]),b.dead_letter&&await a.executeSql(h,[b.dead_letter,t,u,b.name,b.id,p,b.retry_count,b.singleton_key,b.priority,b.group_id,b.group_tier,b.source_root_id,x])),i++}return i}async deleteJob(a,b,c={}){h.j(a);let d=this.assertDb(c),{ids:e,attempts:f}=this.mapAttemptArg(b,"deleteJob"),g=f??this.#Z(c,e);return this.#r.settle("delete",a,e,async()=>{let{table:b}=await this.getQueueCache(a),f=k.we(this.config.schema,b,!!g),h=await d.executeSql(f,g?[a,e,k.rX(e,g)]:[a,e]);await this.#aB(c,a,h,!0);let i=this.mapCommandResponse(e,h);return this.#Y(c,i),i})}#aC(a){let{destination:b,sourceName:c,data:e,createdBefore:f,ids:g}=a;return void 0!==b&&h.j(b),void 0!==c&&h.j(c),void 0!==e&&(0,d.default)(null!==e&&"object"==typeof e&&!Array.isArray(e),"data must be an object"),void 0!==f&&(0,d.default)(f instanceof Date&&!Number.isNaN(f.getTime()),"createdBefore must be a valid Date"),void 0!==g&&(0,d.default)(Array.isArray(g)&&g.length>0&&g.every(a=>"string"==typeof a),"ids must be a non-empty array of strings"),[b??null,c??null,void 0!==e?JSON.stringify(e):null,f??null,g??null]}async redrive(a,b={}){h.j(a);let{limit:c=1e3}=b,e=this.#aC(b);(0,d.default)(Number.isInteger(c)&&c>=1,"limit must be an integer >= 1");let f=this.assertDb(b),{table:g}=await this.getQueueCache(a);if(this.config.noMultiMutationCte)return this.ensureTransaction(f,async b=>{let{rows:d}=await b.executeSql(k.JM(this.config.schema,g),[a,...e,c]);if(0===d.length)return 0;let f=d.map(a=>a.id),h=d.map(a=>a.new_id),{rows:i}=await b.executeSql(k.T2(this.config.schema,g),[f,e[0],h,a]),j=new Set(i.map(a=>a.id)),l=f.filter((a,b)=>j.has(h[b])),m=f.filter((a,b)=>!j.has(h[b]));if(l.length){let c=h.filter(a=>j.has(a));await b.executeSql(k.rZ(this.config.schema,g),[l,e[0],c,a]),await b.executeSql(k.wY(this.config.schema,g).text,[l.map(()=>a),l])}return m.length&&await b.executeSql(k.p1(this.config.schema,g),[m,e[0],a]),l.length});let i=k.cP(this.config.schema,g),j=await f.executeSql(i,[a,...e,c]);return Number(j.rows[0].moved)}async previewRedrive(a,b={}){h.j(a);let c=h.x("previewRedrive",b.limit),d=this.#aC(b),e=this.assertDb(b),{table:f}=await this.getQueueCache(a),g=k.r5(this.config.schema,f),{rows:i}=await e.executeSql(g,[a,...d,c]),j=new Map,l=0;for(let a of i)null===a.destination?l++:j.set(a.destination,(j.get(a.destination)??0)+1);let m=[...j].map(([a,b])=>({name:a,count:b}));return m.sort((a,b)=>b.count-a.count||a.name.localeCompare(b.name)),{total:i.length,destinations:m,unroutable:l}}async cancel(a,b,c={}){h.j(a);let d=this.assertDb(c),{ids:e,attempts:f}=this.mapAttemptArg(b,"cancel"),g=f??this.#Z(c,e);return this.#r.settle("cancel",a,e,async()=>{let{table:b}=await this.getQueueCache(a),f=k.wz(this.config.schema,b,!!g),h=await d.executeSql(f,g?[a,e,k.rX(e,g)]:[a,e]),i=this.mapCommandResponse(e,h);return this.#Y(c,i),i})}async resume(a,b,c={}){h.j(a);let d=this.assertDb(c),e=this.mapCompletionIdArg(b,"resume"),{table:f}=await this.getQueueCache(a),g=k.MB(this.config.schema,f),i=await d.executeSql(g,[a,e]);return await this.#aB(c,a,i,!1),this.mapCommandResponse(e,i)}async #aB(a,b,c,d){let e=Number(c?.rows?.[0]?.retained??0);if(e>0&&!a.db)try{await this.db.executeSql(k.uO(this.config.schema),[b,e,d?e:0])}catch(a){this.emit(L.error,a)}}async restore(a,b,c={}){h.j(a);let d=this.assertDb(c),e=this.mapCompletionIdArg(b,"restore"),{table:f}=await this.getQueueCache(a),g=k.xb(this.config.schema,f);await d.executeSql(g,[a,e])}async retry(a,b,c={}){h.j(a);let d=c.db||this.db,e=this.mapCompletionIdArg(b,"retry"),{table:f}=await this.getQueueCache(a),g=k.mL(this.config.schema,f),i=await d.executeSql(g,[a,e]);return this.mapCommandResponse(e,i)}async touch(a,b,c={}){h.j(a);let d=this.assertDb(c),{ids:e,attempts:f}=this.mapAttemptArg(b,"touch"),{table:g}=await this.getQueueCache(a),i=k.Lj(this.config.schema,g,!!f),j=await d.executeSql(i,f?[a,e,k.rX(e,f)]:[a,e]);return this.mapCommandResponse(e,j)}async createQueue(a,b={}){b=h.W(b),a=a||b.name,h.j(a);let c=b.policy||k.$O.standard;(0,d.default)(c in k.$O,`${c} is not a valid queue policy`),h.Q(b),b.deadLetter&&(h.j(b.deadLetter),(0,d.notStrictEqual)(a,b.deadLetter,"deadLetter cannot be itself"),await this.getQueueCache(b.deadLetter));let e=k.$q(this.config.schema,a,{...b,policy:c},this.config.noAdvisoryLocks);await this.db.executeSql(e),await this.#ab(a)}async getBlockedKeys(a,b={}){h.j(a);let c=h.x("getBlockedKeys",b.limit),{after:d}=b;h.q("getBlockedKeys",d);let{table:e,policy:f}=await this.getQueueCache(a);if(f!==k.$O.key_strict_fifo)throw Error(`getBlockedKeys is only available for ${k.$O.key_strict_fifo} queues`);let g=k.oT(this.config.schema,e,void 0!==d),{rows:i}=await this.db.executeSql(g,void 0!==d?[a,d,c]:[a,c]);return i.map(a=>a.singletonKey)}async getQueues(a,b,c){if(a=Array.isArray(a)?a:"string"==typeof a?[a]:void 0)for(let b of a)h.j(b);let d=k.es(this.config.schema,a,b,c),{rows:e}=await this.db.executeSql(d.text,d.values);if("cockroachdb"===this.config.backend)for(let a of e)for(let b of I)void 0!==a[b]&&null!==a[b]&&(a[b]=Number(a[b]));for(let a of e)a.waitBins=u(a.waitBins),a.runBins=u(a.runBins);return e}async updateQueue(a,b={}){if(h.j(a),b=h.W(b),(0,d.default)(Object.keys(b).length>0,"no properties found to update"),"policy"in b)throw Error("queue policy cannot be changed after creation");if("partition"in b)throw Error("queue partitioning cannot be changed after creation");h.Q(b);let{deadLetter:c}=b;null!=c&&(h.j(c),(0,d.notStrictEqual)(a,c,"deadLetter cannot be itself"));let e=k.Ds(this.config.schema);await this.db.executeSql(e,[a,b]),await this.#ab(a)}async pauseQueue(a){h.j(a);let{rows:b}=await this.db.executeSql(k.KP(this.config.schema),[a]);if(!b.length)throw Object.assign(Error(`Queue ${a} does not exist`),{code:z})}async resumeQueue(a){h.j(a);let{rows:b}=await this.db.executeSql(k.Sn(this.config.schema),[a]);if(!b.length)throw Object.assign(Error(`Queue ${a} does not exist`),{code:z});this.#an(b[0].notify)&&await this.db.executeSql(k.lr(this.config.schema,a)),this.notifyQueue(a)}async getQueue(a){return(await this.getQueues([a]))[0]||null}async deleteQueue(a){let b;h.j(a);try{b=await this.getQueueCache(a)}catch{return}if(!b.partition){let{rows:[c]}=await this.db.executeSql(k.Z0(this.config.schema),[a]);if(c)throw Error("queue"===c.kind?`Queue ${a} was not deleted: queue ${c.name} uses it as its dead letter queue`:`Queue ${a} was not deleted: jobs in queue ${c.name} name it as their dead letter queue`);await this.#aD(a,c=>k.La(this.config.schema,b.table,a,c))}let c=k.AO(this.config.schema,a,this.config.noAdvisoryLocks,!this.config.noTablePartitioning);for(let b=1;;b++)try{await this.db.executeSql(c);break}catch(c){if(c?.code!==k.G8.lockNotAvailable)throw c;if(12===b)throw Error(`Queue ${a} was not deleted: its tables stayed locked through ${b} tries`,{cause:c});await (0,n.W)(Math.min(25*2**(b-1),400)*(.5+Math.random()/2))}this.#$(a)}async #aD(a,b){let c,d=this.config.__test__walk_batch_size,e=0,f=0;try{for(;;){let{rows:a}=await this.db.executeSql(b({after:c,batchSize:d,backend:this.config.backend}));if(e+=Number(a[0].deleted),f+=Number(a[0].deletedRetained),!a[0].walkCursor)return e;c=a[0].walkCursor}}finally{if(e)try{await this.db.executeSql(k.uO(this.config.schema),[a,f,e])}catch(a){this.emit(L.error,a)}}}async deleteQueuedJobs(a){h.j(a);let{table:b}=await this.getQueueCache(a);return this.#aD(a,c=>k.KZ(this.config.schema,b,a,c))}async deleteStoredJobs(a){h.j(a);let{table:b}=await this.getQueueCache(a);return this.#aD(a,c=>k.dp(this.config.schema,b,a,c))}async deleteAllJobs(a){if(!a){let a=k.DR(this.config.schema,k.Zb);return await this.db.executeSql(a),await this.db.executeSql(k.rs(this.config.schema)),null}h.j(a);let{table:b,partition:c}=await this.getQueueCache(a);if(c){let c=k.DR(this.config.schema,b);return await this.db.executeSql(c),await this.db.executeSql(k.rs(this.config.schema,!0),[a]),null}return this.#aD(a,c=>k.La(this.config.schema,b,a,c))}async getQueueStats(a,b={}){h.j(a),(0,d.default)(void 0===b.percentiles||Array.isArray(b.percentiles)&&b.percentiles.length>0&&b.percentiles.every(a=>"number"==typeof a&&a>=1&&a<=100),"getQueueStats: percentiles must be a non-empty array of percents from 1 to 100, such as [50, 95]");let c=b.percentiles&&[...new Set(b.percentiles)],e="cockroachdb"===this.config.backend,f=(b,d=!1)=>{let f={name:a,deferredCount:0,queuedCount:0,readyCount:0,activeCount:0,failedCount:0,totalCount:0,completedDelta:null,failedDelta:null,createdDelta:null,deltaSeconds:null,deltaOn:null,waitBins:null,runBins:null,readyOldestSeconds:null,capturedOn:b?.capturedOn??new Date(this.config.clock.now())};for(let a of d?[...J,...K]:J){let c=b?.[a];null!=c&&(f[a]=e?Number(c):c)}return d&&b?.deltaOn!=null&&(f.deltaOn=b.deltaOn),d&&(f.waitBins=u(b?.waitBins),f.runBins=u(b?.runBins),b?.readyOldestSeconds!=null&&(f.readyOldestSeconds=Number(b.readyOldestSeconds))),c&&(f.percentiles=c.map(a=>({p:a,waitSeconds:(0,l.f)(f.waitBins,a),runSeconds:(0,l.f)(f.runBins,a)}))),f};if(this.config.persistQueueStats){await this.getQueueCache(a);let{from:c=null,to:e=null,limit:g=1e3,bucketSeconds:h,maxDataPoints:i,aggregate:j="max"}=b;if((0,d.default)(Number.isInteger(g)&&g>=1&&g<=1e5,"getQueueStats: limit must be an integer between 1 and 100000"),void 0!==h||void 0!==i){(0,d.default)("max"===j||"min"===j||"avg"===j,"getQueueStats: aggregate must be 'max', 'min', or 'avg'");let b=void 0!==h?"bucket":"auto",l=h??i;(0,d.default)(Number.isInteger(l)&&l>=1,`getQueueStats: ${"bucket"===b?"bucketSeconds":"maxDataPoints"} must be a positive integer`);let m=k.LZ(this.config.schema,j,b),{rows:n}=await this.db.executeSql(m,[a,c,e,g,l]);return n.map(a=>f(a,!0))}let l=k.wE(this.config.schema),{rows:m}=await this.db.executeSql(l,[a,c,e,g]);return m.map(a=>f(a,!0))}let g=k.lL(this.config.schema),{rows:i}=await this.db.executeSql(g,[a]),j=i.at(0);if(!j)throw Error(`Queue ${a} does not exist`);let m=(b.force?60:Math.max(3600,this.config.monitorIntervalSeconds??0,this.config.superviseIntervalSeconds??0))*1e3,n=null==j.cacheAgeMs?1/0:Number(j.cacheAgeMs);if(!0===j.monitorBackoff&&null!=j.capturedOn||n<=m)return[f(j)];let o=k._n(this.config.schema,j.table,a,{noAdvisoryLocks:this.config.noAdvisoryLocks,firstCapture:null==j.capturedOn}),{rows:p}=await this.db.executeSql(o);return[f(p.at(0)??j)]}async getJobById(a,b,c={}){h.j(a);let d=this.assertDb(c),{table:e}=await this.getQueueCache(a),f=k.j$(this.config.schema,e),g=await d.executeSql(f,[a,b]);return g?.rows?.length===1?this.#az(g.rows)[0]:null}async findJobs(a,b={}){h.j(a);let{id:c,key:e,data:f,queued:g=!1,after:i}=b,j=h.x("findJobs",b.limit);h.q("findJobs",i,!0);let l=this.assertDb(b),{table:m}=await this.getQueueCache(a),n=k.ZL(this.config.schema,m,{byId:void 0!==c,byKey:void 0!==e,byData:void 0!==f,queued:g,after:void 0!==i}),o=[a];if(void 0!==c&&o.push(c),void 0!==e&&o.push(e),void 0!==f&&o.push(JSON.stringify(f)),void 0!==i){let{rows:[b]}=await l.executeSql(k.jw(this.config.schema,m),[a,i]);(0,d.default)(b,"findJobs: after names a row that no longer exists"),o.push(b.createdOn,i)}o.push(j);let p=await l.executeSql(n,o);return this.#az(p?.rows||[])}#az(a){if("cockroachdb"!==this.config.backend)return a;for(let b of a)for(let a of H)void 0!==b[a]&&null!==b[a]&&(b[a]=Number(b[a]));return a}async getDependencies(a,b,c={}){h.j(a);let d=h.x("getDependencies",c.limit),{after:e}=c;h.u("getDependencies",e,["name","id"],"id");let f=this.assertDb(c),g=k.ai(this.config.schema,void 0!==e),{rows:i}=await f.executeSql(g,e?[a,b,e.name,e.id,d]:[a,b,d]);return i.map(a=>({name:a.parentName,id:a.parentId}))}async getDependents(a,b,c={}){h.j(a);let d=h.x("getDependents",c.limit),{after:e}=c;h.u("getDependents",e,["name","id"],"id");let f=this.assertDb(c),g=k.II(this.config.schema,void 0!==e),{rows:i}=await f.executeSql(g,e?[a,b,e.name,e.id,d]:[a,b,d]);return i.map(a=>({name:a.childName,id:a.childId}))}assertDb(a){return a.db?a.db:(this.db._pgbdb&&(0,d.default)(this.db.opened,"Database not opened. Call start() before using pg-boss, or again after stop()."),this.db)}}a.s(["f",0,N]),c()}catch(a){c(a)}},!1)},28433,a=>{var b=a.i(57328),c=a.i(73123),d=a.i(72940);function e(a,b){return a.replace(/\.job\b/g,`.${b}`).replace(/\bjob_i(\d+)/g,`${b}_i$1`)}function f(a){return"job_common"===a||/^j[0-9a-f]{56}$/.test(a)}function g(a,b,d,e){return b.unshift(c.eV(a,d)),b.push(c.Of(a,d)),c.b2(a,b,void 0,e)}let h={26:a=>`
    CREATE OR REPLACE FUNCTION ${a}.create_queue(queue_name text, options jsonb)
    RETURNS VOID AS
    $$
    DECLARE
      tablename varchar := CASE WHEN options->>'partition' = 'true'
                            THEN 'j' || encode(sha224(queue_name::bytea), 'hex')
                            ELSE 'job_common'
                            END;
      queue_created_on timestamptz;
    BEGIN

      WITH q as (
        INSERT INTO ${a}.queue (
          name,
          policy,
          retry_limit,
          retry_delay,
          retry_backoff,
          retry_delay_max,
          expire_seconds,
          retention_seconds,
          deletion_seconds,
          warning_queued,
          dead_letter,
          partition,
          table_name
        )
        VALUES (
          queue_name,
          options->>'policy',
          COALESCE((options->>'retryLimit')::int, 2),
          COALESCE((options->>'retryDelay')::int, 0),
          COALESCE((options->>'retryBackoff')::bool, false),
          (options->>'retryDelayMax')::int,
          COALESCE((options->>'expireInSeconds')::int, 900),
          COALESCE((options->>'retentionSeconds')::int, 1209600),
          COALESCE((options->>'deleteAfterSeconds')::int, 604800),
          COALESCE((options->>'warningQueueSize')::int, 0),
          options->>'deadLetter',
          COALESCE((options->>'partition')::bool, false),
          tablename
        )
        ON CONFLICT DO NOTHING
        RETURNING created_on
      )
      SELECT created_on into queue_created_on from q;

      IF queue_created_on IS NULL OR options->>'partition' IS DISTINCT FROM 'true' THEN
        RETURN;
      END IF;

      EXECUTE format('CREATE TABLE ${a}.%I (LIKE ${a}.job INCLUDING DEFAULTS)', tablename);

      EXECUTE format('ALTER TABLE ${a}.%1$I ADD PRIMARY KEY (name, id)', tablename);
      EXECUTE format('ALTER TABLE ${a}.%1$I ADD CONSTRAINT q_fkey FOREIGN KEY (name) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED', tablename);
      EXECUTE format('ALTER TABLE ${a}.%1$I ADD CONSTRAINT dlq_fkey FOREIGN KEY (dead_letter) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED', tablename);

      EXECUTE format('CREATE INDEX %1$s_i5 ON ${a}.%1$I (name, start_after) INCLUDE (priority, created_on, id) WHERE state < ''active''', tablename);
      EXECUTE format('CREATE UNIQUE INDEX %1$s_i4 ON ${a}.%1$I (name, singleton_on, COALESCE(singleton_key, '''')) WHERE state <> ''cancelled'' AND singleton_on IS NOT NULL', tablename);

      IF options->>'policy' = 'short' THEN
        EXECUTE format('CREATE UNIQUE INDEX %1$s_i1 ON ${a}.%1$I (name, COALESCE(singleton_key, '''')) WHERE state = ''created'' AND policy = ''short''', tablename);
      ELSIF options->>'policy' = 'singleton' THEN
        EXECUTE format('CREATE UNIQUE INDEX %1$s_i2 ON ${a}.%1$I (name, COALESCE(singleton_key, '''')) WHERE state = ''active'' AND policy = ''singleton''', tablename);
      ELSIF options->>'policy' = 'stately' THEN
        EXECUTE format('CREATE UNIQUE INDEX %1$s_i3 ON ${a}.%1$I (name, state, COALESCE(singleton_key, '''')) WHERE state <= ''active'' AND policy = ''stately''', tablename);
      ELSIF options->>'policy' = 'exclusive' THEN
        EXECUTE format('CREATE UNIQUE INDEX %1$s_i6 ON ${a}.%1$I (name, COALESCE(singleton_key, '''')) WHERE state <= ''active'' AND policy = ''exclusive''', tablename);
      END IF;

      EXECUTE format('ALTER TABLE ${a}.%I ADD CONSTRAINT cjc CHECK (name=%L)', tablename, queue_name);
      EXECUTE format('ALTER TABLE ${a}.job ATTACH PARTITION ${a}.%I FOR VALUES IN (%L)', tablename, queue_name);
    END;
    $$
    LANGUAGE plpgsql;
  `,27:a=>`
    CREATE OR REPLACE FUNCTION ${a}.create_queue(queue_name text, options jsonb)
    RETURNS VOID AS
    $$
    DECLARE
      tablename varchar := CASE WHEN options->>'partition' = 'true'
                            THEN 'j' || encode(sha224(queue_name::bytea), 'hex')
                            ELSE 'job_common'
                            END;
      queue_created_on timestamptz;
    BEGIN

      WITH q as (
        INSERT INTO ${a}.queue (
          name,
          policy,
          retry_limit,
          retry_delay,
          retry_backoff,
          retry_delay_max,
          expire_seconds,
          retention_seconds,
          deletion_seconds,
          warning_queued,
          dead_letter,
          partition,
          table_name
        )
        VALUES (
          queue_name,
          options->>'policy',
          COALESCE((options->>'retryLimit')::int, 2),
          COALESCE((options->>'retryDelay')::int, 0),
          COALESCE((options->>'retryBackoff')::bool, false),
          (options->>'retryDelayMax')::int,
          COALESCE((options->>'expireInSeconds')::int, 900),
          COALESCE((options->>'retentionSeconds')::int, 1209600),
          COALESCE((options->>'deleteAfterSeconds')::int, 604800),
          COALESCE((options->>'warningQueueSize')::int, 0),
          options->>'deadLetter',
          COALESCE((options->>'partition')::bool, false),
          tablename
        )
        ON CONFLICT DO NOTHING
        RETURNING created_on
      )
      SELECT created_on into queue_created_on from q;

      IF queue_created_on IS NULL OR options->>'partition' IS DISTINCT FROM 'true' THEN
        RETURN;
      END IF;

      EXECUTE format('CREATE TABLE ${a}.%I (LIKE ${a}.job INCLUDING DEFAULTS)', tablename);

      EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD PRIMARY KEY (name, id)$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT q_fkey FOREIGN KEY (name) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT dlq_fkey FOREIGN KEY (dead_letter) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);

      EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i5 ON ${a}.job (name, start_after) INCLUDE (priority, created_on, id) WHERE state < 'active'$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i4 ON ${a}.job (name, singleton_on, COALESCE(singleton_key, '')) WHERE state <> 'cancelled' AND singleton_on IS NOT NULL$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i7 ON ${a}.job (name, group_id) WHERE state = 'active' AND group_id IS NOT NULL$cmd$, tablename);

      IF options->>'policy' = 'short' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i1 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'created' AND policy = 'short'$cmd$, tablename);
      ELSIF options->>'policy' = 'singleton' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i2 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'active' AND policy = 'singleton'$cmd$, tablename);
      ELSIF options->>'policy' = 'stately' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i3 ON ${a}.job (name, state, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'stately'$cmd$, tablename);
      ELSIF options->>'policy' = 'exclusive' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i6 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'exclusive'$cmd$, tablename);
      END IF;

      EXECUTE format('ALTER TABLE ${a}.%I ADD CONSTRAINT cjc CHECK (name=%L)', tablename, queue_name);
      EXECUTE format('ALTER TABLE ${a}.job ATTACH PARTITION ${a}.%I FOR VALUES IN (%L)', tablename, queue_name);
    END;
    $$
    LANGUAGE plpgsql;
  `,28:a=>`
    CREATE OR REPLACE FUNCTION ${a}.create_queue(queue_name text, options jsonb)
    RETURNS VOID AS
    $$
    DECLARE
      tablename varchar := CASE WHEN options->>'partition' = 'true'
                            THEN 'j' || encode(sha224(queue_name::bytea), 'hex')
                            ELSE 'job_common'
                            END;
      queue_created_on timestamptz;
    BEGIN

      WITH q as (
        INSERT INTO ${a}.queue (
          name,
          policy,
          retry_limit,
          retry_delay,
          retry_backoff,
          retry_delay_max,
          expire_seconds,
          retention_seconds,
          deletion_seconds,
          warning_queued,
          dead_letter,
          partition,
          table_name
        )
        VALUES (
          queue_name,
          options->>'policy',
          COALESCE((options->>'retryLimit')::int, 2),
          COALESCE((options->>'retryDelay')::int, 0),
          COALESCE((options->>'retryBackoff')::bool, false),
          (options->>'retryDelayMax')::int,
          COALESCE((options->>'expireInSeconds')::int, 900),
          COALESCE((options->>'retentionSeconds')::int, 1209600),
          COALESCE((options->>'deleteAfterSeconds')::int, 604800),
          COALESCE((options->>'warningQueueSize')::int, 0),
          options->>'deadLetter',
          COALESCE((options->>'partition')::bool, false),
          tablename
        )
        ON CONFLICT DO NOTHING
        RETURNING created_on
      )
      SELECT created_on into queue_created_on from q;

      IF queue_created_on IS NULL OR options->>'partition' IS DISTINCT FROM 'true' THEN
        RETURN;
      END IF;

      EXECUTE format('CREATE TABLE ${a}.%I (LIKE ${a}.job INCLUDING DEFAULTS)', tablename);

      EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD PRIMARY KEY (name, id)$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT q_fkey FOREIGN KEY (name) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT dlq_fkey FOREIGN KEY (dead_letter) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);

      EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i5 ON ${a}.job (name, start_after) INCLUDE (priority, created_on, id) WHERE state < 'active'$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i4 ON ${a}.job (name, singleton_on, COALESCE(singleton_key, '')) WHERE state <> 'cancelled' AND singleton_on IS NOT NULL$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i7 ON ${a}.job (name, group_id) WHERE state = 'active' AND group_id IS NOT NULL$cmd$, tablename);

      IF options->>'policy' = 'short' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i1 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'created' AND policy = 'short'$cmd$, tablename);
      ELSIF options->>'policy' = 'singleton' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i2 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'active' AND policy = 'singleton'$cmd$, tablename);
      ELSIF options->>'policy' = 'stately' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i3 ON ${a}.job (name, state, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'stately'$cmd$, tablename);
      ELSIF options->>'policy' = 'exclusive' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i6 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'exclusive'$cmd$, tablename);
      ELSIF options->>'policy' = 'key_strict_fifo' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i8 ON ${a}.job (name, singleton_key) WHERE state IN ('active', 'retry', 'failed') AND policy = 'key_strict_fifo'$cmd$, tablename);
        EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT job_key_strict_fifo_singleton_key_check CHECK (NOT (policy = 'key_strict_fifo' AND singleton_key IS NULL))$cmd$, tablename);
      END IF;

      EXECUTE format('ALTER TABLE ${a}.%I ADD CONSTRAINT cjc CHECK (name=%L)', tablename, queue_name);
      EXECUTE format('ALTER TABLE ${a}.job ATTACH PARTITION ${a}.%I FOR VALUES IN (%L)', tablename, queue_name);
    END;
    $$
    LANGUAGE plpgsql;
  `,30:a=>`
    CREATE OR REPLACE FUNCTION ${a}.create_queue(queue_name text, options jsonb)
    RETURNS VOID AS
    $$
    DECLARE
      tablename varchar := CASE WHEN options->>'partition' = 'true'
                            THEN 'j' || encode(sha224(queue_name::bytea), 'hex')
                            ELSE 'job_common'
                            END;
      queue_created_on timestamptz;
    BEGIN

      WITH q as (
        INSERT INTO ${a}.queue (
          name,
          policy,
          retry_limit,
          retry_delay,
          retry_backoff,
          retry_delay_max,
          expire_seconds,
          retention_seconds,
          deletion_seconds,
          warning_queued,
          dead_letter,
          partition,
          table_name,
          heartbeat_seconds
        )
        VALUES (
          queue_name,
          options->>'policy',
          COALESCE((options->>'retryLimit')::int, 2),
          COALESCE((options->>'retryDelay')::int, 0),
          COALESCE((options->>'retryBackoff')::bool, false),
          (options->>'retryDelayMax')::int,
          COALESCE((options->>'expireInSeconds')::int, 900),
          COALESCE((options->>'retentionSeconds')::int, 1209600),
          COALESCE((options->>'deleteAfterSeconds')::int, 604800),
          COALESCE((options->>'warningQueueSize')::int, 0),
          options->>'deadLetter',
          COALESCE((options->>'partition')::bool, false),
          tablename,
          (options->>'heartbeatSeconds')::int
        )
        ON CONFLICT DO NOTHING
        RETURNING created_on
      )
      SELECT created_on into queue_created_on from q;

      IF queue_created_on IS NULL OR options->>'partition' IS DISTINCT FROM 'true' THEN
        RETURN;
      END IF;

      EXECUTE format('CREATE TABLE ${a}.%I (LIKE ${a}.job INCLUDING DEFAULTS)', tablename);

      EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD PRIMARY KEY (name, id)$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT q_fkey FOREIGN KEY (name) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT dlq_fkey FOREIGN KEY (dead_letter) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);

      EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i5 ON ${a}.job (name, start_after) INCLUDE (priority, created_on, id) WHERE state < 'active'$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i4 ON ${a}.job (name, singleton_on, COALESCE(singleton_key, '')) WHERE state <> 'cancelled' AND singleton_on IS NOT NULL$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i7 ON ${a}.job (name, group_id) WHERE state = 'active' AND group_id IS NOT NULL$cmd$, tablename);

      IF options->>'policy' = 'short' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i1 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'created' AND policy = 'short'$cmd$, tablename);
      ELSIF options->>'policy' = 'singleton' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i2 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'active' AND policy = 'singleton'$cmd$, tablename);
      ELSIF options->>'policy' = 'stately' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i3 ON ${a}.job (name, state, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'stately'$cmd$, tablename);
      ELSIF options->>'policy' = 'exclusive' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i6 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'exclusive'$cmd$, tablename);
      ELSIF options->>'policy' = 'key_strict_fifo' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i8 ON ${a}.job (name, singleton_key) WHERE state IN ('active', 'retry', 'failed') AND policy = 'key_strict_fifo'$cmd$, tablename);
        EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT job_key_strict_fifo_singleton_key_check CHECK (NOT (policy = 'key_strict_fifo' AND singleton_key IS NULL))$cmd$, tablename);
      END IF;

      EXECUTE format('ALTER TABLE ${a}.%I ADD CONSTRAINT cjc CHECK (name=%L)', tablename, queue_name);
      EXECUTE format('ALTER TABLE ${a}.job ATTACH PARTITION ${a}.%I FOR VALUES IN (%L)', tablename, queue_name);
    END;
    $$
    LANGUAGE plpgsql;
  `,31:a=>`
    CREATE OR REPLACE FUNCTION ${a}.create_queue(queue_name text, options jsonb)
    RETURNS VOID AS
    $$
    DECLARE
      tablename varchar := CASE WHEN options->>'partition' = 'true'
                            THEN 'j' || encode(sha224(queue_name::bytea), 'hex')
                            ELSE 'job_common'
                            END;
      queue_created_on timestamptz;
    BEGIN

      WITH q as (
        INSERT INTO ${a}.queue (
          name,
          policy,
          retry_limit,
          retry_delay,
          retry_backoff,
          retry_delay_max,
          expire_seconds,
          retention_seconds,
          deletion_seconds,
          warning_queued,
          dead_letter,
          partition,
          table_name,
          heartbeat_seconds
        )
        VALUES (
          queue_name,
          options->>'policy',
          COALESCE((options->>'retryLimit')::int, 2),
          COALESCE((options->>'retryDelay')::int, 0),
          COALESCE((options->>'retryBackoff')::bool, false),
          (options->>'retryDelayMax')::int,
          COALESCE((options->>'expireInSeconds')::int, 900),
          COALESCE((options->>'retentionSeconds')::int, 1209600),
          COALESCE((options->>'deleteAfterSeconds')::int, 604800),
          COALESCE((options->>'warningQueueSize')::int, 0),
          options->>'deadLetter',
          COALESCE((options->>'partition')::bool, false),
          tablename,
          (options->>'heartbeatSeconds')::int
        )
        ON CONFLICT DO NOTHING
        RETURNING created_on
      )
      SELECT created_on into queue_created_on from q;

      IF queue_created_on IS NULL OR options->>'partition' IS DISTINCT FROM 'true' THEN
        RETURN;
      END IF;

      EXECUTE format('CREATE TABLE ${a}.%I (LIKE ${a}.job INCLUDING DEFAULTS)', tablename);

      EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD PRIMARY KEY (name, id)$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT q_fkey FOREIGN KEY (name) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT dlq_fkey FOREIGN KEY (dead_letter) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);

      EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i5 ON ${a}.job (name, start_after) INCLUDE (priority, created_on, id) WHERE state < 'active' AND NOT blocked$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i4 ON ${a}.job (name, singleton_on, COALESCE(singleton_key, '')) WHERE state <> 'cancelled' AND singleton_on IS NOT NULL$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i7 ON ${a}.job (name, group_id) WHERE state = 'active' AND group_id IS NOT NULL$cmd$, tablename);

      IF options->>'policy' = 'short' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i1 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'created' AND policy = 'short'$cmd$, tablename);
      ELSIF options->>'policy' = 'singleton' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i2 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'active' AND policy = 'singleton'$cmd$, tablename);
      ELSIF options->>'policy' = 'stately' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i3 ON ${a}.job (name, state, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'stately'$cmd$, tablename);
      ELSIF options->>'policy' = 'exclusive' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i6 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'exclusive'$cmd$, tablename);
      ELSIF options->>'policy' = 'key_strict_fifo' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i8 ON ${a}.job (name, singleton_key) WHERE state IN ('active', 'retry', 'failed') AND policy = 'key_strict_fifo'$cmd$, tablename);
        EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT job_key_strict_fifo_singleton_key_check CHECK (NOT (policy = 'key_strict_fifo' AND singleton_key IS NULL))$cmd$, tablename);
      END IF;

      EXECUTE format('ALTER TABLE ${a}.%I ADD CONSTRAINT cjc CHECK (name=%L)', tablename, queue_name);
      EXECUTE format('ALTER TABLE ${a}.job ATTACH PARTITION ${a}.%I FOR VALUES IN (%L)', tablename, queue_name);
    END;
    $$
    LANGUAGE plpgsql;
  `,32:a=>`
    CREATE OR REPLACE FUNCTION ${a}.create_queue(queue_name text, options jsonb)
    RETURNS VOID AS
    $$
    DECLARE
      tablename varchar := CASE WHEN options->>'partition' = 'true'
                            THEN 'j' || encode(sha224(queue_name::bytea), 'hex')
                            ELSE 'job_common'
                            END;
      queue_created_on timestamptz;
    BEGIN

      WITH q as (
        INSERT INTO ${a}.queue (
          name,
          policy,
          retry_limit,
          retry_delay,
          retry_backoff,
          retry_delay_max,
          expire_seconds,
          retention_seconds,
          deletion_seconds,
          warning_queued,
          dead_letter,
          partition,
          table_name,
          heartbeat_seconds,
          notify
        )
        VALUES (
          queue_name,
          options->>'policy',
          COALESCE((options->>'retryLimit')::int, 2),
          COALESCE((options->>'retryDelay')::int, 0),
          COALESCE((options->>'retryBackoff')::bool, false),
          (options->>'retryDelayMax')::int,
          COALESCE((options->>'expireInSeconds')::int, 900),
          COALESCE((options->>'retentionSeconds')::int, 1209600),
          COALESCE((options->>'deleteAfterSeconds')::int, 604800),
          COALESCE((options->>'warningQueueSize')::int, 0),
          options->>'deadLetter',
          COALESCE((options->>'partition')::bool, false),
          tablename,
          (options->>'heartbeatSeconds')::int,
          COALESCE((options->>'notify')::bool, false)
        )
        ON CONFLICT DO NOTHING
        RETURNING created_on
      )
      SELECT created_on into queue_created_on from q;

      IF queue_created_on IS NULL OR options->>'partition' IS DISTINCT FROM 'true' THEN
        RETURN;
      END IF;

      EXECUTE format('CREATE TABLE ${a}.%I (LIKE ${a}.job INCLUDING DEFAULTS)', tablename);

      EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD PRIMARY KEY (name, id)$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT q_fkey FOREIGN KEY (name) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT dlq_fkey FOREIGN KEY (dead_letter) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);

      EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i5 ON ${a}.job (name, start_after) INCLUDE (priority, created_on, id) WHERE state < 'active' AND NOT blocked$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i4 ON ${a}.job (name, singleton_on, COALESCE(singleton_key, '')) WHERE state <> 'cancelled' AND singleton_on IS NOT NULL$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i7 ON ${a}.job (name, group_id) WHERE state = 'active' AND group_id IS NOT NULL$cmd$, tablename);

      IF options->>'policy' = 'short' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i1 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'created' AND policy = 'short'$cmd$, tablename);
      ELSIF options->>'policy' = 'singleton' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i2 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'active' AND policy = 'singleton'$cmd$, tablename);
      ELSIF options->>'policy' = 'stately' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i3 ON ${a}.job (name, state, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'stately'$cmd$, tablename);
      ELSIF options->>'policy' = 'exclusive' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i6 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'exclusive'$cmd$, tablename);
      ELSIF options->>'policy' = 'key_strict_fifo' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i8 ON ${a}.job (name, singleton_key) WHERE state IN ('active', 'retry', 'failed') AND policy = 'key_strict_fifo'$cmd$, tablename);
        EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT job_key_strict_fifo_singleton_key_check CHECK (NOT (policy = 'key_strict_fifo' AND singleton_key IS NULL))$cmd$, tablename);
      END IF;

      EXECUTE format('ALTER TABLE ${a}.%I ADD CONSTRAINT cjc CHECK (name=%L)', tablename, queue_name);
      EXECUTE format('ALTER TABLE ${a}.job ATTACH PARTITION ${a}.%I FOR VALUES IN (%L)', tablename, queue_name);
    END;
    $$
    LANGUAGE plpgsql;
  `,33:a=>`
    CREATE OR REPLACE FUNCTION ${a}.create_queue(queue_name text, options jsonb)
    RETURNS VOID AS
    $$
    DECLARE
      tablename varchar := CASE WHEN options->>'partition' = 'true'
                            THEN 'j' || encode(sha224(queue_name::bytea), 'hex')
                            ELSE 'job_common'
                            END;
      queue_created_on timestamptz;
    BEGIN

      WITH q as (
        INSERT INTO ${a}.queue (
          name,
          policy,
          retry_limit,
          retry_delay,
          retry_backoff,
          retry_delay_max,
          expire_seconds,
          retention_seconds,
          deletion_seconds,
          warning_queued,
          dead_letter,
          partition,
          table_name,
          heartbeat_seconds,
          notify
        )
        VALUES (
          queue_name,
          options->>'policy',
          COALESCE((options->>'retryLimit')::int, 2),
          COALESCE((options->>'retryDelay')::int, 0),
          COALESCE((options->>'retryBackoff')::bool, false),
          (options->>'retryDelayMax')::int,
          COALESCE((options->>'expireInSeconds')::int, 900),
          COALESCE((options->>'retentionSeconds')::int, 1209600),
          COALESCE((options->>'deleteAfterSeconds')::int, 604800),
          COALESCE((options->>'warningQueueSize')::int, 0),
          options->>'deadLetter',
          COALESCE((options->>'partition')::bool, false),
          tablename,
          (options->>'heartbeatSeconds')::int,
          COALESCE((options->>'notify')::bool, false)
        )
        ON CONFLICT DO NOTHING
        RETURNING created_on
      )
      SELECT created_on into queue_created_on from q;

      IF queue_created_on IS NULL OR options->>'partition' IS DISTINCT FROM 'true' THEN
        RETURN;
      END IF;

      EXECUTE format('CREATE TABLE ${a}.%I (LIKE ${a}.job INCLUDING DEFAULTS)', tablename);

      EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD PRIMARY KEY (name, id)$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT q_fkey FOREIGN KEY (name) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT dlq_fkey FOREIGN KEY (dead_letter) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);

      EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i5 ON ${a}.job (name, start_after) WHERE state < 'active' AND NOT blocked$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i4 ON ${a}.job (name, singleton_on, COALESCE(singleton_key, '')) WHERE state <> 'cancelled' AND singleton_on IS NOT NULL$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i7 ON ${a}.job (name, group_id) WHERE state = 'active' AND group_id IS NOT NULL$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i9 ON ${a}.job (name, id) WHERE blocking AND state = 'completed'$cmd$, tablename);

      IF options->>'policy' = 'short' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i1 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'created' AND policy = 'short'$cmd$, tablename);
      ELSIF options->>'policy' = 'singleton' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i2 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'active' AND policy = 'singleton'$cmd$, tablename);
      ELSIF options->>'policy' = 'stately' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i3 ON ${a}.job (name, state, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'stately'$cmd$, tablename);
      ELSIF options->>'policy' = 'exclusive' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i6 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'exclusive'$cmd$, tablename);
      ELSIF options->>'policy' = 'key_strict_fifo' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i8 ON ${a}.job (name, singleton_key) WHERE state IN ('active', 'retry', 'failed') AND policy = 'key_strict_fifo'$cmd$, tablename);
        EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT job_key_strict_fifo_singleton_key_check CHECK (NOT (policy = 'key_strict_fifo' AND singleton_key IS NULL))$cmd$, tablename);
      END IF;

      EXECUTE format('ALTER TABLE ${a}.%I ADD CONSTRAINT cjc CHECK (name=%L)', tablename, queue_name);
      EXECUTE format('ALTER TABLE ${a}.job ATTACH PARTITION ${a}.%I FOR VALUES IN (%L)', tablename, queue_name);
    END;
    $$
    LANGUAGE plpgsql;
  `,38:a=>`
    CREATE OR REPLACE FUNCTION ${a}.create_queue(queue_name text, options jsonb)
    RETURNS VOID AS
    $$
    DECLARE
      tablename varchar := CASE WHEN options->>'partition' = 'true'
                            THEN 'j' || encode(sha224(queue_name::bytea), 'hex')
                            ELSE 'job_common'
                            END;
      queue_created_on timestamptz;
    BEGIN

      WITH q as (
        INSERT INTO ${a}.queue (
          name,
          policy,
          retry_limit,
          retry_delay,
          retry_backoff,
          retry_delay_max,
          expire_seconds,
          retention_seconds,
          deletion_seconds,
          warning_queued,
          dead_letter,
          partition,
          table_name,
          heartbeat_seconds,
          notify
        )
        VALUES (
          queue_name,
          options->>'policy',
          COALESCE((options->>'retryLimit')::int, 2),
          COALESCE((options->>'retryDelay')::int, 0),
          COALESCE((options->>'retryBackoff')::bool, false),
          (options->>'retryDelayMax')::int,
          COALESCE((options->>'expireInSeconds')::int, 900),
          COALESCE((options->>'retentionSeconds')::int, 1209600),
          COALESCE((options->>'deleteAfterSeconds')::int, 604800),
          COALESCE((options->>'warningQueueSize')::int, 0),
          options->>'deadLetter',
          COALESCE((options->>'partition')::bool, false),
          tablename,
          (options->>'heartbeatSeconds')::int,
          COALESCE((options->>'notify')::bool, false)
        )
        ON CONFLICT DO NOTHING
        RETURNING created_on
      )
      SELECT created_on into queue_created_on from q;

      IF queue_created_on IS NULL OR options->>'partition' IS DISTINCT FROM 'true' THEN
        RETURN;
      END IF;

      EXECUTE format('CREATE TABLE ${a}.%I (LIKE ${a}.job INCLUDING DEFAULTS)', tablename);

      EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD PRIMARY KEY (name, id)$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT q_fkey FOREIGN KEY (name) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT dlq_fkey FOREIGN KEY (dead_letter) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);

      EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i5 ON ${a}.job (name, start_after) WHERE state < 'active' AND NOT blocked$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i4 ON ${a}.job (name, singleton_on, COALESCE(singleton_key, '')) WHERE state <> 'cancelled' AND singleton_on IS NOT NULL$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i7 ON ${a}.job (name, group_id) WHERE state = 'active' AND group_id IS NOT NULL$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i9 ON ${a}.job (name, id) WHERE blocking AND state = 'completed'$cmd$, tablename);

      IF options->>'policy' = 'short' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i1 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'created' AND policy = 'short'$cmd$, tablename);
      ELSIF options->>'policy' = 'singleton' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i2 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'active' AND policy = 'singleton'$cmd$, tablename);
      ELSIF options->>'policy' = 'stately' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i3 ON ${a}.job (name, state, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'stately'$cmd$, tablename);
      ELSIF options->>'policy' = 'exclusive' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i6 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'exclusive'$cmd$, tablename);
      ELSIF options->>'policy' = 'key_strict_fifo' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i8 ON ${a}.job (name, singleton_key) WHERE state IN ('active', 'retry', 'failed') AND policy = 'key_strict_fifo'$cmd$, tablename);
        EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i10 ON ${a}.job (name, singleton_key, state DESC, created_on, id) INCLUDE (start_after) WHERE state < 'active' AND NOT blocked AND policy = 'key_strict_fifo'$cmd$, tablename);
        EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT job_key_strict_fifo_singleton_key_check CHECK (NOT (policy = 'key_strict_fifo' AND singleton_key IS NULL))$cmd$, tablename);
      END IF;

      EXECUTE format('ALTER TABLE ${a}.%I ADD CONSTRAINT cjc CHECK (name=%L)', tablename, queue_name);
      EXECUTE format('ALTER TABLE ${a}.job ATTACH PARTITION ${a}.%I FOR VALUES IN (%L)', tablename, queue_name);
    END;
    $$
    LANGUAGE plpgsql;
  `,40:a=>`
    CREATE OR REPLACE FUNCTION ${a}.create_queue(queue_name text, options jsonb)
    RETURNS VOID AS
    $$
    DECLARE
      tablename varchar := CASE WHEN options->>'partition' = 'true'
                            THEN 'j' || encode(sha224(queue_name::bytea), 'hex')
                            ELSE 'job_common'
                            END;
      queue_created_on timestamptz;
    BEGIN

      WITH q as (
        INSERT INTO ${a}.queue (
          name,
          policy,
          retry_limit,
          retry_delay,
          retry_backoff,
          retry_delay_max,
          expire_seconds,
          retention_seconds,
          deletion_seconds,
          warning_queued,
          dead_letter,
          partition,
          table_name,
          heartbeat_seconds,
          notify
        )
        VALUES (
          queue_name,
          options->>'policy',
          COALESCE((options->>'retryLimit')::int, 2),
          COALESCE((options->>'retryDelay')::int, 0),
          COALESCE((options->>'retryBackoff')::bool, false),
          (options->>'retryDelayMax')::int,
          COALESCE((options->>'expireInSeconds')::int, 900),
          COALESCE((options->>'retentionSeconds')::int, 1209600),
          COALESCE((options->>'deleteAfterSeconds')::int, 604800),
          COALESCE((options->>'warningQueueSize')::int, 0),
          options->>'deadLetter',
          COALESCE((options->>'partition')::bool, false),
          tablename,
          (options->>'heartbeatSeconds')::int,
          COALESCE((options->>'notify')::bool, false)
        )
        ON CONFLICT DO NOTHING
        RETURNING created_on
      )
      SELECT created_on into queue_created_on from q;

      IF queue_created_on IS NULL OR options->>'partition' IS DISTINCT FROM 'true' THEN
        RETURN;
      END IF;

      EXECUTE format('CREATE TABLE ${a}.%I (LIKE ${a}.job INCLUDING DEFAULTS)', tablename);

      EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD PRIMARY KEY (name, id)$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT q_fkey FOREIGN KEY (name) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT dlq_fkey FOREIGN KEY (dead_letter) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);

      EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i11 ON ${a}.job (name, priority DESC, created_on, start_after) WHERE state < 'active' AND NOT blocked$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i4 ON ${a}.job (name, singleton_on, COALESCE(singleton_key, '')) WHERE state <> 'cancelled' AND singleton_on IS NOT NULL$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i7 ON ${a}.job (name, group_id) WHERE state = 'active' AND group_id IS NOT NULL$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i9 ON ${a}.job (name, id) WHERE blocking AND state = 'completed'$cmd$, tablename);

      IF options->>'policy' = 'short' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i1 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'created' AND policy = 'short'$cmd$, tablename);
      ELSIF options->>'policy' = 'singleton' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i2 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'active' AND policy = 'singleton'$cmd$, tablename);
      ELSIF options->>'policy' = 'stately' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i3 ON ${a}.job (name, state, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'stately'$cmd$, tablename);
      ELSIF options->>'policy' = 'exclusive' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i6 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'exclusive'$cmd$, tablename);
      ELSIF options->>'policy' = 'key_strict_fifo' THEN
        EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i8 ON ${a}.job (name, singleton_key) WHERE state IN ('active', 'retry', 'failed') AND policy = 'key_strict_fifo'$cmd$, tablename);
        EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i10 ON ${a}.job (name, singleton_key, state DESC, created_on, id) INCLUDE (start_after) WHERE state < 'active' AND NOT blocked AND policy = 'key_strict_fifo'$cmd$, tablename);
        EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT job_key_strict_fifo_singleton_key_check CHECK (NOT (policy = 'key_strict_fifo' AND singleton_key IS NULL))$cmd$, tablename);
      END IF;

      EXECUTE format('ALTER TABLE ${a}.%I ADD CONSTRAINT cjc CHECK (name=%L)', tablename, queue_name);
      EXECUTE format('ALTER TABLE ${a}.job ATTACH PARTITION ${a}.%I FOR VALUES IN (%L)', tablename, queue_name);
    END;
    $$
    LANGUAGE plpgsql;
  `,42:a=>`
    CREATE OR REPLACE FUNCTION ${a}.create_queue(queue_name text, options jsonb)
    RETURNS VOID AS
    $$
    DECLARE
    tablename varchar := CASE WHEN options->>'partition' = 'true'
    THEN 'j' || encode(sha224(queue_name::bytea), 'hex')
    ELSE 'job_common'
    END;
    queue_created_on timestamptz;
    BEGIN

    WITH q as (
    INSERT INTO ${a}.queue (
    name,
    policy,
    retry_limit,
    retry_delay,
    retry_backoff,
    retry_delay_max,
    expire_seconds,
    retention_seconds,
    deletion_seconds,
    warning_queued,
    dead_letter,
    partition,
    table_name,
    heartbeat_seconds,
    notify,
    created_on,
    updated_on
    )
    VALUES (
    queue_name,
    options->>'policy',
    COALESCE((options->>'retryLimit')::int, 2),
    COALESCE((options->>'retryDelay')::int, 0),
    COALESCE((options->>'retryBackoff')::bool, false),
    (options->>'retryDelayMax')::int,
    COALESCE((options->>'expireInSeconds')::int, 900),
    COALESCE((options->>'retentionSeconds')::int, 1209600),
    COALESCE((options->>'deleteAfterSeconds')::int, 604800),
    COALESCE((options->>'warningQueueSize')::int, 0),
    options->>'deadLetter',
    COALESCE((options->>'partition')::bool, false),
    tablename,
    (options->>'heartbeatSeconds')::int,
    COALESCE((options->>'notify')::bool, false),
    ${a}.job_now(),
    ${a}.job_now()
    )
    ON CONFLICT DO NOTHING
    RETURNING created_on
    )
    SELECT created_on into queue_created_on from q;

    IF queue_created_on IS NULL OR options->>'partition' IS DISTINCT FROM 'true' THEN
    RETURN;
    END IF;

    EXECUTE format('CREATE TABLE ${a}.%I (LIKE ${a}.job INCLUDING DEFAULTS)', tablename);

    EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD PRIMARY KEY (name, id)$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT q_fkey FOREIGN KEY (name) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT dlq_fkey FOREIGN KEY (dead_letter) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);

    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i11 ON ${a}.job (name, priority DESC, created_on, start_after) WHERE state < 'active' AND NOT blocked$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i4 ON ${a}.job (name, singleton_on, COALESCE(singleton_key, '')) WHERE state <> 'cancelled' AND singleton_on IS NOT NULL$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i7 ON ${a}.job (name, group_id) WHERE state = 'active' AND group_id IS NOT NULL$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i9 ON ${a}.job (name, id) WHERE blocking AND state = 'completed'$cmd$, tablename);

    IF options->>'policy' = 'short' THEN
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i1 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'created' AND policy = 'short'$cmd$, tablename);
    ELSIF options->>'policy' = 'singleton' THEN
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i2 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'active' AND policy = 'singleton'$cmd$, tablename);
    ELSIF options->>'policy' = 'stately' THEN
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i3 ON ${a}.job (name, state, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'stately'$cmd$, tablename);
    ELSIF options->>'policy' = 'exclusive' THEN
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i6 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'exclusive'$cmd$, tablename);
    ELSIF options->>'policy' = 'key_strict_fifo' THEN
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i8 ON ${a}.job (name, singleton_key) WHERE state IN ('active', 'retry', 'failed') AND policy = 'key_strict_fifo'$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i10 ON ${a}.job (name, singleton_key, state DESC, created_on, id) INCLUDE (start_after) WHERE state < 'active' AND NOT blocked AND policy = 'key_strict_fifo'$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT job_key_strict_fifo_singleton_key_check CHECK (NOT (policy = 'key_strict_fifo' AND singleton_key IS NULL))$cmd$, tablename);
    END IF;

    EXECUTE format('ALTER TABLE ${a}.%I ADD CONSTRAINT cjc CHECK (name=%L)', tablename, queue_name);
    EXECUTE format('ALTER TABLE ${a}.job ATTACH PARTITION ${a}.%I FOR VALUES IN (%L)', tablename, queue_name);
    END;
    $$
    LANGUAGE plpgsql;
  `,43:a=>`
    CREATE OR REPLACE FUNCTION ${a}.create_queue(queue_name text, options jsonb)
    RETURNS VOID AS
    $$
    DECLARE
    tablename varchar := CASE WHEN options->>'partition' = 'true'
    THEN 'j' || encode(sha224(queue_name::bytea), 'hex')
    ELSE 'job_common'
    END;
    queue_created_on timestamptz;
    BEGIN

    WITH q as (
    INSERT INTO ${a}.queue (
    name,
    policy,
    retry_limit,
    retry_delay,
    retry_backoff,
    retry_delay_max,
    expire_seconds,
    retention_seconds,
    deletion_seconds,
    warning_queued,
    dead_letter,
    partition,
    table_name,
    heartbeat_seconds,
    notify,
    created_on,
    updated_on
    )
    VALUES (
    queue_name,
    options->>'policy',
    COALESCE((options->>'retryLimit')::int, 2),
    COALESCE((options->>'retryDelay')::int, 0),
    COALESCE((options->>'retryBackoff')::bool, false),
    (options->>'retryDelayMax')::int,
    COALESCE((options->>'expireInSeconds')::int, 900),
    COALESCE((options->>'retentionSeconds')::int, 1209600),
    COALESCE((options->>'deleteAfterSeconds')::int, 604800),
    COALESCE((options->>'warningQueueSize')::int, 0),
    options->>'deadLetter',
    COALESCE((options->>'partition')::bool, false),
    tablename,
    (options->>'heartbeatSeconds')::int,
    COALESCE((options->>'notify')::bool, false),
    ${a}.job_now(),
    ${a}.job_now()
    )
    ON CONFLICT DO NOTHING
    RETURNING created_on
    )
    SELECT created_on into queue_created_on from q;

    IF queue_created_on IS NULL OR options->>'partition' IS DISTINCT FROM 'true' THEN
    RETURN;
    END IF;

    EXECUTE format('CREATE TABLE ${a}.%I (LIKE ${a}.job INCLUDING DEFAULTS)', tablename);

    EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD PRIMARY KEY (name, id)$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT q_fkey FOREIGN KEY (name) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT dlq_fkey FOREIGN KEY (dead_letter) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);

    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i11 ON ${a}.job (name, priority DESC, created_on, start_after) WHERE state < 'active' AND NOT blocked$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i4 ON ${a}.job (name, singleton_on, COALESCE(singleton_key, '')) WHERE state <> 'cancelled' AND singleton_on IS NOT NULL$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i7 ON ${a}.job (name, group_id) WHERE state = 'active' AND group_id IS NOT NULL$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i9 ON ${a}.job (name, id) WHERE blocking AND state = 'completed'$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i12 ON ${a}.job (source_root_id) WHERE source_root_id IS NOT NULL$cmd$, tablename);

    IF options->>'policy' = 'short' THEN
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i1 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'created' AND policy = 'short'$cmd$, tablename);
    ELSIF options->>'policy' = 'singleton' THEN
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i2 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'active' AND policy = 'singleton'$cmd$, tablename);
    ELSIF options->>'policy' = 'stately' THEN
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i3 ON ${a}.job (name, state, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'stately'$cmd$, tablename);
    ELSIF options->>'policy' = 'exclusive' THEN
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i6 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'exclusive'$cmd$, tablename);
    ELSIF options->>'policy' = 'key_strict_fifo' THEN
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i8 ON ${a}.job (name, singleton_key) WHERE state IN ('active', 'retry', 'failed') AND policy = 'key_strict_fifo'$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i10 ON ${a}.job (name, singleton_key, state DESC, created_on, id) INCLUDE (start_after) WHERE state < 'active' AND NOT blocked AND policy = 'key_strict_fifo'$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT job_key_strict_fifo_singleton_key_check CHECK (NOT (policy = 'key_strict_fifo' AND singleton_key IS NULL))$cmd$, tablename);
    END IF;

    EXECUTE format('ALTER TABLE ${a}.%I ADD CONSTRAINT cjc CHECK (name=%L)', tablename, queue_name);
    EXECUTE format('ALTER TABLE ${a}.job ATTACH PARTITION ${a}.%I FOR VALUES IN (%L)', tablename, queue_name);
    END;
    $$
    LANGUAGE plpgsql;
  `,45:a=>`
    CREATE OR REPLACE FUNCTION ${a}.create_queue(queue_name text, options jsonb)
    RETURNS VOID AS
    $$
    DECLARE
    tablename varchar := CASE WHEN options->>'partition' = 'true'
    THEN 'j' || encode(sha224(queue_name::bytea), 'hex')
    ELSE 'job_common'
    END;
    queue_created_on timestamptz;
    BEGIN

    WITH q as (
    INSERT INTO ${a}.queue (
    name,
    policy,
    retry_limit,
    retry_delay,
    retry_backoff,
    retry_delay_max,
    expire_seconds,
    retention_seconds,
    deletion_seconds,
    warning_queued,
    dead_letter,
    partition,
    table_name,
    heartbeat_seconds,
    notify,
    created_on,
    updated_on
    )
    VALUES (
    queue_name,
    options->>'policy',
    COALESCE((options->>'retryLimit')::int, 2),
    COALESCE((options->>'retryDelay')::int, 0),
    COALESCE((options->>'retryBackoff')::bool, false),
    (options->>'retryDelayMax')::int,
    COALESCE((options->>'expireInSeconds')::int, 900),
    COALESCE((options->>'retentionSeconds')::int, 1209600),
    COALESCE((options->>'deleteAfterSeconds')::int, 604800),
    COALESCE((options->>'warningQueueSize')::int, 0),
    options->>'deadLetter',
    COALESCE((options->>'partition')::bool, false),
    tablename,
    (options->>'heartbeatSeconds')::int,
    COALESCE((options->>'notify')::bool, false),
    ${a}.job_now(),
    ${a}.job_now()
    )
    ON CONFLICT DO NOTHING
    RETURNING created_on
    )
    SELECT created_on into queue_created_on from q;

    IF queue_created_on IS NULL OR options->>'partition' IS DISTINCT FROM 'true' THEN
    RETURN;
    END IF;

    EXECUTE format('CREATE TABLE ${a}.%I (LIKE ${a}.job INCLUDING DEFAULTS)', tablename);

    EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD PRIMARY KEY (name, id)$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT q_fkey FOREIGN KEY (name) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT dlq_fkey FOREIGN KEY (dead_letter) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);

    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i11 ON ${a}.job (name, priority DESC, created_on, start_after) WHERE state < 'active' AND NOT blocked$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i4 ON ${a}.job (name, singleton_on, COALESCE(singleton_key, '')) WHERE state <> 'cancelled' AND singleton_on IS NOT NULL$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i7 ON ${a}.job (name, group_id) WHERE state = 'active' AND group_id IS NOT NULL$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i9 ON ${a}.job (name, id) WHERE blocking AND state = 'completed'$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i12 ON ${a}.job (source_root_id) WHERE source_root_id IS NOT NULL$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i13 ON ${a}.job (name, singleton_key) WHERE state = 'created' AND upsert_by_key$cmd$, tablename);

    IF options->>'policy' = 'short' THEN
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i1 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'created' AND policy = 'short'$cmd$, tablename);
    ELSIF options->>'policy' = 'singleton' THEN
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i2 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'active' AND policy = 'singleton'$cmd$, tablename);
    ELSIF options->>'policy' = 'stately' THEN
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i3 ON ${a}.job (name, state, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'stately'$cmd$, tablename);
    ELSIF options->>'policy' = 'exclusive' THEN
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i6 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'exclusive'$cmd$, tablename);
    ELSIF options->>'policy' = 'key_strict_fifo' THEN
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i8 ON ${a}.job (name, singleton_key) WHERE state IN ('active', 'retry', 'failed') AND policy = 'key_strict_fifo'$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i10 ON ${a}.job (name, singleton_key, state DESC, created_on, id) INCLUDE (start_after) WHERE state < 'active' AND NOT blocked AND policy = 'key_strict_fifo'$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT job_key_strict_fifo_singleton_key_check CHECK (NOT (policy = 'key_strict_fifo' AND singleton_key IS NULL))$cmd$, tablename);
    END IF;

    EXECUTE format('ALTER TABLE ${a}.%I ADD CONSTRAINT cjc CHECK (name=%L)', tablename, queue_name);
    EXECUTE format('ALTER TABLE ${a}.job ATTACH PARTITION ${a}.%I FOR VALUES IN (%L)', tablename, queue_name);
    END;
    $$
    LANGUAGE plpgsql;
  `,46:a=>`
    CREATE OR REPLACE FUNCTION ${a}.create_queue(queue_name text, options jsonb)
    RETURNS VOID AS
    $$
    DECLARE
    tablename varchar := CASE WHEN options->>'partition' = 'true'
    THEN 'j' || encode(sha224(queue_name::bytea), 'hex')
    ELSE 'job_common'
    END;
    queue_created_on timestamptz;
    BEGIN

    WITH q as (
    INSERT INTO ${a}.queue (
    name,
    policy,
    retry_limit,
    retry_delay,
    retry_backoff,
    retry_delay_max,
    expire_seconds,
    retention_seconds,
    deletion_seconds,
    warning_queued,
    dead_letter,
    partition,
    table_name,
    heartbeat_seconds,
    notify,
    created_on,
    updated_on
    )
    VALUES (
    queue_name,
    options->>'policy',
    COALESCE((options->>'retryLimit')::int, 2),
    COALESCE((options->>'retryDelay')::int, 0),
    COALESCE((options->>'retryBackoff')::bool, false),
    (options->>'retryDelayMax')::int,
    COALESCE((options->>'expireInSeconds')::int, 900),
    COALESCE((options->>'retentionSeconds')::int, 1209600),
    COALESCE((options->>'deleteAfterSeconds')::int, 604800),
    COALESCE((options->>'warningQueueSize')::int, 0),
    options->>'deadLetter',
    COALESCE((options->>'partition')::bool, false),
    tablename,
    (options->>'heartbeatSeconds')::int,
    COALESCE((options->>'notify')::bool, false),
    ${a}.job_now(),
    ${a}.job_now()
    )
    ON CONFLICT DO NOTHING
    RETURNING created_on
    )
    SELECT created_on into queue_created_on from q;

    IF queue_created_on IS NULL OR options->>'partition' IS DISTINCT FROM 'true' THEN
    RETURN;
    END IF;

    EXECUTE format('CREATE TABLE ${a}.%I (LIKE ${a}.job INCLUDING DEFAULTS)', tablename);

    EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD PRIMARY KEY (name, id)$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT q_fkey FOREIGN KEY (name) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT dlq_fkey FOREIGN KEY (dead_letter) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);

    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i11 ON ${a}.job (name, priority DESC, created_on, start_after) WHERE state < 'active' AND NOT blocked$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i4 ON ${a}.job (name, singleton_on, COALESCE(singleton_key, '')) WHERE state <> 'cancelled' AND singleton_on IS NOT NULL$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i7 ON ${a}.job (name, group_id) WHERE state = 'active' AND group_id IS NOT NULL$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i9 ON ${a}.job (name, id) WHERE blocking AND state = 'completed'$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i12 ON ${a}.job (source_root_id) WHERE source_root_id IS NOT NULL$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i13 ON ${a}.job (name, singleton_key) WHERE state = 'created' AND upsert_by_key$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i14 ON ${a}.job (name, state, blocked, start_after) WHERE state IN ('created', 'retry', 'active', 'failed')$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i15 ON ${a}.job (name, created_on)$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i16 ON ${a}.job (name, completed_on) WHERE completed_on IS NOT NULL$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i17 ON ${a}.job (name, singleton_key, created_on) WHERE state < 'active' AND singleton_key IS NOT NULL$cmd$, tablename);

    IF options->>'policy' = 'short' THEN
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i1 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'created' AND policy = 'short'$cmd$, tablename);
    ELSIF options->>'policy' = 'singleton' THEN
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i2 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'active' AND policy = 'singleton'$cmd$, tablename);
    ELSIF options->>'policy' = 'stately' THEN
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i3 ON ${a}.job (name, state, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'stately'$cmd$, tablename);
    ELSIF options->>'policy' = 'exclusive' THEN
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i6 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'exclusive'$cmd$, tablename);
    ELSIF options->>'policy' = 'key_strict_fifo' THEN
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i8 ON ${a}.job (name, singleton_key) WHERE state IN ('active', 'retry', 'failed') AND policy = 'key_strict_fifo'$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i10 ON ${a}.job (name, singleton_key, state DESC, created_on, id) INCLUDE (start_after) WHERE state < 'active' AND NOT blocked AND policy = 'key_strict_fifo'$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT job_key_strict_fifo_singleton_key_check CHECK (NOT (policy = 'key_strict_fifo' AND singleton_key IS NULL))$cmd$, tablename);
    END IF;

    EXECUTE format('ALTER TABLE ${a}.%I ADD CONSTRAINT cjc CHECK (name=%L)', tablename, queue_name);
    EXECUTE format('ALTER TABLE ${a}.job ATTACH PARTITION ${a}.%I FOR VALUES IN (%L)', tablename, queue_name);
    END;
    $$
    LANGUAGE plpgsql;
  `,49:a=>`
    CREATE OR REPLACE FUNCTION ${a}.create_queue(queue_name text, options jsonb)
    RETURNS VOID AS
    $$
    DECLARE
    tablename varchar := CASE WHEN options->>'partition' = 'true'
    THEN 'j' || encode(sha224(queue_name::bytea), 'hex')
    ELSE 'job_common'
    END;
    queue_created_on timestamptz;
    BEGIN

    WITH q as (
    INSERT INTO ${a}.queue (
    name,
    policy,
    retry_limit,
    retry_delay,
    retry_backoff,
    retry_delay_max,
    expire_seconds,
    retention_seconds,
    deletion_seconds,
    warning_queued,
    dead_letter,
    partition,
    table_name,
    heartbeat_seconds,
    notify,
    created_on,
    updated_on
    )
    VALUES (
    queue_name,
    options->>'policy',
    COALESCE((options->>'retryLimit')::int, 2),
    COALESCE((options->>'retryDelay')::int, 0),
    COALESCE((options->>'retryBackoff')::bool, false),
    (options->>'retryDelayMax')::int,
    COALESCE((options->>'expireInSeconds')::int, 900),
    COALESCE((options->>'retentionSeconds')::int, 1209600),
    COALESCE((options->>'deleteAfterSeconds')::int, 604800),
    COALESCE((options->>'warningQueueSize')::int, 0),
    options->>'deadLetter',
    COALESCE((options->>'partition')::bool, false),
    tablename,
    (options->>'heartbeatSeconds')::int,
    COALESCE((options->>'notify')::bool, false),
    ${a}.job_now(),
    ${a}.job_now()
    )
    ON CONFLICT DO NOTHING
    RETURNING created_on
    )
    SELECT created_on into queue_created_on from q;

    IF queue_created_on IS NULL OR options->>'partition' IS DISTINCT FROM 'true' THEN
    RETURN;
    END IF;

    EXECUTE format('CREATE TABLE ${a}.%I (LIKE ${a}.job INCLUDING DEFAULTS)', tablename);

    EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD PRIMARY KEY (name, id)$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT q_fkey FOREIGN KEY (name) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT dlq_fkey FOREIGN KEY (dead_letter) REFERENCES ${a}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);

    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i11 ON ${a}.job (name, priority DESC, created_on, start_after) WHERE state < 'active' AND NOT blocked$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i4 ON ${a}.job (name, singleton_on, COALESCE(singleton_key, '')) WHERE state <> 'cancelled' AND singleton_on IS NOT NULL$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i7 ON ${a}.job (name, group_id) WHERE state = 'active' AND group_id IS NOT NULL$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i9 ON ${a}.job (name, id) WHERE blocking AND state = 'completed'$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i12 ON ${a}.job (source_root_id) WHERE source_root_id IS NOT NULL$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i13 ON ${a}.job (name, singleton_key) WHERE state = 'created' AND upsert_by_key$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i14 ON ${a}.job (name, state, blocked, start_after) WHERE state IN ('created', 'retry', 'active', 'failed')$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i15 ON ${a}.job (name, created_on)$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i16 ON ${a}.job (name, completed_on) WHERE completed_on IS NOT NULL$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i17 ON ${a}.job (name, singleton_key, created_on) WHERE state < 'active' AND singleton_key IS NOT NULL$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i18 ON ${a}.job (name, group_id, priority DESC, created_on, start_after) WHERE state < 'active' AND NOT blocked AND group_id IS NOT NULL$cmd$, tablename);

    IF options->>'policy' = 'short' THEN
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i1 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'created' AND policy = 'short'$cmd$, tablename);
    ELSIF options->>'policy' = 'singleton' THEN
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i2 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = 'active' AND policy = 'singleton'$cmd$, tablename);
    ELSIF options->>'policy' = 'stately' THEN
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i3 ON ${a}.job (name, state, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'stately'$cmd$, tablename);
    ELSIF options->>'policy' = 'exclusive' THEN
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i6 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'exclusive'$cmd$, tablename);
    ELSIF options->>'policy' = 'key_strict_fifo' THEN
    EXECUTE ${a}.job_table_format($cmd$CREATE UNIQUE INDEX job_i8 ON ${a}.job (name, singleton_key) WHERE state IN ('active', 'retry', 'failed') AND policy = 'key_strict_fifo'$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$CREATE INDEX job_i10 ON ${a}.job (name, singleton_key, state DESC, created_on, id) INCLUDE (start_after) WHERE state < 'active' AND NOT blocked AND policy = 'key_strict_fifo'$cmd$, tablename);
    EXECUTE ${a}.job_table_format($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT job_key_strict_fifo_singleton_key_check CHECK (NOT (policy = 'key_strict_fifo' AND singleton_key IS NULL))$cmd$, tablename);
    END IF;

    EXECUTE format('ALTER TABLE ${a}.%I ADD CONSTRAINT cjc CHECK (name=%L)', tablename, queue_name);
    EXECUTE format('ALTER TABLE ${a}.job ATTACH PARTITION ${a}.%I FOR VALUES IN (%L)', tablename, queue_name);
    END;
    $$
    LANGUAGE plpgsql;
  `},i={41:a=>`
    CREATE OR REPLACE FUNCTION ${a}.create_queue(queue_name text, options jsonb)
    RETURNS VOID AS
    $$
    BEGIN
    INSERT INTO ${a}.queue (
    name,
    policy,
    retry_limit,
    retry_delay,
    retry_backoff,
    retry_delay_max,
    expire_seconds,
    retention_seconds,
    deletion_seconds,
    warning_queued,
    dead_letter,
    partition,
    table_name,
    heartbeat_seconds
    )
    VALUES (
    queue_name,
    options->>'policy',
    COALESCE((options->>'retryLimit')::int, 2),
    COALESCE((options->>'retryDelay')::int, 0),
    COALESCE((options->>'retryBackoff')::bool, false),
    (options->>'retryDelayMax')::int,
    COALESCE((options->>'expireInSeconds')::int, 900),
    COALESCE((options->>'retentionSeconds')::int, 1209600),
    COALESCE((options->>'deleteAfterSeconds')::int, 604800),
    COALESCE((options->>'warningQueueSize')::int, 0),
    options->>'deadLetter',
    false,
    'job',
    (options->>'heartbeatSeconds')::int
    )
    ON CONFLICT DO NOTHING;
    END;
    $$
    LANGUAGE plpgsql;
  `,42:a=>`
    CREATE OR REPLACE FUNCTION ${a}.create_queue(queue_name text, options jsonb)
    RETURNS VOID AS
    $$
    BEGIN
    INSERT INTO ${a}.queue (
    name,
    policy,
    retry_limit,
    retry_delay,
    retry_backoff,
    retry_delay_max,
    expire_seconds,
    retention_seconds,
    deletion_seconds,
    warning_queued,
    dead_letter,
    partition,
    table_name,
    heartbeat_seconds,
    created_on,
    updated_on
    )
    VALUES (
    queue_name,
    options->>'policy',
    COALESCE((options->>'retryLimit')::int, 2),
    COALESCE((options->>'retryDelay')::int, 0),
    COALESCE((options->>'retryBackoff')::bool, false),
    (options->>'retryDelayMax')::int,
    COALESCE((options->>'expireInSeconds')::int, 900),
    COALESCE((options->>'retentionSeconds')::int, 1209600),
    COALESCE((options->>'deleteAfterSeconds')::int, 604800),
    COALESCE((options->>'warningQueueSize')::int, 0),
    options->>'deadLetter',
    false,
    'job',
    (options->>'heartbeatSeconds')::int,
    ${a}.job_now(),
    ${a}.job_now()
    )
    ON CONFLICT DO NOTHING;
    END;
    $$
    LANGUAGE plpgsql;
  `},j={35:(a,b)=>b?`
      CREATE TABLE ${a}.queue_stats (
        id uuid NOT NULL DEFAULT gen_random_uuid(),
        name text NOT NULL,
        deferred_count int NOT NULL DEFAULT 0,
        queued_count   int NOT NULL DEFAULT 0,
        ready_count    int NOT NULL DEFAULT 0,
        active_count   int NOT NULL DEFAULT 0,
        failed_count   int NOT NULL DEFAULT 0,
        total_count    int NOT NULL DEFAULT 0,
        captured_on timestamptz NOT NULL DEFAULT now(),
        PRIMARY KEY (id)
      )
    `:`
    CREATE TABLE ${a}.queue_stats (
      id uuid NOT NULL DEFAULT gen_random_uuid(),
      name text NOT NULL,
      deferred_count int NOT NULL DEFAULT 0,
      queued_count   int NOT NULL DEFAULT 0,
      ready_count    int NOT NULL DEFAULT 0,
      active_count   int NOT NULL DEFAULT 0,
      failed_count   int NOT NULL DEFAULT 0,
      total_count    int NOT NULL DEFAULT 0,
      captured_on timestamptz NOT NULL DEFAULT now(),
      PRIMARY KEY (id, captured_on)
    ) PARTITION BY RANGE (captured_on)
  `},k={35:(a,b)=>{let c="(name, captured_on DESC)";return b?`CREATE INDEX queue_stats_i1 ON ${a}.queue_stats ${c}`:`CREATE INDEX queue_stats_i1 ON ${a}.queue_stats ${c} INCLUDE (deferred_count, queued_count, ready_count, active_count, failed_count, total_count)`}},l={35:a=>`
    DO $$
    DECLARE
      d date;
      i int;
      part_name text;
    BEGIN
      FOR i IN 0..1 LOOP
        d := (now() AT TIME ZONE 'UTC')::date + i;
        part_name := 'queue_stats_' || to_char(d, 'YYYYMMDD');
        IF NOT EXISTS (
          SELECT 1 FROM pg_class c
          JOIN pg_namespace n ON n.oid = c.relnamespace
          WHERE n.nspname = '${(0,d.w)(a)}' AND c.relname = part_name
        ) THEN
          EXECUTE format(
            'CREATE TABLE ${a}.%I PARTITION OF ${a}.queue_stats FOR VALUES FROM (%L) TO (%L)',
            part_name,
            to_char(d, 'YYYY-MM-DD') || ' 00:00:00+00',
            to_char(d + 1, 'YYYY-MM-DD') || ' 00:00:00+00'
          );
        END IF;
      END LOOP;
    END;
    $$
  `},m={36:a=>`
    CREATE OR REPLACE FUNCTION ${a}.job_table_format(command text, table_name text)
    RETURNS text AS
    $$
      SELECT format(
        replace(
          replace(command, '.job', '.%1$I'),
          'job_i', '%1$s_i'
        ),
        table_name
      );
    $$
    LANGUAGE sql IMMUTABLE;
  `,37:a=>`
    CREATE OR REPLACE FUNCTION ${a}.job_table_format(command text, table_name text)
    RETURNS text AS
    $$
      SELECT format(
        regexp_replace(
          regexp_replace(command, '\\.job\\y', '.%1$I', 'g'),
          '\\yjob_i(\\d+)', '%1$s_i\\1', 'g'
        ),
        table_name
      );
    $$
    LANGUAGE sql IMMUTABLE;
  `};function n(a,b=!1,c=!1,d=!1){return[{release:"11.1.0",version:26,previous:25,install:[h[26](a),`CREATE UNIQUE INDEX job_i6 ON ${a}.job_common (name, COALESCE(singleton_key, '')) WHERE state <= 'active' AND policy = 'exclusive'`],uninstall:[`DROP INDEX ${a}.job_i6`]},{release:"12.6.0",version:27,previous:26,install:[`ALTER TABLE ${a}.version ADD COLUMN IF NOT EXISTS bam_on timestamp with time zone`,`
        CREATE TABLE IF NOT EXISTS ${a}.bam (
          id uuid PRIMARY KEY default gen_random_uuid(),
          name text NOT NULL,
          version int NOT NULL,
          status text NOT NULL DEFAULT 'pending',
          queue text,
          table_name text NOT NULL,
          command text NOT NULL,
          error text,
          created_on timestamp with time zone NOT NULL DEFAULT now(),
          started_on timestamp with time zone,
          completed_on timestamp with time zone
        )
        `,`CREATE FUNCTION ${a}.job_table_format(command text, table_name text)
          RETURNS text AS
          $$
            SELECT format(
              replace(
                replace(command, '.job', '.%1$I'),
                'job_i', '%1$s_i'
              ),
              table_name
            );
          $$
          LANGUAGE sql IMMUTABLE;
        `,`
        CREATE OR REPLACE FUNCTION ${a}.job_table_run_async(command_name text, version int, command text, tbl_name text DEFAULT NULL, queue_name text DEFAULT NULL)
        RETURNS VOID AS
        $$
        BEGIN
          IF queue_name IS NOT NULL THEN
            SELECT table_name INTO tbl_name FROM ${a}.queue WHERE name = queue_name;
          END IF;

          IF tbl_name IS NOT NULL THEN
            INSERT INTO ${a}.bam (name, version, status, queue, table_name, command)
            VALUES (
              command_name,
              version,
              'pending',
              queue_name,
              tbl_name,
              ${a}.job_table_format(command, tbl_name)
            );
            RETURN;
          END IF;

          INSERT INTO ${a}.bam (name, version, status, queue, table_name, command)
          SELECT
            command_name,
            version,
            'pending',
            NULL,
            'job_common',
            ${a}.job_table_format(command, 'job_common')
          UNION ALL
          SELECT
            command_name,
            version,
            'pending',
            queue.name,
            queue.table_name,
            ${a}.job_table_format(command, queue.table_name)
          FROM ${a}.queue
          WHERE partition = true;
        END;
        $$
        LANGUAGE plpgsql;
        `,`
        CREATE OR REPLACE FUNCTION ${a}.job_table_run(command text, tbl_name text DEFAULT NULL, queue_name text DEFAULT NULL)
        RETURNS VOID AS
        $$
        DECLARE
          tbl RECORD;
        BEGIN
          IF queue_name IS NOT NULL THEN
            SELECT table_name INTO tbl_name FROM ${a}.queue WHERE name = queue_name;
          END IF;

          IF tbl_name IS NOT NULL THEN
            EXECUTE ${a}.job_table_format(command, tbl_name);
            RETURN;
          END IF;

          EXECUTE ${a}.job_table_format(command, 'job_common');

          FOR tbl IN SELECT table_name FROM ${a}.queue WHERE partition = true
          LOOP
            EXECUTE ${a}.job_table_format(command, tbl.table_name);
          END LOOP;
        END;
        $$
        LANGUAGE plpgsql;
        `,`ALTER TABLE ${a}.job ADD COLUMN IF NOT EXISTS group_id text`,`ALTER TABLE ${a}.job ADD COLUMN IF NOT EXISTS group_tier text`,h[27](a),`ALTER INDEX IF EXISTS ${a}.job_i1 RENAME TO job_common_i1`,`ALTER INDEX IF EXISTS ${a}.job_i2 RENAME TO job_common_i2`,`ALTER INDEX IF EXISTS ${a}.job_i3 RENAME TO job_common_i3`,`ALTER INDEX IF EXISTS ${a}.job_i4 RENAME TO job_common_i4`,`ALTER INDEX IF EXISTS ${a}.job_i5 RENAME TO job_common_i5`,`ALTER INDEX IF EXISTS ${a}.job_i6 RENAME TO job_common_i6`,`ALTER INDEX IF EXISTS ${a}.job_i7 RENAME TO job_common_i7`],async:[`SELECT ${a}.job_table_run_async(
          'group_concurency_index',
          $VERSION$,
          $$
          CREATE INDEX CONCURRENTLY IF NOT EXISTS job_i7 ON ${a}.job (name, group_id) WHERE state = 'active' AND group_id IS NOT NULL
          $$
        )`],uninstall:[`ALTER INDEX ${a}.job_common_i6 RENAME TO job_i6`,`ALTER INDEX ${a}.job_common_i5 RENAME TO job_i5`,`ALTER INDEX ${a}.job_common_i4 RENAME TO job_i4`,`ALTER INDEX ${a}.job_common_i3 RENAME TO job_i3`,`ALTER INDEX ${a}.job_common_i2 RENAME TO job_i2`,`ALTER INDEX ${a}.job_common_i1 RENAME TO job_i1`,`SELECT ${a}.job_table_run('DROP INDEX IF EXISTS ${a}.job_i7')`,h[26](a),`DROP FUNCTION ${a}.job_table_run(text, text, text)`,`DROP FUNCTION ${a}.job_table_run_async(text, int, text, text, text)`,`DROP FUNCTION ${a}.job_table_format(text, text)`,`DROP TABLE ${a}.bam`,`ALTER TABLE ${a}.version DROP COLUMN bam_on`,`ALTER TABLE ${a}.job DROP COLUMN group_tier`,`ALTER TABLE ${a}.job DROP COLUMN group_id`]},{release:"12.10.0",version:28,previous:27,install:[`SELECT ${a}.job_table_run($cmd$ALTER TABLE ${a}.job ADD CONSTRAINT job_key_strict_fifo_singleton_key_check CHECK (NOT (policy = 'key_strict_fifo' AND singleton_key IS NULL))$cmd$, 'job_common')`,h[28](a)],async:[`SELECT ${a}.job_table_run_async(
          'key_strict_fifo_index',
          $VERSION$,
          $$
          CREATE UNIQUE INDEX CONCURRENTLY IF NOT EXISTS job_i8 ON ${a}.job (name, singleton_key) WHERE state IN ('active', 'retry', 'failed') AND policy = 'key_strict_fifo'
          $$
        , 'job_common')`],uninstall:[`SELECT ${a}.job_table_run('DROP INDEX IF EXISTS ${a}.job_i8')`,`SELECT ${a}.job_table_run('ALTER TABLE ${a}.job DROP CONSTRAINT IF EXISTS job_key_strict_fifo_singleton_key_check')`,h[27](a)]},{release:"12.11.0",version:29,previous:28,install:[`CREATE TABLE ${a}.warning (
          id uuid PRIMARY KEY default gen_random_uuid(),
          type text NOT NULL,
          message text NOT NULL,
          data jsonb,
          created_on timestamp with time zone NOT NULL DEFAULT now()
        )`,`CREATE INDEX warning_i1 ON ${a}.warning (created_on DESC)`],uninstall:[`DROP INDEX ${a}.warning_i1`,`DROP TABLE ${a}.warning`]},{release:"12.12.0",version:30,previous:29,install:[`ALTER TABLE ${a}.job ADD COLUMN heartbeat_on timestamp with time zone`,`ALTER TABLE ${a}.job ADD COLUMN heartbeat_seconds int`,`ALTER TABLE ${a}.queue ADD COLUMN heartbeat_seconds int`,h[30](a)],uninstall:[h[28](a),`ALTER TABLE ${a}.queue DROP COLUMN heartbeat_seconds`,`ALTER TABLE ${a}.job DROP COLUMN heartbeat_seconds`,`ALTER TABLE ${a}.job DROP COLUMN heartbeat_on`]},{release:"12.19.0",version:31,previous:30,install:[`ALTER TABLE ${a}.job ADD COLUMN blocked boolean NOT NULL DEFAULT false`,`ALTER TABLE ${a}.job ADD COLUMN blocking boolean NOT NULL DEFAULT false`,`ALTER TABLE ${a}.job ADD COLUMN pending_dependencies int NOT NULL DEFAULT 0`,`
        CREATE TABLE IF NOT EXISTS ${a}.job_dependency (
          child_name text NOT NULL,
          child_id uuid NOT NULL,
          parent_name text NOT NULL,
          parent_id uuid NOT NULL,
          PRIMARY KEY (child_name, child_id, parent_name, parent_id)
        )
        `,`CREATE INDEX IF NOT EXISTS job_dep_parent_idx ON ${a}.job_dependency (parent_name, parent_id)`,h[31](a)],uninstall:[`DROP INDEX IF EXISTS ${a}.job_dep_parent_idx`,`DROP TABLE IF EXISTS ${a}.job_dependency`,h[30](a),`SELECT ${a}.job_table_run($cmd$DROP INDEX IF EXISTS ${a}.job_i5$cmd$)`,`SELECT ${a}.job_table_run($cmd$CREATE INDEX job_i5 ON ${a}.job (name, start_after) INCLUDE (priority, created_on, id) WHERE state < 'active'$cmd$)`,`ALTER TABLE ${a}.job DROP COLUMN pending_dependencies`,`ALTER TABLE ${a}.job DROP COLUMN blocking`,`ALTER TABLE ${a}.job DROP COLUMN blocked`]},{release:"12.21.0",version:32,previous:31,install:[`ALTER TABLE ${a}.queue ADD COLUMN notify boolean NOT NULL DEFAULT false`,h[32](a),`ALTER TABLE ${a}.queue ADD COLUMN failed_count int NOT NULL DEFAULT 0`,`ALTER TABLE ${a}.queue ADD COLUMN ready_count int NOT NULL DEFAULT 0`],uninstall:[`ALTER TABLE ${a}.queue DROP COLUMN ready_count`,`ALTER TABLE ${a}.queue DROP COLUMN failed_count`,h[31](a),`ALTER TABLE ${a}.queue DROP COLUMN notify`]},{release:"12.22.0",version:33,previous:32,install:[`ALTER TABLE ${a}.version ADD COLUMN IF NOT EXISTS flow_on timestamp with time zone`,`ALTER TABLE ${a}.bam ALTER COLUMN created_on SET DEFAULT clock_timestamp()`,h[33](a)],async:[`SELECT ${a}.job_table_run_async(
          'flow_resolver_index',
          $VERSION$,
          $$
          CREATE INDEX CONCURRENTLY IF NOT EXISTS job_i9 ON ${a}.job (name, id) WHERE blocking AND state = 'completed'
          $$
        )`,`SELECT ${a}.job_table_run_async(
          'fetch_index_drop',
          $VERSION$,
          $$
          DROP INDEX CONCURRENTLY IF EXISTS ${a}.job_i5
          $$
        )`,`SELECT ${a}.job_table_run_async(
          'fetch_index',
          $VERSION$,
          $$
          CREATE INDEX CONCURRENTLY IF NOT EXISTS job_i5 ON ${a}.job (name, start_after) WHERE state < 'active' AND NOT blocked
          $$
        )`],uninstall:[h[32](a),`SELECT ${a}.job_table_run($cmd$DROP INDEX IF EXISTS ${a}.job_i5$cmd$)`,`SELECT ${a}.job_table_run($cmd$CREATE INDEX job_i5 ON ${a}.job (name, start_after) INCLUDE (priority, created_on, id) WHERE state < 'active' AND NOT blocked$cmd$)`,`SELECT ${a}.job_table_run($cmd$DROP INDEX IF EXISTS ${a}.job_i9$cmd$)`,`ALTER TABLE ${a}.version DROP COLUMN flow_on`]},{release:"12.23.0",version:34,previous:33,install:[`ALTER TABLE ${a}.job ADD COLUMN IF NOT EXISTS source_name text`,`ALTER TABLE ${a}.job ADD COLUMN IF NOT EXISTS source_id uuid`,`ALTER TABLE ${a}.job ADD COLUMN IF NOT EXISTS source_created_on timestamp with time zone`,`ALTER TABLE ${a}.job ADD COLUMN IF NOT EXISTS source_retry_count int`],uninstall:[`ALTER TABLE ${a}.job DROP COLUMN source_name`,`ALTER TABLE ${a}.job DROP COLUMN source_id`,`ALTER TABLE ${a}.job DROP COLUMN source_created_on`,`ALTER TABLE ${a}.job DROP COLUMN source_retry_count`]},{release:"12.24.0",version:35,previous:34,install:[...b?[j[35](a,!0),k[35](a,c)]:[j[35](a,!1),k[35](a,c),l[35](a)],`ALTER TABLE ${a}.queue ADD COLUMN ready_history int[] NOT NULL DEFAULT '{}'`],uninstall:[`ALTER TABLE ${a}.queue DROP COLUMN ready_history`,`DROP TABLE IF EXISTS ${a}.queue_stats`]},{release:"12.24.1",version:36,previous:35,install:[`ALTER TABLE ${a}.bam ALTER COLUMN created_on SET DEFAULT clock_timestamp()`],uninstall:[]},{release:"12.26.0",version:37,previous:36,install:b?[]:[m[37](a)],uninstall:b?[]:[m[36](a)]},{release:"12.28.0",version:38,previous:37,install:b?[]:[h[38](a)],async:b?[{name:"key_strict_fifo_head_index",table:"job",command:`CREATE INDEX CONCURRENTLY IF NOT EXISTS job_i10 ON ${a}.job (name, singleton_key, state DESC, created_on, id)${c?"":" INCLUDE (start_after)"} WHERE state < 'active' AND NOT blocked AND policy = 'key_strict_fifo'`}]:[{name:"key_strict_fifo_head_index",partitionPolicy:"key_strict_fifo",command:`CREATE INDEX CONCURRENTLY IF NOT EXISTS job_i10 ON ${a}.job (name, singleton_key, state DESC, created_on, id) INCLUDE (start_after) WHERE state < 'active' AND NOT blocked AND policy = 'key_strict_fifo'`}],uninstall:b?[`DROP INDEX IF EXISTS ${a}.job_i10`]:[h[33](a),`SELECT ${a}.job_table_run($cmd$DROP INDEX IF EXISTS ${a}.job_i10$cmd$)`]},{release:"12.29.0",version:39,previous:38,install:[`ALTER TABLE ${a}.version ADD COLUMN IF NOT EXISTS reindex_on timestamp with time zone`],uninstall:[`ALTER TABLE ${a}.version DROP COLUMN reindex_on`]},{release:"12.30.0",version:40,previous:39,install:[`ALTER TABLE ${a}.version ADD COLUMN IF NOT EXISTS monitor_backoff_on timestamp with time zone`,`ALTER TABLE ${a}.queue ADD COLUMN IF NOT EXISTS monitor_claim_on timestamp with time zone`,...d?[]:[`UPDATE ${a}.queue SET monitor_claim_on = monitor_on WHERE monitor_claim_on IS NULL`],...b?[]:[h[40](a)]],async:[{name:"fetch_index_priority_build",command:`CREATE INDEX CONCURRENTLY IF NOT EXISTS job_i11 ON ${a}.job (name, priority DESC, created_on, start_after) WHERE state < 'active' AND NOT blocked`},{name:"fetch_index_retire",command:`DROP INDEX CONCURRENTLY IF EXISTS ${a}.job_i5`}].map(a=>b?{...a,table:"job"}:a),uninstall:[...b?[`CREATE INDEX IF NOT EXISTS job_i5 ON ${a}.job (name, start_after) WHERE state < 'active' AND NOT blocked`,`DROP INDEX IF EXISTS ${a}.job_i11`]:[h[38](a),`SELECT ${a}.job_table_run($cmd$CREATE INDEX IF NOT EXISTS job_i5 ON ${a}.job (name, start_after) WHERE state < 'active' AND NOT blocked$cmd$)`,`SELECT ${a}.job_table_run($cmd$DROP INDEX IF EXISTS ${a}.job_i11$cmd$)`],`ALTER TABLE ${a}.queue DROP COLUMN monitor_claim_on`,`ALTER TABLE ${a}.version DROP COLUMN monitor_backoff_on`]},{release:"12.31.0",version:41,previous:40,install:[`ALTER TABLE ${a}.schedule ADD COLUMN IF NOT EXISTS kind text NOT NULL DEFAULT 'cron' CHECK (kind IN ('cron', 'rrule'))`,...d?[]:[`UPDATE ${a}.schedule SET kind = 'rrule'
              WHERE kind = 'cron'
                AND (cron ~* '(^|[[:space:]]|;)FREQ=' OR cron ~* '(^|[[:space:]])(DTSTART|RRULE|RDATE|EXDATE)[;:]')`],`UPDATE ${a}.schedule SET timezone = 'UTC' WHERE timezone IS NULL`,`ALTER TABLE ${a}.schedule ALTER COLUMN timezone SET DEFAULT 'UTC'`,`ALTER TABLE ${a}.schedule ADD COLUMN IF NOT EXISTS last_job_id uuid`],uninstall:[`ALTER TABLE ${a}.schedule DROP COLUMN kind`,`ALTER TABLE ${a}.schedule DROP COLUMN last_job_id`]},{release:"12.33.0",version:42,previous:41,install:[`CREATE OR REPLACE FUNCTION ${a}.job_now()
 RETURNS timestamp with time zone
 LANGUAGE sql
 STABLE
AS $function$
      SELECT pg_catalog.now();
    $function$
`,b?i[42](a):h[42](a)],uninstall:[b?i[41](a):h[40](a),`DROP FUNCTION ${a}.job_now()`]},{release:"12.35.0",version:43,previous:42,install:[`ALTER TABLE ${a}.queue
          ADD COLUMN created_delta int NOT NULL DEFAULT 0,
          ADD COLUMN completed_delta int NOT NULL DEFAULT 0,
          ADD COLUMN failed_delta int NOT NULL DEFAULT 0,
          ADD COLUMN delta_on timestamp with time zone,
          ADD COLUMN delta_seconds int`,`ALTER TABLE ${a}.queue_stats
          ADD COLUMN created_delta int,
          ADD COLUMN completed_delta int,
          ADD COLUMN failed_delta int,
          ADD COLUMN delta_seconds int,
          ADD COLUMN delta_on timestamp with time zone`,`ALTER TABLE ${a}.job
          ADD COLUMN IF NOT EXISTS source_output jsonb,
          ADD COLUMN IF NOT EXISTS source_root_id uuid`,...b?[]:[h[43](a)]],async:[{name:"source_root_index_build",...b?{table:"job"}:{},command:`CREATE INDEX CONCURRENTLY IF NOT EXISTS job_i12 ON ${a}.job (source_root_id) WHERE source_root_id IS NOT NULL`}],uninstall:[...b?[`DROP INDEX IF EXISTS ${a}.job_i12`]:[h[42](a),`SELECT ${a}.job_table_run($cmd$DROP INDEX IF EXISTS ${a}.job_i12$cmd$)`],`ALTER TABLE ${a}.queue
          DROP COLUMN created_delta,
          DROP COLUMN completed_delta,
          DROP COLUMN failed_delta,
          DROP COLUMN delta_on,
          DROP COLUMN delta_seconds`,`ALTER TABLE ${a}.queue_stats
          DROP COLUMN created_delta,
          DROP COLUMN completed_delta,
          DROP COLUMN failed_delta,
          DROP COLUMN delta_seconds,
          DROP COLUMN delta_on`,`ALTER TABLE ${a}.job
          DROP COLUMN source_output,
          DROP COLUMN source_root_id`]},{release:"12.36.0",version:44,previous:43,install:[`CREATE TABLE ${a}.instance (
          id uuid PRIMARY KEY,
          name text,
          host text NOT NULL,
          pid int NOT NULL,
          version text NOT NULL,
          node_version text NOT NULL,
          application_name text,
          heartbeat_seconds int NOT NULL,
          supervise bool NOT NULL,
          schedule bool NOT NULL,
          migrate bool NOT NULL,
          persist_queue_stats bool NOT NULL,
          persist_warnings bool NOT NULL,
          pool_max int,
          pool_total int,
          pool_idle int,
          pool_waiting int,
          workers jsonb NOT NULL DEFAULT '[]'::jsonb,
          metrics jsonb,
          config jsonb NOT NULL DEFAULT '{}'::jsonb,
          crash_restarts int NOT NULL DEFAULT 0,
          crash_restarts_since timestamptz,
          started_on timestamptz NOT NULL DEFAULT now(),
          heartbeat_on timestamptz NOT NULL DEFAULT now(),
          stopped_on timestamptz
        )`,`ALTER TABLE ${a}.queue
          ADD COLUMN blocked_count int NOT NULL DEFAULT 0,
          ADD COLUMN wait_bins int[],
          ADD COLUMN run_bins int[],
          ADD COLUMN ready_oldest_seconds int`,`ALTER TABLE ${a}.queue_stats
          ADD COLUMN wait_bins int[],
          ADD COLUMN run_bins int[],
          ADD COLUMN ready_oldest_seconds int`,`ALTER TABLE ${a}.job ADD COLUMN IF NOT EXISTS trace_context jsonb`],uninstall:[`DROP TABLE ${a}.instance`,`ALTER TABLE ${a}.queue
          DROP COLUMN blocked_count,
          DROP COLUMN wait_bins,
          DROP COLUMN run_bins,
          DROP COLUMN ready_oldest_seconds`,`ALTER TABLE ${a}.queue_stats
          DROP COLUMN wait_bins,
          DROP COLUMN run_bins,
          DROP COLUMN ready_oldest_seconds`,`ALTER TABLE ${a}.job DROP COLUMN trace_context`]},{release:"12.37.0",version:45,previous:44,install:[`ALTER TABLE ${a}.job ADD COLUMN IF NOT EXISTS upsert_by_key bool`,b?`CREATE UNIQUE INDEX job_i13 ON ${a}.job (name, singleton_key) WHERE state = 'created' AND upsert_by_key`:h[45](a)],async:b?[]:[{name:"upsert_index_build",command:`CREATE UNIQUE INDEX CONCURRENTLY IF NOT EXISTS job_i13 ON ${a}.job (name, singleton_key) WHERE state = 'created' AND upsert_by_key`}],uninstall:[...b?[`DROP INDEX IF EXISTS ${a}.job_i13 CASCADE`]:[h[43](a),`SELECT ${a}.job_table_run($cmd$DROP INDEX IF EXISTS ${a}.job_i13$cmd$)`],`ALTER TABLE ${a}.job DROP COLUMN upsert_by_key`]},{release:"12.38.0",version:46,previous:45,install:[`ALTER TABLE ${a}.queue ADD COLUMN IF NOT EXISTS retained_count int, ADD COLUMN IF NOT EXISTS retained_on timestamp with time zone`,...b?[]:[h[46](a)]],async:[{name:"live_index_build",command:`CREATE INDEX CONCURRENTLY IF NOT EXISTS job_i14 ON ${a}.job (name, state, blocked, start_after) WHERE state IN ('created', 'retry', 'active', 'failed')`},{name:"created_index_build",command:`CREATE INDEX CONCURRENTLY IF NOT EXISTS job_i15 ON ${a}.job (name, created_on)`},{name:"completed_index_build",command:`CREATE INDEX CONCURRENTLY IF NOT EXISTS job_i16 ON ${a}.job (name, completed_on) WHERE completed_on IS NOT NULL`},{name:"queued_key_index_build",command:`CREATE INDEX CONCURRENTLY IF NOT EXISTS job_i17 ON ${a}.job (name, singleton_key, created_on) WHERE state < 'active' AND singleton_key IS NOT NULL`}].map(a=>b?{...a,table:"job"}:a).concat(b?[{name:"queue_stats_retention_index_build",table:"queue_stats",command:`CREATE INDEX CONCURRENTLY IF NOT EXISTS queue_stats_i2 ON ${a}.queue_stats (captured_on, id)`}]:[]),uninstall:[...b?[`DROP INDEX IF EXISTS ${a}.queue_stats_i2`,`DROP INDEX IF EXISTS ${a}.job_i17`,`DROP INDEX IF EXISTS ${a}.job_i16`,`DROP INDEX IF EXISTS ${a}.job_i15`,`DROP INDEX IF EXISTS ${a}.job_i14`]:[h[45](a),`SELECT ${a}.job_table_run($cmd$DROP INDEX IF EXISTS ${a}.job_i17$cmd$)`,`SELECT ${a}.job_table_run($cmd$DROP INDEX IF EXISTS ${a}.job_i16$cmd$)`,`SELECT ${a}.job_table_run($cmd$DROP INDEX IF EXISTS ${a}.job_i15$cmd$)`,`SELECT ${a}.job_table_run($cmd$DROP INDEX IF EXISTS ${a}.job_i14$cmd$)`],`ALTER TABLE ${a}.queue DROP COLUMN retained_on, DROP COLUMN retained_count`]},{release:"12.39.0",version:47,previous:46,install:[`ALTER TABLE ${a}.schedule ADD COLUMN IF NOT EXISTS sent_on timestamp with time zone`],uninstall:[`ALTER TABLE ${a}.schedule DROP COLUMN sent_on`]},{release:"12.40.0",version:48,previous:47,install:[`ALTER TABLE ${a}.queue ADD COLUMN IF NOT EXISTS paused_on timestamp with time zone`],uninstall:[`ALTER TABLE ${a}.queue DROP COLUMN paused_on`]},{release:"12.42.0",version:49,previous:48,install:[...b?[]:[h[49](a)]],async:[{name:"group_fetch_index_build",command:`CREATE INDEX CONCURRENTLY IF NOT EXISTS job_i18 ON ${a}.job (name, group_id, priority DESC, created_on, start_after) WHERE state < 'active' AND NOT blocked AND group_id IS NOT NULL`}].map(a=>b?{...a,table:"job"}:a),uninstall:b?[`DROP INDEX IF EXISTS ${a}.job_i18`]:[h[46](a),`SELECT ${a}.job_table_run($cmd$DROP INDEX IF EXISTS ${a}.job_i18$cmd$)`]}]}a.s(["E",0,function(a,c,d,e){let f=(d=d||n(a)).find(a=>a.version===c);(0,b.default)(f,`Version ${c} not found.`);let h=f.async?.length?[`DELETE FROM ${a}.bam WHERE version = ${f.version} AND status <> 'completed'`]:[];return g(a,[...h,...f.uninstall||[]],f.previous,e)},"O",0,function(a,c,d,e){let f=(d=d||n(a)).find(a=>a.previous===c);return(0,b.default)(f,`Version ${c} not found.`),g(a,f.install,f.version,e)},"S",0,function(a,c,d,f,h={}){let{sql:i,concurrent:j}=function(a,c,d,f,h={}){if(d=d||n(a),Number.isInteger(c)&&0!==c){let a=Math.min(...d.map(a=>a.previous));(0,b.default)(c>=a,`Cannot migrate pg-boss schema from version ${c}: the oldest supported starting version is ${a}. Upgrade to a schema at or above that version using an older pg-boss release first.`)}for(let a of h.partitionTables||[])(0,b.default)("object"==typeof a&&null!==a&&"string"==typeof a.tableName&&"string"==typeof a.policy,`partitionTables entries must be { tableName, policy } records, received: ${JSON.stringify(a)}. The string[] form was removed in 12.28.0.`);let i=[],j=d.filter(a=>a.previous>=c);(0,b.default)(j.length>0,`Version ${c} not found.`);let k=j.sort((a,b)=>a.version-b.version).reduce((c,d)=>{if(c.install=c.install.concat(d.install),d.async)if(h.inlineAsync)for(let c of d.async)i.push(...function(a,c,d,f){let g="string"==typeof c,h=g?c:c.command,i=g?h.match(/job_table_run_async\(\s*'([^']+)'/):null,j=g?h.match(/\$\$([\s\S]*?)\$\$/):null,k=g?h.match(/\$\$\s*,\s*'([^']+)'/):null;(0,b.default)(!g||i&&j,`Unable to inline async migration command: ${h}`);let l=g?i[1]:c.name,m=(g?j[1]:c.command).trim();if(!g&&c.table)return[`-- inlined from ${a}.bam (migration v${d}, command: ${l})
${m.replace(/(CREATE (?:UNIQUE )?INDEX CONCURRENTLY)(?! IF NOT EXISTS) /,"$1 IF NOT EXISTS ")}`];let n=g?void 0:c.partitionPolicy,o=f.filter(a=>!n||a.policy===n).map(a=>a.tableName);return(k?[k[1]]:["job_common",...o]).map(b=>{let c=`-- inlined from ${a}.job_table_run_async (migration v${d}, command: ${l})`;return`${c}
${e(m,b).replace(/(CREATE (?:UNIQUE )?INDEX CONCURRENTLY)(?! IF NOT EXISTS) /,"$1 IF NOT EXISTS ")}`})}(a,c,d.version,h.partitionTables||[]));else{let b=d.async.map(b=>(function(a,b,c){if("string"==typeof b)return b.replace(/\$VERSION\$/g,String(c));let d=b.name.replaceAll("'","''");if(b.table)return`INSERT INTO ${a}.bam (name, version, status, table_name, command)
    VALUES ('${d}', ${c}, 'pending', '${b.table.replaceAll("'","''")}', $$${b.command}$$)`;let e=b.partitionPolicy?.replaceAll("'","''");return e?`SELECT ${a}.job_table_run_async(
    '${d}',
    ${c},
    $$${b.command}$$,
    targets.table_name,
    targets.queue_name
  )
  FROM (
    SELECT 'job_common'::text AS table_name, NULL::text AS queue_name
    UNION ALL
    SELECT table_name, name FROM ${a}.queue WHERE partition = true AND policy = '${e}'
  ) targets`:`SELECT ${a}.job_table_run_async('${d}', ${c}, $$${b.command}$$)`})(a,b,d.version));c.install=c.install.concat(b)}return c.version=d.version,c},{install:[],version:c});return{sql:g(a,k.install,k.version,f),concurrent:i}}(a,c,d,f,h);return j.length?`${i}
${j.join(";\n")};`:i},"b",0,function(a){let b=a.map(a=>a.version);return{min:Math.min(...b),max:Math.max(...b)}},"e",0,function(a,b){let c=Number(b.version),d=a.find(a=>a.version===c);return(d?.async??[]).some(a=>{if("string"==typeof a){let d=a.replace(/\$VERSION\$/g,String(c)),g=d.match(/job_table_run_async\(\s*'([^']+)'/),h=d.match(/\$\$([\s\S]*?)\$\$/),i=d.match(/\$\$\s*,\s*'([^']+)'/);return g?.[1]===b.name&&!!h&&(i?b.table===i[1]:!!f(b.table))&&e(h[1],b.table)===b.command}return a.name===b.name&&(a.table?b.table===a.table&&a.command===b.command:f(b.table)&&e(a.command,b.table)===b.command)})},"v",0,function(a){return n(a.schema,a.noTablePartitioning,a.noCoveringIndexes,a.noAddColumnBackfill)}])},99424,a=>{var b=a.i(87769),c=a.i(30531),d=a.i(73123),e=a.i(72940);let f={error:"error",flow:"flow"};class g extends b.default{#a;#b;#c;#d;#e;#f;#g;events=f;constructor(a,b,c){super(),this.#e=a,this.#f=b,this.#g=c,this.#a=!0,this.#b=!1,this.#c=!1}get working(){return this.#c}async start(){!this.#a||(this.#a=!1,this.#b=!1,this.#g.supervise&&(this.#d=new c.f(this.#g.clock,this.#g.flowIntervalSeconds,()=>this.#h()),setImmediate(()=>this.#h()),this.#d.start()))}async stop(){if(!this.#a)for(this.#b=!0,this.#a=!0,this.#d&&(this.#d.stop(),this.#d=void 0);this.#c;)await (0,e.W)(10)}async #h(){if(!this.#a&&!this.#c){this.#c=!0;try{if(this.#g.__test__throw_flow)throw Error(this.#g.__test__throw_flow);this.#g.__test__delay_flow_ms&&await (0,e.W)(this.#g.__test__delay_flow_ms);let a=d.SL(this.#g.schema,this.#g.flowIntervalSeconds),{rows:b}=await this.#e.executeSql(a);this.#d?.anchor(),1===b.length&&await this.#i()}catch(a){this.emit(f.error,a)}finally{this.#c=!1}}}async resolveNow(){for(;this.#c;)await (0,e.W)(10);if(this.#b)return 0;this.#c=!0;try{return await this.#i()}finally{this.#c=!1}}async #i(){let a=await this.#f.getQueues(),b=0;for(let c of Object.values(a.reduce((a,b)=>(a[b.table]=a[b.table]||{table:b.table,names:[]},a[b.table].names.push(b.name),a),{}))){if(this.#b)break;let{table:a}=c,e=[...c.names];for(;e.length;){if(this.#b)return b;let c=e.splice(0,100),g=0,h=0;do{if(this.#b)return b;b+=h=this.#g.noMultiMutationCte?await this.#f.resolveFlowJobsDistributed(a,c):await this.#j(a,c),h>0&&this.emit(f.flow,{table:a,resolved:h})}while(h>=d.g9&&++g<100&&!this.#b)}}return b}async #j(a,b){let c=d.YE(this.#g.schema,a,b),{rows:e}=await this.#e.executeSql(c.text,c.values);return Number(e[0]?.resolved??0)}}a.s(["f",0,g])},49634,a=>{var b=a.i(87769),c=a.i(73123),d=a.i(72940),e=a.i(2350);let f={error:"error",warning:"warning",listening:"listening"},g="listen_notify_unavailable";class h extends b.default{events=f;#a;#b;#c;#d=null;#e=!0;#f=null;#g=0;#h=0;constructor(a,b,c){super(),this.#a=a,this.#b=b,this.#c=c}get available(){return null!==this.#d}async start(){if(this.#e){if(this.#e=!1,this.#c.noListenNotify)return void this.emit(f.warning,{message:`useListenNotify is not supported on the ${this.#c.backend} backend. Continuing with polling only.`,data:{type:g,backend:this.#c.backend}});if("function"!=typeof this.#a.listen)return void this.emit(f.warning,{message:"useListenNotify is enabled but the database connection does not support LISTEN/NOTIFY. Continuing with polling only.",data:{type:g}});await this.#i(this.#h)}}async #i(a){let b,d=()=>!this.#e&&a===this.#h;this.#g++;try{let{rows:a}=await this.#a.executeSql(`SELECT ${c.e0(this.#c.schema)} AS channel`),d=a[0].channel;b=await this.#a.listen(d,a=>this.#b.notifyQueue(a),()=>this.#b.forceFetchLnWorkers())}catch(b){if(!d())return;1===this.#g&&await (0,e.I)({emitter:this,db:this.#a,schema:this.#c.schema,persistWarnings:this.#c.persistWarnings,warningEvent:f.warning,errorEvent:f.error},g,"Failed to start LISTEN/NOTIFY listener. Polling until a retry establishes it.",{type:g,instance:this.#b.instanceId,error:b?.message}),d()&&this.#j(a);return}d()?(this.#d=b,this.emit(f.listening,{attempts:this.#g})):await this.#k(b)}#j(a){if(this.#f)return;let b=(0,d.G)(this.#g-1);this.#f=this.#c.clock.setTimeout(()=>{this.#f=null,this.#i(a).catch(a=>this.emit(f.error,a))},b)}async #k(a){try{await a.close()}catch(a){this.emit(f.error,a)}}async stop(){if(!this.#e&&(this.#e=!0,this.#g=0,this.#h++,this.#f&&(this.#c.clock.clearTimeout(this.#f),this.#f=null),this.#d)){let a=this.#d;this.#d=null,await this.#k(a)}}}a.s(["f",0,h])},73123,38782,a=>{var b=a.i(57328),c=a.i(72940);function d(a){let b=a.indexOf("(");if(-1===b)return null;let c=0;for(let d=b;d<a.length;d++)if("("===a[d])c++;else if(")"===a[d]&&0==--c)return a.slice(b+1,d);return null}let e=/::(?:[a-z_][a-z0-9_$]*\.)?[a-z_][a-z0-9_$]*(?:\[\])?/g;function f(a){return a.toLowerCase().replace(/"/g,"").replace(/\s+/g,"").replace(e,"")}function g(a){return f(a).split(",").filter(Boolean).sort().join(",")}function h(a){let b=function(a){let b=d(a);if(null===b)return null;let c=a.indexOf("(")+b.length+2,e=a.slice(c).match(/^\s*INCLUDE\s*\(/i);if(!e)return null;let f=c+e[0].length-1,g=0;for(let b=f;b<a.length;b++)if("("===a[b])g++;else if(")"===a[b]&&0==--g)return a.slice(f+1,b);return null}(a);return null===b?"":b.replace(e,"").replace(/\s+/g," ").trim()}function i(a){return l(a.toLowerCase().replace(/"/g,"").replace(e,"").replace(/=\s*any\s*\(\s*array\s*\[([^\]]*)\]\s*\)/g,"in ($1)")).replace(/\s+/g,"")}function j(a){let b=d(a);return null===b?"":b.replace(e,"").replace(/\s+/g," ").trim()}function k(a){let b;return l(((b=a.match(/\bWHERE\b/i))?a.slice(b.index+b[0].length):"").replace(e,"").replace(/\s+/g," ").trim())}function l(a){let b=a.trim();for(;function(a){if("("!==a[0])return!1;let b=0;for(let c=0;c<a.length;c++)if("("===a[c])b++;else if(")"===a[c]&&0==--b)return c===a.length-1;return!1}(b);)b=b.slice(1,-1).trim();return b}function m(a){let b=a.replace(/\s+USING\s+btree\s+/i," ").replace(e,"").replace(/\s+/g," ").trim(),c=b.match(/\bWHERE\b/i);if(!c)return b;let d=b.slice(0,c.index+c[0].length),f=l(b.slice(c.index+c[0].length).trim());return`${d} ${f}`}function n(a){let b=a.match(/\$[A-Za-z0-9_]*\$/);if(!b)return"";let c=b[0],d=b.index+c.length,e=a.indexOf(c,d);return -1===e?"":a.slice(d,e)}function o(a){return a.replace(/\s+/g," ").trim()}function p(a){return l(a.toLowerCase().replace(e,"").replace(/\s+/g," ").trim())}function q(a){return a.toLowerCase().replace(/"/g,"").replace(e,"").replace(/\s+/g," ").trim()}a.s(["A",0,function(a){return`
    SELECT c.relname AS "table", a.attname AS "column",
           format_type(a.atttypid, a.atttypmod) AS "type",
           a.attnotnull AS "notNull",
           pg_get_expr(ad.adbin, ad.adrelid) AS "default"
    FROM pg_attribute a
    JOIN pg_class c ON c.oid = a.attrelid
    JOIN pg_namespace n ON n.oid = c.relnamespace
    LEFT JOIN pg_attrdef ad ON ad.adrelid = a.attrelid AND ad.adnum = a.attnum
    WHERE n.nspname = ${(0,c.J)((0,c.w)(a))}
      AND a.attnum > 0 AND NOT a.attisdropped AND c.relkind IN ('r', 'p')
  `},"B",0,function(a){return`
    SELECT p.proname AS name, pg_get_functiondef(p.oid) AS def
    FROM pg_proc p
    JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = ${(0,c.J)((0,c.w)(a))}
  `},"G",0,o,"K",0,n,"L",0,function(a,b="job_state"){return`
    SELECT e.enumlabel AS label
    FROM pg_enum e
    JOIN pg_type t ON t.oid = e.enumtypid
    JOIN pg_namespace n ON n.oid = t.typnamespace
    WHERE n.nspname = ${(0,c.J)((0,c.w)(a))} AND t.typname = '${b}'
    ORDER BY e.enumsortorder
  `},"W",0,function(a){return`
    SELECT c.relname AS "table"
    FROM pg_class c
    JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = ${(0,c.J)((0,c.w)(a))}
      AND c.relkind IN ('r', 'p')
  `},"e",0,function(a={}){var b,c,d;let e=a.indexes?.expected??[],l=a.indexes?.live??[],r=a.indexes?.building??new Set,s=new Map(l.map(a=>[a.name,a])),t=new Set(e.map(a=>a.name)),u=[],v=[],w=[],x=[];for(let b of e){let c=s.get(b.name);if(c)if(c.valid){if(b.keys&&c.def&&!a.indexes?.presenceOnly){let a=j(c.def);if(f(a)){let d=b.predicate??"",e=k(c.def),j=b.include??"",l=h(c.def),n=[];f(b.keys)!==f(a)&&n.push("keys"),g(j)!==g(l)&&n.push("include"),i(d)!==i(e)&&n.push("predicate"),n.length&&x.push({...b,expectedKeys:b.keys,actualKeys:a,expectedInclude:j,actualInclude:l,expectedPredicate:d,actualPredicate:e,actualDefinition:m(c.def),differs:n})}}}else w.push({...b,building:r.has(b.name)});else(r.has(b.name)?v:u).push(b)}let y=new Set(a.tables?.expected??e.map(a=>a.table)),z=l.filter(a=>y.has(a.table)&&!t.has(a.name)&&!a.constraintBacked).map(a=>({name:a.name,table:a.table})),A=new Set(a.tables?.live??[]),B=(a.tables?.expected??[]).filter(a=>!A.has(a)),{missingFunctions:C,mismatchedFunctions:D}=function(a,b,c=!1){let d=new Map(b.map(a=>[a.name,a])),e=[],f=[];for(let b of a){let a=d.get(b.name);if(!a?.def){e.push(b);continue}if(c)continue;let g=o(n(a.def));g&&g!==b.expectedBody&&f.push({...b,actualBody:g,actualDefinition:a.def.replace(/\s+/g," ").trim()})}return{missingFunctions:e,mismatchedFunctions:f}}(a.functions?.expected??[],a.functions?.live??[],a.functions?.presenceOnly),E=a.columns?function(a,b){let c=new Map;for(let a of b){let b=c.get(a.table);b||c.set(a.table,b=new Map),b.set(a.column.toLowerCase(),a)}let d=[];for(let{table:b,columns:e,defaults:f,types:g}of a){let a=c.get(b);if(!a||0===a.size)continue;let h=new Set(e),i=e.filter(b=>!a.has(b)),j=[...a.keys()].filter(a=>!h.has(a)),k=[],l=[],m=[];for(let b of e){let c=a.get(b);if(c){if(f&&void 0!==f[b]){let a=c.default??"";p(f[b])!==p(a)&&k.push({column:b,expected:f[b],actual:a})}if(g&&g[b]){let a=c.type??"";g[b].type!==a&&l.push({column:b,expected:g[b].type,actual:a}),g[b].notNull!==!!c.notNull&&m.push({column:b,expected:g[b].notNull,actual:!!c.notNull})}}}(i.length||j.length||k.length||l.length||m.length)&&d.push({table:b,missingColumns:i,unexpectedColumns:j,defaultMismatches:k,typeMismatches:l,nullabilityMismatches:m})}return d}(a.columns.expected,a.columns.live):[],F=a.constraints?function(a,b){let c=new Map;for(let{table:a,def:d}of b){let b=c.get(a);b||c.set(a,b=[]),b.push(d)}let d=[];for(let{table:b,constraints:e}of a){let a=c.get(b);if(!a||0===a.length)continue;let f=new Set(a.map(q)),g=new Set(e.map(q)),h=e.filter(a=>!f.has(q(a))),i=a.filter(a=>!g.has(q(a)));(h.length||i.length)&&d.push({table:b,missingConstraints:h,unexpectedConstraints:i})}return d}(a.constraints.expected,a.constraints.live):[],G=a.enum?(b=a.enum.name,c=a.enum.expected,0===(d=a.enum.actual).length||c.length===d.length&&c.every((a,b)=>a===d[b])?null:{name:b,expectedValues:[...c],actualValues:d}):null;return{ok:0===B.length&&0===u.length&&0===w.length&&0===x.length&&0===C.length&&0===D.length&&0===E.length&&0===F.length&&null===G,missingTables:B,missing:u,building:v,invalid:w,extraIndexes:z,mismatched:x,missingFunctions:C,mismatchedFunctions:D,columnDrift:E,constraintDrift:F,enumDrift:G}},"f",0,h,"h",0,function(a){return`
    SELECT rel.relname AS "table", pg_get_constraintdef(con.oid) AS def
    FROM pg_constraint con
    JOIN pg_class rel ON rel.oid = con.conrelid
    JOIN pg_namespace n ON n.oid = rel.relnamespace
    WHERE n.nspname = ${(0,c.J)((0,c.w)(a))} AND con.contype <> 'n'
  `},"i",0,function(a){return`
    SELECT c.relname AS name, t.relname AS "table", i.indisvalid AS valid, pg_get_indexdef(i.indexrelid) AS def,
           EXISTS (SELECT 1 FROM pg_constraint con WHERE con.conindid = i.indexrelid) AS "constraintBacked"
    FROM pg_index i
    JOIN pg_class c ON c.oid = i.indexrelid
    JOIN pg_class t ON t.oid = i.indrelid
    JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = ${(0,c.J)((0,c.w)(a))}
  `},"j",0,m,"m",0,k,"n",0,j],38782);let r=JSON.parse('{"_generated":"Generated by scripts/gen-manifest.ts — do not edit by hand. Run `npm run gen:manifest`.","version":49,"schemaToken":"{{schema}}","partitioned":{"tables":["bam","instance","job","job_common","job_dependency","queue","queue_stats","schedule","subscription","version","warning"],"columns":[{"table":"bam","column":"command","type":"text","notNull":true,"default":null},{"table":"bam","column":"completed_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"bam","column":"created_on","type":"timestamp with time zone","notNull":true,"default":"clock_timestamp()"},{"table":"bam","column":"error","type":"text","notNull":false,"default":null},{"table":"bam","column":"id","type":"uuid","notNull":true,"default":"gen_random_uuid()"},{"table":"bam","column":"name","type":"text","notNull":true,"default":null},{"table":"bam","column":"queue","type":"text","notNull":false,"default":null},{"table":"bam","column":"started_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"bam","column":"status","type":"text","notNull":true,"default":"\'pending\'::text"},{"table":"bam","column":"table_name","type":"text","notNull":true,"default":null},{"table":"bam","column":"version","type":"integer","notNull":true,"default":null},{"table":"instance","column":"application_name","type":"text","notNull":false,"default":null},{"table":"instance","column":"config","type":"jsonb","notNull":true,"default":"\'{}\'::jsonb"},{"table":"instance","column":"crash_restarts","type":"integer","notNull":true,"default":"0"},{"table":"instance","column":"crash_restarts_since","type":"timestamp with time zone","notNull":false,"default":null},{"table":"instance","column":"heartbeat_on","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"instance","column":"heartbeat_seconds","type":"integer","notNull":true,"default":null},{"table":"instance","column":"host","type":"text","notNull":true,"default":null},{"table":"instance","column":"id","type":"uuid","notNull":true,"default":null},{"table":"instance","column":"metrics","type":"jsonb","notNull":false,"default":null},{"table":"instance","column":"migrate","type":"boolean","notNull":true,"default":null},{"table":"instance","column":"name","type":"text","notNull":false,"default":null},{"table":"instance","column":"node_version","type":"text","notNull":true,"default":null},{"table":"instance","column":"persist_queue_stats","type":"boolean","notNull":true,"default":null},{"table":"instance","column":"persist_warnings","type":"boolean","notNull":true,"default":null},{"table":"instance","column":"pid","type":"integer","notNull":true,"default":null},{"table":"instance","column":"pool_idle","type":"integer","notNull":false,"default":null},{"table":"instance","column":"pool_max","type":"integer","notNull":false,"default":null},{"table":"instance","column":"pool_total","type":"integer","notNull":false,"default":null},{"table":"instance","column":"pool_waiting","type":"integer","notNull":false,"default":null},{"table":"instance","column":"schedule","type":"boolean","notNull":true,"default":null},{"table":"instance","column":"started_on","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"instance","column":"stopped_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"instance","column":"supervise","type":"boolean","notNull":true,"default":null},{"table":"instance","column":"version","type":"text","notNull":true,"default":null},{"table":"instance","column":"workers","type":"jsonb","notNull":true,"default":"\'[]\'::jsonb"},{"table":"job_common","column":"blocked","type":"boolean","notNull":true,"default":"false"},{"table":"job_common","column":"blocking","type":"boolean","notNull":true,"default":"false"},{"table":"job_common","column":"completed_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"job_common","column":"created_on","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"job_common","column":"data","type":"jsonb","notNull":false,"default":null},{"table":"job_common","column":"dead_letter","type":"text","notNull":false,"default":null},{"table":"job_common","column":"deletion_seconds","type":"integer","notNull":true,"default":"604800"},{"table":"job_common","column":"expire_seconds","type":"integer","notNull":true,"default":"900"},{"table":"job_common","column":"group_id","type":"text","notNull":false,"default":null},{"table":"job_common","column":"group_tier","type":"text","notNull":false,"default":null},{"table":"job_common","column":"heartbeat_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"job_common","column":"heartbeat_seconds","type":"integer","notNull":false,"default":null},{"table":"job_common","column":"id","type":"uuid","notNull":true,"default":"gen_random_uuid()"},{"table":"job_common","column":"keep_until","type":"timestamp with time zone","notNull":true,"default":"(now() + \'336:00:00\'::interval)"},{"table":"job_common","column":"name","type":"text","notNull":true,"default":null},{"table":"job_common","column":"output","type":"jsonb","notNull":false,"default":null},{"table":"job_common","column":"pending_dependencies","type":"integer","notNull":true,"default":"0"},{"table":"job_common","column":"policy","type":"text","notNull":false,"default":null},{"table":"job_common","column":"priority","type":"integer","notNull":true,"default":"0"},{"table":"job_common","column":"retry_backoff","type":"boolean","notNull":true,"default":"false"},{"table":"job_common","column":"retry_count","type":"integer","notNull":true,"default":"0"},{"table":"job_common","column":"retry_delay","type":"integer","notNull":true,"default":"0"},{"table":"job_common","column":"retry_delay_max","type":"integer","notNull":false,"default":null},{"table":"job_common","column":"retry_limit","type":"integer","notNull":true,"default":"2"},{"table":"job_common","column":"singleton_key","type":"text","notNull":false,"default":null},{"table":"job_common","column":"singleton_on","type":"timestamp without time zone","notNull":false,"default":null},{"table":"job_common","column":"source_created_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"job_common","column":"source_id","type":"uuid","notNull":false,"default":null},{"table":"job_common","column":"source_name","type":"text","notNull":false,"default":null},{"table":"job_common","column":"source_output","type":"jsonb","notNull":false,"default":null},{"table":"job_common","column":"source_retry_count","type":"integer","notNull":false,"default":null},{"table":"job_common","column":"source_root_id","type":"uuid","notNull":false,"default":null},{"table":"job_common","column":"start_after","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"job_common","column":"started_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"job_common","column":"state","type":"{{schema}}.job_state","notNull":true,"default":"\'created\'::{{schema}}.job_state"},{"table":"job_common","column":"trace_context","type":"jsonb","notNull":false,"default":null},{"table":"job_common","column":"upsert_by_key","type":"boolean","notNull":false,"default":null},{"table":"job_dependency","column":"child_id","type":"uuid","notNull":true,"default":null},{"table":"job_dependency","column":"child_name","type":"text","notNull":true,"default":null},{"table":"job_dependency","column":"parent_id","type":"uuid","notNull":true,"default":null},{"table":"job_dependency","column":"parent_name","type":"text","notNull":true,"default":null},{"table":"job","column":"blocked","type":"boolean","notNull":true,"default":"false"},{"table":"job","column":"blocking","type":"boolean","notNull":true,"default":"false"},{"table":"job","column":"completed_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"job","column":"created_on","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"job","column":"data","type":"jsonb","notNull":false,"default":null},{"table":"job","column":"dead_letter","type":"text","notNull":false,"default":null},{"table":"job","column":"deletion_seconds","type":"integer","notNull":true,"default":"604800"},{"table":"job","column":"expire_seconds","type":"integer","notNull":true,"default":"900"},{"table":"job","column":"group_id","type":"text","notNull":false,"default":null},{"table":"job","column":"group_tier","type":"text","notNull":false,"default":null},{"table":"job","column":"heartbeat_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"job","column":"heartbeat_seconds","type":"integer","notNull":false,"default":null},{"table":"job","column":"id","type":"uuid","notNull":true,"default":"gen_random_uuid()"},{"table":"job","column":"keep_until","type":"timestamp with time zone","notNull":true,"default":"(now() + \'336:00:00\'::interval)"},{"table":"job","column":"name","type":"text","notNull":true,"default":null},{"table":"job","column":"output","type":"jsonb","notNull":false,"default":null},{"table":"job","column":"pending_dependencies","type":"integer","notNull":true,"default":"0"},{"table":"job","column":"policy","type":"text","notNull":false,"default":null},{"table":"job","column":"priority","type":"integer","notNull":true,"default":"0"},{"table":"job","column":"retry_backoff","type":"boolean","notNull":true,"default":"false"},{"table":"job","column":"retry_count","type":"integer","notNull":true,"default":"0"},{"table":"job","column":"retry_delay","type":"integer","notNull":true,"default":"0"},{"table":"job","column":"retry_delay_max","type":"integer","notNull":false,"default":null},{"table":"job","column":"retry_limit","type":"integer","notNull":true,"default":"2"},{"table":"job","column":"singleton_key","type":"text","notNull":false,"default":null},{"table":"job","column":"singleton_on","type":"timestamp without time zone","notNull":false,"default":null},{"table":"job","column":"source_created_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"job","column":"source_id","type":"uuid","notNull":false,"default":null},{"table":"job","column":"source_name","type":"text","notNull":false,"default":null},{"table":"job","column":"source_output","type":"jsonb","notNull":false,"default":null},{"table":"job","column":"source_retry_count","type":"integer","notNull":false,"default":null},{"table":"job","column":"source_root_id","type":"uuid","notNull":false,"default":null},{"table":"job","column":"start_after","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"job","column":"started_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"job","column":"state","type":"{{schema}}.job_state","notNull":true,"default":"\'created\'::{{schema}}.job_state"},{"table":"job","column":"trace_context","type":"jsonb","notNull":false,"default":null},{"table":"job","column":"upsert_by_key","type":"boolean","notNull":false,"default":null},{"table":"queue_stats","column":"active_count","type":"integer","notNull":true,"default":"0"},{"table":"queue_stats","column":"captured_on","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"queue_stats","column":"completed_delta","type":"integer","notNull":false,"default":null},{"table":"queue_stats","column":"created_delta","type":"integer","notNull":false,"default":null},{"table":"queue_stats","column":"deferred_count","type":"integer","notNull":true,"default":"0"},{"table":"queue_stats","column":"delta_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"queue_stats","column":"delta_seconds","type":"integer","notNull":false,"default":null},{"table":"queue_stats","column":"failed_count","type":"integer","notNull":true,"default":"0"},{"table":"queue_stats","column":"failed_delta","type":"integer","notNull":false,"default":null},{"table":"queue_stats","column":"id","type":"uuid","notNull":true,"default":"gen_random_uuid()"},{"table":"queue_stats","column":"name","type":"text","notNull":true,"default":null},{"table":"queue_stats","column":"queued_count","type":"integer","notNull":true,"default":"0"},{"table":"queue_stats","column":"ready_count","type":"integer","notNull":true,"default":"0"},{"table":"queue_stats","column":"ready_oldest_seconds","type":"integer","notNull":false,"default":null},{"table":"queue_stats","column":"run_bins","type":"integer[]","notNull":false,"default":null},{"table":"queue_stats","column":"total_count","type":"integer","notNull":true,"default":"0"},{"table":"queue_stats","column":"wait_bins","type":"integer[]","notNull":false,"default":null},{"table":"queue","column":"active_count","type":"integer","notNull":true,"default":"0"},{"table":"queue","column":"blocked_count","type":"integer","notNull":true,"default":"0"},{"table":"queue","column":"completed_delta","type":"integer","notNull":true,"default":"0"},{"table":"queue","column":"created_delta","type":"integer","notNull":true,"default":"0"},{"table":"queue","column":"created_on","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"queue","column":"dead_letter","type":"text","notNull":false,"default":null},{"table":"queue","column":"deferred_count","type":"integer","notNull":true,"default":"0"},{"table":"queue","column":"deletion_seconds","type":"integer","notNull":true,"default":null},{"table":"queue","column":"delta_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"queue","column":"delta_seconds","type":"integer","notNull":false,"default":null},{"table":"queue","column":"expire_seconds","type":"integer","notNull":true,"default":null},{"table":"queue","column":"failed_count","type":"integer","notNull":true,"default":"0"},{"table":"queue","column":"failed_delta","type":"integer","notNull":true,"default":"0"},{"table":"queue","column":"heartbeat_seconds","type":"integer","notNull":false,"default":null},{"table":"queue","column":"maintain_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"queue","column":"monitor_claim_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"queue","column":"monitor_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"queue","column":"name","type":"text","notNull":true,"default":null},{"table":"queue","column":"notify","type":"boolean","notNull":true,"default":"false"},{"table":"queue","column":"partition","type":"boolean","notNull":true,"default":null},{"table":"queue","column":"paused_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"queue","column":"policy","type":"text","notNull":true,"default":null},{"table":"queue","column":"queued_count","type":"integer","notNull":true,"default":"0"},{"table":"queue","column":"ready_count","type":"integer","notNull":true,"default":"0"},{"table":"queue","column":"ready_history","type":"integer[]","notNull":true,"default":"\'{}\'::integer[]"},{"table":"queue","column":"ready_oldest_seconds","type":"integer","notNull":false,"default":null},{"table":"queue","column":"retained_count","type":"integer","notNull":false,"default":null},{"table":"queue","column":"retained_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"queue","column":"retention_seconds","type":"integer","notNull":true,"default":null},{"table":"queue","column":"retry_backoff","type":"boolean","notNull":true,"default":null},{"table":"queue","column":"retry_delay","type":"integer","notNull":true,"default":null},{"table":"queue","column":"retry_delay_max","type":"integer","notNull":false,"default":null},{"table":"queue","column":"retry_limit","type":"integer","notNull":true,"default":null},{"table":"queue","column":"run_bins","type":"integer[]","notNull":false,"default":null},{"table":"queue","column":"singletons_active","type":"text[]","notNull":false,"default":null},{"table":"queue","column":"table_name","type":"text","notNull":true,"default":null},{"table":"queue","column":"total_count","type":"integer","notNull":true,"default":"0"},{"table":"queue","column":"updated_on","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"queue","column":"wait_bins","type":"integer[]","notNull":false,"default":null},{"table":"queue","column":"warning_queued","type":"integer","notNull":true,"default":"0"},{"table":"schedule","column":"created_on","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"schedule","column":"cron","type":"text","notNull":true,"default":null},{"table":"schedule","column":"data","type":"jsonb","notNull":false,"default":null},{"table":"schedule","column":"key","type":"text","notNull":true,"default":"\'\'::text"},{"table":"schedule","column":"kind","type":"text","notNull":true,"default":"\'cron\'::text"},{"table":"schedule","column":"last_job_id","type":"uuid","notNull":false,"default":null},{"table":"schedule","column":"name","type":"text","notNull":true,"default":null},{"table":"schedule","column":"options","type":"jsonb","notNull":false,"default":null},{"table":"schedule","column":"sent_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"schedule","column":"timezone","type":"text","notNull":false,"default":"\'UTC\'::text"},{"table":"schedule","column":"updated_on","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"subscription","column":"created_on","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"subscription","column":"event","type":"text","notNull":true,"default":null},{"table":"subscription","column":"name","type":"text","notNull":true,"default":null},{"table":"subscription","column":"updated_on","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"version","column":"bam_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"version","column":"cron_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"version","column":"flow_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"version","column":"monitor_backoff_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"version","column":"reindex_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"version","column":"version","type":"integer","notNull":true,"default":null},{"table":"warning","column":"created_on","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"warning","column":"data","type":"jsonb","notNull":false,"default":null},{"table":"warning","column":"id","type":"uuid","notNull":true,"default":"gen_random_uuid()"},{"table":"warning","column":"message","type":"text","notNull":true,"default":null},{"table":"warning","column":"type","type":"text","notNull":true,"default":null}],"constraints":[{"table":"bam","def":"PRIMARY KEY (id)"},{"table":"instance","def":"PRIMARY KEY (id)"},{"table":"job_common","def":"CHECK ((NOT ((policy = \'key_strict_fifo\'::text) AND (singleton_key IS NULL))))"},{"table":"job_common","def":"FOREIGN KEY (dead_letter) REFERENCES {{schema}}.queue(name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED"},{"table":"job_common","def":"FOREIGN KEY (name) REFERENCES {{schema}}.queue(name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED"},{"table":"job_common","def":"PRIMARY KEY (name, id)"},{"table":"job_dependency","def":"PRIMARY KEY (child_name, child_id, parent_name, parent_id)"},{"table":"job","def":"PRIMARY KEY (name, id)"},{"table":"queue_stats","def":"PRIMARY KEY (id, captured_on)"},{"table":"queue","def":"CHECK ((dead_letter IS DISTINCT FROM name))"},{"table":"queue","def":"FOREIGN KEY (dead_letter) REFERENCES {{schema}}.queue(name)"},{"table":"queue","def":"PRIMARY KEY (name)"},{"table":"schedule","def":"CHECK ((kind = ANY (ARRAY[\'cron\'::text, \'rrule\'::text])))"},{"table":"schedule","def":"FOREIGN KEY (name) REFERENCES {{schema}}.queue(name) ON DELETE CASCADE"},{"table":"schedule","def":"PRIMARY KEY (name, key)"},{"table":"subscription","def":"FOREIGN KEY (name) REFERENCES {{schema}}.queue(name) ON DELETE CASCADE"},{"table":"subscription","def":"PRIMARY KEY (event, name)"},{"table":"version","def":"PRIMARY KEY (version)"},{"table":"warning","def":"PRIMARY KEY (id)"}],"indexes":[{"name":"job_common_i1","table":"job_common","valid":true,"def":"CREATE UNIQUE INDEX job_common_i1 ON {{schema}}.job_common USING btree (name, COALESCE(singleton_key, \'\'::text)) WHERE ((state = \'created\'::{{schema}}.job_state) AND (policy = \'short\'::text))"},{"name":"job_common_i10","table":"job_common","valid":true,"def":"CREATE INDEX job_common_i10 ON {{schema}}.job_common USING btree (name, singleton_key, state DESC, created_on, id) INCLUDE (start_after) WHERE ((state < \'active\'::{{schema}}.job_state) AND (NOT blocked) AND (policy = \'key_strict_fifo\'::text))"},{"name":"job_common_i11","table":"job_common","valid":true,"def":"CREATE INDEX job_common_i11 ON {{schema}}.job_common USING btree (name, priority DESC, created_on, start_after) WHERE ((state < \'active\'::{{schema}}.job_state) AND (NOT blocked))"},{"name":"job_common_i12","table":"job_common","valid":true,"def":"CREATE INDEX job_common_i12 ON {{schema}}.job_common USING btree (source_root_id) WHERE (source_root_id IS NOT NULL)"},{"name":"job_common_i13","table":"job_common","valid":true,"def":"CREATE UNIQUE INDEX job_common_i13 ON {{schema}}.job_common USING btree (name, singleton_key) WHERE ((state = \'created\'::{{schema}}.job_state) AND upsert_by_key)"},{"name":"job_common_i14","table":"job_common","valid":true,"def":"CREATE INDEX job_common_i14 ON {{schema}}.job_common USING btree (name, state, blocked, start_after) WHERE (state = ANY (ARRAY[\'created\'::{{schema}}.job_state, \'retry\'::{{schema}}.job_state, \'active\'::{{schema}}.job_state, \'failed\'::{{schema}}.job_state]))"},{"name":"job_common_i15","table":"job_common","valid":true,"def":"CREATE INDEX job_common_i15 ON {{schema}}.job_common USING btree (name, created_on)"},{"name":"job_common_i16","table":"job_common","valid":true,"def":"CREATE INDEX job_common_i16 ON {{schema}}.job_common USING btree (name, completed_on) WHERE (completed_on IS NOT NULL)"},{"name":"job_common_i17","table":"job_common","valid":true,"def":"CREATE INDEX job_common_i17 ON {{schema}}.job_common USING btree (name, singleton_key, created_on) WHERE ((state < \'active\'::{{schema}}.job_state) AND (singleton_key IS NOT NULL))"},{"name":"job_common_i18","table":"job_common","valid":true,"def":"CREATE INDEX job_common_i18 ON {{schema}}.job_common USING btree (name, group_id, priority DESC, created_on, start_after) WHERE ((state < \'active\'::{{schema}}.job_state) AND (NOT blocked) AND (group_id IS NOT NULL))"},{"name":"job_common_i2","table":"job_common","valid":true,"def":"CREATE UNIQUE INDEX job_common_i2 ON {{schema}}.job_common USING btree (name, COALESCE(singleton_key, \'\'::text)) WHERE ((state = \'active\'::{{schema}}.job_state) AND (policy = \'singleton\'::text))"},{"name":"job_common_i3","table":"job_common","valid":true,"def":"CREATE UNIQUE INDEX job_common_i3 ON {{schema}}.job_common USING btree (name, state, COALESCE(singleton_key, \'\'::text)) WHERE ((state <= \'active\'::{{schema}}.job_state) AND (policy = \'stately\'::text))"},{"name":"job_common_i4","table":"job_common","valid":true,"def":"CREATE UNIQUE INDEX job_common_i4 ON {{schema}}.job_common USING btree (name, singleton_on, COALESCE(singleton_key, \'\'::text)) WHERE ((state <> \'cancelled\'::{{schema}}.job_state) AND (singleton_on IS NOT NULL))"},{"name":"job_common_i6","table":"job_common","valid":true,"def":"CREATE UNIQUE INDEX job_common_i6 ON {{schema}}.job_common USING btree (name, COALESCE(singleton_key, \'\'::text)) WHERE ((state <= \'active\'::{{schema}}.job_state) AND (policy = \'exclusive\'::text))"},{"name":"job_common_i7","table":"job_common","valid":true,"def":"CREATE INDEX job_common_i7 ON {{schema}}.job_common USING btree (name, group_id) WHERE ((state = \'active\'::{{schema}}.job_state) AND (group_id IS NOT NULL))"},{"name":"job_common_i8","table":"job_common","valid":true,"def":"CREATE UNIQUE INDEX job_common_i8 ON {{schema}}.job_common USING btree (name, singleton_key) WHERE ((state = ANY (ARRAY[\'active\'::{{schema}}.job_state, \'retry\'::{{schema}}.job_state, \'failed\'::{{schema}}.job_state])) AND (policy = \'key_strict_fifo\'::text))"},{"name":"job_common_i9","table":"job_common","valid":true,"def":"CREATE INDEX job_common_i9 ON {{schema}}.job_common USING btree (name, id) WHERE (blocking AND (state = \'completed\'::{{schema}}.job_state))"},{"name":"job_dep_parent_idx","table":"job_dependency","valid":true,"def":"CREATE INDEX job_dep_parent_idx ON {{schema}}.job_dependency USING btree (parent_name, parent_id)"},{"name":"queue_stats_i1","table":"queue_stats","valid":true,"def":"CREATE INDEX queue_stats_i1 ON ONLY {{schema}}.queue_stats USING btree (name, captured_on DESC) INCLUDE (deferred_count, queued_count, ready_count, active_count, failed_count, total_count)"},{"name":"warning_i1","table":"warning","valid":true,"def":"CREATE INDEX warning_i1 ON {{schema}}.warning USING btree (created_on DESC)"}],"functions":[{"name":"create_queue","def":"CREATE OR REPLACE FUNCTION {{schema}}.create_queue(queue_name text, options jsonb)\\n RETURNS void\\n LANGUAGE plpgsql\\nAS $function$\\n    DECLARE\\n      tablename varchar := CASE WHEN options->>\'partition\' = \'true\'\\n                            THEN \'j\' || encode(sha224(queue_name::bytea), \'hex\')\\n                            ELSE \'job_common\'\\n                            END;\\n      queue_created_on timestamptz;\\n    BEGIN\\n\\n      WITH q as (\\n        INSERT INTO {{schema}}.queue (\\n          name,\\n          policy,\\n          retry_limit,\\n          retry_delay,\\n          retry_backoff,\\n          retry_delay_max,\\n          expire_seconds,\\n          retention_seconds,\\n          deletion_seconds,\\n          warning_queued,\\n          dead_letter,\\n          partition,\\n          table_name,\\n          heartbeat_seconds,\\n          notify,\\n          created_on,\\n          updated_on\\n        )\\n        VALUES (\\n          queue_name,\\n          options->>\'policy\',\\n          COALESCE((options->>\'retryLimit\')::int, 2),\\n          COALESCE((options->>\'retryDelay\')::int, 0),\\n          COALESCE((options->>\'retryBackoff\')::bool, false),\\n          (options->>\'retryDelayMax\')::int,\\n          COALESCE((options->>\'expireInSeconds\')::int, 900),\\n          COALESCE((options->>\'retentionSeconds\')::int, 1209600),\\n          COALESCE((options->>\'deleteAfterSeconds\')::int, 604800),\\n          COALESCE((options->>\'warningQueueSize\')::int, 0),\\n          options->>\'deadLetter\',\\n          COALESCE((options->>\'partition\')::bool, false),\\n          tablename,\\n          (options->>\'heartbeatSeconds\')::int,\\n          COALESCE((options->>\'notify\')::bool, false),\\n          {{schema}}.job_now(),\\n          {{schema}}.job_now()\\n        )\\n        ON CONFLICT DO NOTHING\\n        RETURNING created_on\\n      )\\n      SELECT created_on into queue_created_on from q;\\n\\n      IF queue_created_on IS NULL OR options->>\'partition\' IS DISTINCT FROM \'true\' THEN\\n        RETURN;\\n      END IF;\\n\\n      EXECUTE format(\'CREATE TABLE {{schema}}.%I (LIKE {{schema}}.job INCLUDING DEFAULTS)\', tablename);\\n\\n      EXECUTE {{schema}}.job_table_format($cmd$ALTER TABLE {{schema}}.job ADD PRIMARY KEY (name, id)$cmd$, tablename);\\n      EXECUTE {{schema}}.job_table_format($cmd$ALTER TABLE {{schema}}.job ADD CONSTRAINT q_fkey FOREIGN KEY (name) REFERENCES {{schema}}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);\\n      EXECUTE {{schema}}.job_table_format($cmd$ALTER TABLE {{schema}}.job ADD CONSTRAINT dlq_fkey FOREIGN KEY (dead_letter) REFERENCES {{schema}}.queue (name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED$cmd$, tablename);\\n\\n      EXECUTE {{schema}}.job_table_format($cmd$CREATE INDEX job_i11 ON {{schema}}.job (name, priority DESC, created_on, start_after) WHERE state < \'active\' AND NOT blocked$cmd$, tablename);\\n      EXECUTE {{schema}}.job_table_format($cmd$CREATE UNIQUE INDEX job_i4 ON {{schema}}.job (name, singleton_on, COALESCE(singleton_key, \'\')) WHERE state <> \'cancelled\' AND singleton_on IS NOT NULL$cmd$, tablename);\\n      EXECUTE {{schema}}.job_table_format($cmd$CREATE INDEX job_i7 ON {{schema}}.job (name, group_id) WHERE state = \'active\' AND group_id IS NOT NULL$cmd$, tablename);\\n      EXECUTE {{schema}}.job_table_format($cmd$CREATE INDEX job_i9 ON {{schema}}.job (name, id) WHERE blocking AND state = \'completed\'$cmd$, tablename);\\n      EXECUTE {{schema}}.job_table_format($cmd$CREATE INDEX job_i12 ON {{schema}}.job (source_root_id) WHERE source_root_id IS NOT NULL$cmd$, tablename);\\n      EXECUTE {{schema}}.job_table_format($cmd$CREATE UNIQUE INDEX job_i13 ON {{schema}}.job (name, singleton_key) WHERE state = \'created\' AND upsert_by_key$cmd$, tablename);\\n      EXECUTE {{schema}}.job_table_format($cmd$CREATE INDEX job_i14 ON {{schema}}.job (name, state, blocked, start_after) WHERE state IN (\'created\', \'retry\', \'active\', \'failed\')$cmd$, tablename);\\n      EXECUTE {{schema}}.job_table_format($cmd$CREATE INDEX job_i15 ON {{schema}}.job (name, created_on)$cmd$, tablename);\\n      EXECUTE {{schema}}.job_table_format($cmd$CREATE INDEX job_i16 ON {{schema}}.job (name, completed_on) WHERE completed_on IS NOT NULL$cmd$, tablename);\\n      EXECUTE {{schema}}.job_table_format($cmd$CREATE INDEX job_i17 ON {{schema}}.job (name, singleton_key, created_on) WHERE state < \'active\' AND singleton_key IS NOT NULL$cmd$, tablename);\\n      EXECUTE {{schema}}.job_table_format($cmd$CREATE INDEX job_i18 ON {{schema}}.job (name, group_id, priority DESC, created_on, start_after) WHERE state < \'active\' AND NOT blocked AND group_id IS NOT NULL$cmd$, tablename);\\n\\n      IF options->>\'policy\' = \'short\' THEN\\n        EXECUTE {{schema}}.job_table_format($cmd$CREATE UNIQUE INDEX job_i1 ON {{schema}}.job (name, COALESCE(singleton_key, \'\')) WHERE state = \'created\' AND policy = \'short\'$cmd$, tablename);\\n      ELSIF options->>\'policy\' = \'singleton\' THEN\\n        EXECUTE {{schema}}.job_table_format($cmd$CREATE UNIQUE INDEX job_i2 ON {{schema}}.job (name, COALESCE(singleton_key, \'\')) WHERE state = \'active\' AND policy = \'singleton\'$cmd$, tablename);\\n      ELSIF options->>\'policy\' = \'stately\' THEN\\n        EXECUTE {{schema}}.job_table_format($cmd$CREATE UNIQUE INDEX job_i3 ON {{schema}}.job (name, state, COALESCE(singleton_key, \'\')) WHERE state <= \'active\' AND policy = \'stately\'$cmd$, tablename);\\n      ELSIF options->>\'policy\' = \'exclusive\' THEN\\n        EXECUTE {{schema}}.job_table_format($cmd$CREATE UNIQUE INDEX job_i6 ON {{schema}}.job (name, COALESCE(singleton_key, \'\')) WHERE state <= \'active\' AND policy = \'exclusive\'$cmd$, tablename);\\n      ELSIF options->>\'policy\' = \'key_strict_fifo\' THEN\\n        EXECUTE {{schema}}.job_table_format($cmd$CREATE UNIQUE INDEX job_i8 ON {{schema}}.job (name, singleton_key) WHERE state IN (\'active\', \'retry\', \'failed\') AND policy = \'key_strict_fifo\'$cmd$, tablename);\\n        EXECUTE {{schema}}.job_table_format($cmd$CREATE INDEX job_i10 ON {{schema}}.job (name, singleton_key, state DESC, created_on, id) INCLUDE (start_after) WHERE state < \'active\' AND NOT blocked AND policy = \'key_strict_fifo\'$cmd$, tablename);\\n        EXECUTE {{schema}}.job_table_format($cmd$ALTER TABLE {{schema}}.job ADD CONSTRAINT job_key_strict_fifo_singleton_key_check CHECK (NOT (policy = \'key_strict_fifo\' AND singleton_key IS NULL))$cmd$, tablename);\\n      END IF;\\n\\n      EXECUTE format(\'ALTER TABLE {{schema}}.%I ADD CONSTRAINT cjc CHECK (name=%L)\', tablename, queue_name);\\n      EXECUTE format(\'ALTER TABLE {{schema}}.job ATTACH PARTITION {{schema}}.%I FOR VALUES IN (%L)\', tablename, queue_name);\\n    END;\\n    $function$\\n"},{"name":"delete_queue","def":"CREATE OR REPLACE FUNCTION {{schema}}.delete_queue(queue_name text)\\n RETURNS void\\n LANGUAGE plpgsql\\nAS $function$\\n    DECLARE\\n      v_table varchar;\\n      v_partition bool;\\n    BEGIN\\n      \\n      SELECT table_name, partition\\n      FROM {{schema}}.queue\\n      WHERE name = queue_name\\n      INTO v_table, v_partition;\\n\\n      IF v_partition THEN\\n        EXECUTE format(\'DROP TABLE IF EXISTS {{schema}}.%I\', v_table);\\n      ELSE\\n        EXECUTE format(\'DELETE FROM {{schema}}.%I WHERE name = %L\', v_table, queue_name);\\n      END IF;\\n    \\n      DELETE FROM {{schema}}.queue WHERE name = queue_name;\\n    END;\\n    $function$\\n"},{"name":"job_now","def":"CREATE OR REPLACE FUNCTION {{schema}}.job_now()\\n RETURNS timestamp with time zone\\n LANGUAGE sql\\n STABLE\\nAS $function$\\n      SELECT pg_catalog.now();\\n    $function$\\n"},{"name":"job_table_format","def":"CREATE OR REPLACE FUNCTION {{schema}}.job_table_format(command text, table_name text)\\n RETURNS text\\n LANGUAGE sql\\n IMMUTABLE\\nAS $function$\\n      SELECT format(\\n        regexp_replace(\\n          regexp_replace(command, \'\\\\.job\\\\y\', \'.%1$I\', \'g\'),\\n          \'\\\\yjob_i(\\\\d+)\', \'%1$s_i\\\\1\', \'g\'\\n        ),\\n        table_name\\n      );\\n    $function$\\n"},{"name":"job_table_run","def":"CREATE OR REPLACE FUNCTION {{schema}}.job_table_run(command text, tbl_name text DEFAULT NULL::text, queue_name text DEFAULT NULL::text)\\n RETURNS void\\n LANGUAGE plpgsql\\nAS $function$\\n    DECLARE\\n      tbl RECORD;\\n    BEGIN\\n      IF queue_name IS NOT NULL THEN\\n        SELECT table_name INTO tbl_name FROM {{schema}}.queue WHERE name = queue_name;\\n      END IF;\\n\\n      IF tbl_name IS NOT NULL THEN\\n        EXECUTE {{schema}}.job_table_format(command, tbl_name);\\n        RETURN;\\n      END IF;\\n\\n      EXECUTE {{schema}}.job_table_format(command, \'job_common\');\\n\\n      FOR tbl IN SELECT table_name FROM {{schema}}.queue WHERE partition = true\\n      LOOP\\n        EXECUTE {{schema}}.job_table_format(command, tbl.table_name);\\n      END LOOP;\\n    END;\\n    $function$\\n"},{"name":"job_table_run_async","def":"CREATE OR REPLACE FUNCTION {{schema}}.job_table_run_async(command_name text, version integer, command text, tbl_name text DEFAULT NULL::text, queue_name text DEFAULT NULL::text)\\n RETURNS void\\n LANGUAGE plpgsql\\nAS $function$\\n    BEGIN\\n      IF queue_name IS NOT NULL THEN\\n        SELECT table_name INTO tbl_name FROM {{schema}}.queue WHERE name = queue_name;\\n      END IF;\\n\\n      IF tbl_name IS NOT NULL THEN\\n        INSERT INTO {{schema}}.bam (name, version, status, queue, table_name, command)\\n        VALUES (\\n          command_name,\\n          version,\\n          \'pending\',\\n          queue_name,\\n          tbl_name,\\n          {{schema}}.job_table_format(command, tbl_name)\\n        );\\n        RETURN;\\n      END IF;\\n\\n      INSERT INTO {{schema}}.bam (name, version, status, queue, table_name, command)\\n      SELECT\\n        command_name,\\n        version,\\n        \'pending\',\\n        NULL,\\n        \'job_common\',\\n        {{schema}}.job_table_format(command, \'job_common\')\\n      UNION ALL\\n      SELECT\\n        command_name,\\n        version,\\n        \'pending\',\\n        queue.name,\\n        queue.table_name,\\n        {{schema}}.job_table_format(command, queue.table_name)\\n      FROM {{schema}}.queue\\n      WHERE partition = true;\\n    END;\\n    $function$\\n"}],"enum":["created","retry","active","completed","cancelled","failed"]},"nonPartitioned":{"tables":["bam","instance","job","job_dependency","queue","queue_stats","schedule","subscription","version","warning"],"columns":[{"table":"bam","column":"command","type":"text","notNull":true,"default":null},{"table":"bam","column":"completed_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"bam","column":"created_on","type":"timestamp with time zone","notNull":true,"default":"clock_timestamp()"},{"table":"bam","column":"error","type":"text","notNull":false,"default":null},{"table":"bam","column":"id","type":"uuid","notNull":true,"default":"gen_random_uuid()"},{"table":"bam","column":"name","type":"text","notNull":true,"default":null},{"table":"bam","column":"queue","type":"text","notNull":false,"default":null},{"table":"bam","column":"started_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"bam","column":"status","type":"text","notNull":true,"default":"\'pending\'::text"},{"table":"bam","column":"table_name","type":"text","notNull":true,"default":null},{"table":"bam","column":"version","type":"integer","notNull":true,"default":null},{"table":"instance","column":"application_name","type":"text","notNull":false,"default":null},{"table":"instance","column":"config","type":"jsonb","notNull":true,"default":"\'{}\'::jsonb"},{"table":"instance","column":"crash_restarts","type":"integer","notNull":true,"default":"0"},{"table":"instance","column":"crash_restarts_since","type":"timestamp with time zone","notNull":false,"default":null},{"table":"instance","column":"heartbeat_on","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"instance","column":"heartbeat_seconds","type":"integer","notNull":true,"default":null},{"table":"instance","column":"host","type":"text","notNull":true,"default":null},{"table":"instance","column":"id","type":"uuid","notNull":true,"default":null},{"table":"instance","column":"metrics","type":"jsonb","notNull":false,"default":null},{"table":"instance","column":"migrate","type":"boolean","notNull":true,"default":null},{"table":"instance","column":"name","type":"text","notNull":false,"default":null},{"table":"instance","column":"node_version","type":"text","notNull":true,"default":null},{"table":"instance","column":"persist_queue_stats","type":"boolean","notNull":true,"default":null},{"table":"instance","column":"persist_warnings","type":"boolean","notNull":true,"default":null},{"table":"instance","column":"pid","type":"integer","notNull":true,"default":null},{"table":"instance","column":"pool_idle","type":"integer","notNull":false,"default":null},{"table":"instance","column":"pool_max","type":"integer","notNull":false,"default":null},{"table":"instance","column":"pool_total","type":"integer","notNull":false,"default":null},{"table":"instance","column":"pool_waiting","type":"integer","notNull":false,"default":null},{"table":"instance","column":"schedule","type":"boolean","notNull":true,"default":null},{"table":"instance","column":"started_on","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"instance","column":"stopped_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"instance","column":"supervise","type":"boolean","notNull":true,"default":null},{"table":"instance","column":"version","type":"text","notNull":true,"default":null},{"table":"instance","column":"workers","type":"jsonb","notNull":true,"default":"\'[]\'::jsonb"},{"table":"job_dependency","column":"child_id","type":"uuid","notNull":true,"default":null},{"table":"job_dependency","column":"child_name","type":"text","notNull":true,"default":null},{"table":"job_dependency","column":"parent_id","type":"uuid","notNull":true,"default":null},{"table":"job_dependency","column":"parent_name","type":"text","notNull":true,"default":null},{"table":"job","column":"blocked","type":"boolean","notNull":true,"default":"false"},{"table":"job","column":"blocking","type":"boolean","notNull":true,"default":"false"},{"table":"job","column":"completed_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"job","column":"created_on","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"job","column":"data","type":"jsonb","notNull":false,"default":null},{"table":"job","column":"dead_letter","type":"text","notNull":false,"default":null},{"table":"job","column":"deletion_seconds","type":"integer","notNull":true,"default":"604800"},{"table":"job","column":"expire_seconds","type":"integer","notNull":true,"default":"900"},{"table":"job","column":"group_id","type":"text","notNull":false,"default":null},{"table":"job","column":"group_tier","type":"text","notNull":false,"default":null},{"table":"job","column":"heartbeat_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"job","column":"heartbeat_seconds","type":"integer","notNull":false,"default":null},{"table":"job","column":"id","type":"uuid","notNull":true,"default":"gen_random_uuid()"},{"table":"job","column":"keep_until","type":"timestamp with time zone","notNull":true,"default":"(now() + \'336:00:00\'::interval)"},{"table":"job","column":"name","type":"text","notNull":true,"default":null},{"table":"job","column":"output","type":"jsonb","notNull":false,"default":null},{"table":"job","column":"pending_dependencies","type":"integer","notNull":true,"default":"0"},{"table":"job","column":"policy","type":"text","notNull":false,"default":null},{"table":"job","column":"priority","type":"integer","notNull":true,"default":"0"},{"table":"job","column":"retry_backoff","type":"boolean","notNull":true,"default":"false"},{"table":"job","column":"retry_count","type":"integer","notNull":true,"default":"0"},{"table":"job","column":"retry_delay","type":"integer","notNull":true,"default":"0"},{"table":"job","column":"retry_delay_max","type":"integer","notNull":false,"default":null},{"table":"job","column":"retry_limit","type":"integer","notNull":true,"default":"2"},{"table":"job","column":"singleton_key","type":"text","notNull":false,"default":null},{"table":"job","column":"singleton_on","type":"timestamp without time zone","notNull":false,"default":null},{"table":"job","column":"source_created_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"job","column":"source_id","type":"uuid","notNull":false,"default":null},{"table":"job","column":"source_name","type":"text","notNull":false,"default":null},{"table":"job","column":"source_output","type":"jsonb","notNull":false,"default":null},{"table":"job","column":"source_retry_count","type":"integer","notNull":false,"default":null},{"table":"job","column":"source_root_id","type":"uuid","notNull":false,"default":null},{"table":"job","column":"start_after","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"job","column":"started_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"job","column":"state","type":"{{schema}}.job_state","notNull":true,"default":"\'created\'::{{schema}}.job_state"},{"table":"job","column":"trace_context","type":"jsonb","notNull":false,"default":null},{"table":"job","column":"upsert_by_key","type":"boolean","notNull":false,"default":null},{"table":"queue_stats","column":"active_count","type":"integer","notNull":true,"default":"0"},{"table":"queue_stats","column":"captured_on","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"queue_stats","column":"completed_delta","type":"integer","notNull":false,"default":null},{"table":"queue_stats","column":"created_delta","type":"integer","notNull":false,"default":null},{"table":"queue_stats","column":"deferred_count","type":"integer","notNull":true,"default":"0"},{"table":"queue_stats","column":"delta_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"queue_stats","column":"delta_seconds","type":"integer","notNull":false,"default":null},{"table":"queue_stats","column":"failed_count","type":"integer","notNull":true,"default":"0"},{"table":"queue_stats","column":"failed_delta","type":"integer","notNull":false,"default":null},{"table":"queue_stats","column":"id","type":"uuid","notNull":true,"default":"gen_random_uuid()"},{"table":"queue_stats","column":"name","type":"text","notNull":true,"default":null},{"table":"queue_stats","column":"queued_count","type":"integer","notNull":true,"default":"0"},{"table":"queue_stats","column":"ready_count","type":"integer","notNull":true,"default":"0"},{"table":"queue_stats","column":"ready_oldest_seconds","type":"integer","notNull":false,"default":null},{"table":"queue_stats","column":"run_bins","type":"integer[]","notNull":false,"default":null},{"table":"queue_stats","column":"total_count","type":"integer","notNull":true,"default":"0"},{"table":"queue_stats","column":"wait_bins","type":"integer[]","notNull":false,"default":null},{"table":"queue","column":"active_count","type":"integer","notNull":true,"default":"0"},{"table":"queue","column":"blocked_count","type":"integer","notNull":true,"default":"0"},{"table":"queue","column":"completed_delta","type":"integer","notNull":true,"default":"0"},{"table":"queue","column":"created_delta","type":"integer","notNull":true,"default":"0"},{"table":"queue","column":"created_on","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"queue","column":"dead_letter","type":"text","notNull":false,"default":null},{"table":"queue","column":"deferred_count","type":"integer","notNull":true,"default":"0"},{"table":"queue","column":"deletion_seconds","type":"integer","notNull":true,"default":null},{"table":"queue","column":"delta_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"queue","column":"delta_seconds","type":"integer","notNull":false,"default":null},{"table":"queue","column":"expire_seconds","type":"integer","notNull":true,"default":null},{"table":"queue","column":"failed_count","type":"integer","notNull":true,"default":"0"},{"table":"queue","column":"failed_delta","type":"integer","notNull":true,"default":"0"},{"table":"queue","column":"heartbeat_seconds","type":"integer","notNull":false,"default":null},{"table":"queue","column":"maintain_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"queue","column":"monitor_claim_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"queue","column":"monitor_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"queue","column":"name","type":"text","notNull":true,"default":null},{"table":"queue","column":"notify","type":"boolean","notNull":true,"default":"false"},{"table":"queue","column":"partition","type":"boolean","notNull":true,"default":null},{"table":"queue","column":"paused_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"queue","column":"policy","type":"text","notNull":true,"default":null},{"table":"queue","column":"queued_count","type":"integer","notNull":true,"default":"0"},{"table":"queue","column":"ready_count","type":"integer","notNull":true,"default":"0"},{"table":"queue","column":"ready_history","type":"integer[]","notNull":true,"default":"\'{}\'::integer[]"},{"table":"queue","column":"ready_oldest_seconds","type":"integer","notNull":false,"default":null},{"table":"queue","column":"retained_count","type":"integer","notNull":false,"default":null},{"table":"queue","column":"retained_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"queue","column":"retention_seconds","type":"integer","notNull":true,"default":null},{"table":"queue","column":"retry_backoff","type":"boolean","notNull":true,"default":null},{"table":"queue","column":"retry_delay","type":"integer","notNull":true,"default":null},{"table":"queue","column":"retry_delay_max","type":"integer","notNull":false,"default":null},{"table":"queue","column":"retry_limit","type":"integer","notNull":true,"default":null},{"table":"queue","column":"run_bins","type":"integer[]","notNull":false,"default":null},{"table":"queue","column":"singletons_active","type":"text[]","notNull":false,"default":null},{"table":"queue","column":"table_name","type":"text","notNull":true,"default":null},{"table":"queue","column":"total_count","type":"integer","notNull":true,"default":"0"},{"table":"queue","column":"updated_on","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"queue","column":"wait_bins","type":"integer[]","notNull":false,"default":null},{"table":"queue","column":"warning_queued","type":"integer","notNull":true,"default":"0"},{"table":"schedule","column":"created_on","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"schedule","column":"cron","type":"text","notNull":true,"default":null},{"table":"schedule","column":"data","type":"jsonb","notNull":false,"default":null},{"table":"schedule","column":"key","type":"text","notNull":true,"default":"\'\'::text"},{"table":"schedule","column":"kind","type":"text","notNull":true,"default":"\'cron\'::text"},{"table":"schedule","column":"last_job_id","type":"uuid","notNull":false,"default":null},{"table":"schedule","column":"name","type":"text","notNull":true,"default":null},{"table":"schedule","column":"options","type":"jsonb","notNull":false,"default":null},{"table":"schedule","column":"sent_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"schedule","column":"timezone","type":"text","notNull":false,"default":"\'UTC\'::text"},{"table":"schedule","column":"updated_on","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"subscription","column":"created_on","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"subscription","column":"event","type":"text","notNull":true,"default":null},{"table":"subscription","column":"name","type":"text","notNull":true,"default":null},{"table":"subscription","column":"updated_on","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"version","column":"bam_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"version","column":"cron_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"version","column":"flow_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"version","column":"monitor_backoff_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"version","column":"reindex_on","type":"timestamp with time zone","notNull":false,"default":null},{"table":"version","column":"version","type":"integer","notNull":true,"default":null},{"table":"warning","column":"created_on","type":"timestamp with time zone","notNull":true,"default":"now()"},{"table":"warning","column":"data","type":"jsonb","notNull":false,"default":null},{"table":"warning","column":"id","type":"uuid","notNull":true,"default":"gen_random_uuid()"},{"table":"warning","column":"message","type":"text","notNull":true,"default":null},{"table":"warning","column":"type","type":"text","notNull":true,"default":null}],"constraints":[{"table":"bam","def":"PRIMARY KEY (id)"},{"table":"instance","def":"PRIMARY KEY (id)"},{"table":"job_dependency","def":"PRIMARY KEY (child_name, child_id, parent_name, parent_id)"},{"table":"job","def":"CHECK ((NOT ((policy = \'key_strict_fifo\'::text) AND (singleton_key IS NULL))))"},{"table":"job","def":"FOREIGN KEY (dead_letter) REFERENCES {{schema}}.queue(name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED"},{"table":"job","def":"FOREIGN KEY (name) REFERENCES {{schema}}.queue(name) ON DELETE RESTRICT DEFERRABLE INITIALLY DEFERRED"},{"table":"job","def":"PRIMARY KEY (name, id)"},{"table":"queue_stats","def":"PRIMARY KEY (id)"},{"table":"queue","def":"CHECK ((dead_letter IS DISTINCT FROM name))"},{"table":"queue","def":"FOREIGN KEY (dead_letter) REFERENCES {{schema}}.queue(name)"},{"table":"queue","def":"PRIMARY KEY (name)"},{"table":"schedule","def":"CHECK ((kind = ANY (ARRAY[\'cron\'::text, \'rrule\'::text])))"},{"table":"schedule","def":"FOREIGN KEY (name) REFERENCES {{schema}}.queue(name) ON DELETE CASCADE"},{"table":"schedule","def":"PRIMARY KEY (name, key)"},{"table":"subscription","def":"FOREIGN KEY (name) REFERENCES {{schema}}.queue(name) ON DELETE CASCADE"},{"table":"subscription","def":"PRIMARY KEY (event, name)"},{"table":"version","def":"PRIMARY KEY (version)"},{"table":"warning","def":"PRIMARY KEY (id)"}],"indexes":[{"name":"job_dep_parent_idx","table":"job_dependency","valid":true,"def":"CREATE INDEX job_dep_parent_idx ON {{schema}}.job_dependency USING btree (parent_name, parent_id)"},{"name":"job_i1","table":"job","valid":true,"def":"CREATE UNIQUE INDEX job_i1 ON {{schema}}.job USING btree (name, COALESCE(singleton_key, \'\'::text)) WHERE ((state = \'created\'::{{schema}}.job_state) AND (policy = \'short\'::text))"},{"name":"job_i10","table":"job","valid":true,"def":"CREATE INDEX job_i10 ON {{schema}}.job USING btree (name, singleton_key, state DESC, created_on, id) INCLUDE (start_after) WHERE ((state < \'active\'::{{schema}}.job_state) AND (NOT blocked) AND (policy = \'key_strict_fifo\'::text))"},{"name":"job_i11","table":"job","valid":true,"def":"CREATE INDEX job_i11 ON {{schema}}.job USING btree (name, priority DESC, created_on, start_after) WHERE ((state < \'active\'::{{schema}}.job_state) AND (NOT blocked))"},{"name":"job_i12","table":"job","valid":true,"def":"CREATE INDEX job_i12 ON {{schema}}.job USING btree (source_root_id) WHERE (source_root_id IS NOT NULL)"},{"name":"job_i13","table":"job","valid":true,"def":"CREATE UNIQUE INDEX job_i13 ON {{schema}}.job USING btree (name, singleton_key) WHERE ((state = \'created\'::{{schema}}.job_state) AND upsert_by_key)"},{"name":"job_i14","table":"job","valid":true,"def":"CREATE INDEX job_i14 ON {{schema}}.job USING btree (name, state, blocked, start_after) WHERE (state = ANY (ARRAY[\'created\'::{{schema}}.job_state, \'retry\'::{{schema}}.job_state, \'active\'::{{schema}}.job_state, \'failed\'::{{schema}}.job_state]))"},{"name":"job_i15","table":"job","valid":true,"def":"CREATE INDEX job_i15 ON {{schema}}.job USING btree (name, created_on)"},{"name":"job_i16","table":"job","valid":true,"def":"CREATE INDEX job_i16 ON {{schema}}.job USING btree (name, completed_on) WHERE (completed_on IS NOT NULL)"},{"name":"job_i17","table":"job","valid":true,"def":"CREATE INDEX job_i17 ON {{schema}}.job USING btree (name, singleton_key, created_on) WHERE ((state < \'active\'::{{schema}}.job_state) AND (singleton_key IS NOT NULL))"},{"name":"job_i18","table":"job","valid":true,"def":"CREATE INDEX job_i18 ON {{schema}}.job USING btree (name, group_id, priority DESC, created_on, start_after) WHERE ((state < \'active\'::{{schema}}.job_state) AND (NOT blocked) AND (group_id IS NOT NULL))"},{"name":"job_i2","table":"job","valid":true,"def":"CREATE UNIQUE INDEX job_i2 ON {{schema}}.job USING btree (name, COALESCE(singleton_key, \'\'::text)) WHERE ((state = \'active\'::{{schema}}.job_state) AND (policy = \'singleton\'::text))"},{"name":"job_i3","table":"job","valid":true,"def":"CREATE UNIQUE INDEX job_i3 ON {{schema}}.job USING btree (name, state, COALESCE(singleton_key, \'\'::text)) WHERE ((state <= \'active\'::{{schema}}.job_state) AND (policy = \'stately\'::text))"},{"name":"job_i4","table":"job","valid":true,"def":"CREATE UNIQUE INDEX job_i4 ON {{schema}}.job USING btree (name, singleton_on, COALESCE(singleton_key, \'\'::text)) WHERE ((state <> \'cancelled\'::{{schema}}.job_state) AND (singleton_on IS NOT NULL))"},{"name":"job_i6","table":"job","valid":true,"def":"CREATE UNIQUE INDEX job_i6 ON {{schema}}.job USING btree (name, COALESCE(singleton_key, \'\'::text)) WHERE ((state <= \'active\'::{{schema}}.job_state) AND (policy = \'exclusive\'::text))"},{"name":"job_i7","table":"job","valid":true,"def":"CREATE INDEX job_i7 ON {{schema}}.job USING btree (name, group_id) WHERE ((state = \'active\'::{{schema}}.job_state) AND (group_id IS NOT NULL))"},{"name":"job_i8","table":"job","valid":true,"def":"CREATE UNIQUE INDEX job_i8 ON {{schema}}.job USING btree (name, singleton_key) WHERE ((state = ANY (ARRAY[\'active\'::{{schema}}.job_state, \'retry\'::{{schema}}.job_state, \'failed\'::{{schema}}.job_state])) AND (policy = \'key_strict_fifo\'::text))"},{"name":"job_i9","table":"job","valid":true,"def":"CREATE INDEX job_i9 ON {{schema}}.job USING btree (name, id) WHERE (blocking AND (state = \'completed\'::{{schema}}.job_state))"},{"name":"queue_stats_i1","table":"queue_stats","valid":true,"def":"CREATE INDEX queue_stats_i1 ON {{schema}}.queue_stats USING btree (name, captured_on DESC) INCLUDE (deferred_count, queued_count, ready_count, active_count, failed_count, total_count)"},{"name":"queue_stats_i2","table":"queue_stats","valid":true,"def":"CREATE INDEX queue_stats_i2 ON {{schema}}.queue_stats USING btree (captured_on, id)"},{"name":"warning_i1","table":"warning","valid":true,"def":"CREATE INDEX warning_i1 ON {{schema}}.warning USING btree (created_on DESC)"}],"functions":[{"name":"create_queue","def":"CREATE OR REPLACE FUNCTION {{schema}}.create_queue(queue_name text, options jsonb)\\n RETURNS void\\n LANGUAGE plpgsql\\nAS $function$\\n      BEGIN\\n        INSERT INTO {{schema}}.queue (\\n          name,\\n          policy,\\n          retry_limit,\\n          retry_delay,\\n          retry_backoff,\\n          retry_delay_max,\\n          expire_seconds,\\n          retention_seconds,\\n          deletion_seconds,\\n          warning_queued,\\n          dead_letter,\\n          partition,\\n          table_name,\\n          heartbeat_seconds,\\n          created_on,\\n          updated_on\\n        )\\n        VALUES (\\n          queue_name,\\n          options->>\'policy\',\\n          COALESCE((options->>\'retryLimit\')::int, 2),\\n          COALESCE((options->>\'retryDelay\')::int, 0),\\n          COALESCE((options->>\'retryBackoff\')::bool, false),\\n          (options->>\'retryDelayMax\')::int,\\n          COALESCE((options->>\'expireInSeconds\')::int, 900),\\n          COALESCE((options->>\'retentionSeconds\')::int, 1209600),\\n          COALESCE((options->>\'deleteAfterSeconds\')::int, 604800),\\n          COALESCE((options->>\'warningQueueSize\')::int, 0),\\n          options->>\'deadLetter\',\\n          false,\\n          \'job\',\\n          (options->>\'heartbeatSeconds\')::int,\\n          {{schema}}.job_now(),\\n          {{schema}}.job_now()\\n        )\\n        ON CONFLICT DO NOTHING;\\n      END;\\n      $function$\\n"},{"name":"delete_queue","def":"CREATE OR REPLACE FUNCTION {{schema}}.delete_queue(queue_name text)\\n RETURNS void\\n LANGUAGE plpgsql\\nAS $function$\\n    BEGIN\\n      DELETE FROM {{schema}}.job WHERE name = queue_name;\\n      DELETE FROM {{schema}}.queue WHERE name = queue_name;\\n    END;\\n    $function$\\n"},{"name":"job_now","def":"CREATE OR REPLACE FUNCTION {{schema}}.job_now()\\n RETURNS timestamp with time zone\\n LANGUAGE sql\\n STABLE\\nAS $function$\\n      SELECT pg_catalog.now();\\n    $function$\\n"}],"enum":["created","retry","active","completed","cancelled","failed"]}}'),s=Object.freeze({created:"created",retry:"retry",active:"active",completed:"completed",cancelled:"cancelled",failed:"failed"}),t=Object.freeze({standard:"standard",short:"short",singleton:"singleton",stately:"stately",exclusive:"exclusive",key_strict_fifo:"key_strict_fifo"}),u=Object.freeze({cron:"cron",rrule:"rrule"}),v=Object.freeze({skip:"skip",once:"once"}),w=Object.freeze({minute:"minute",second:"second"}),x=`state IN ('${s.created}', '${s.retry}', '${s.active}', '${s.failed}')`,y=`state IN ('${s.completed}', '${s.cancelled}')`,z="job_common";function A(a,c){let d=c.flatMap(a=>a.split(";")).map(a=>a.trim().replace(/\s+/g," ")).filter(Boolean).map(a=>{let c=a.match(/^ALTER TABLE \S+ ADD PRIMARY KEY (\(.+\))$/i);if(c)return`PRIMARY KEY ${c[1]}`;if(c=a.match(/^ALTER TABLE \S+ ADD CONSTRAINT (\S+) (.+)$/i))return`CONSTRAINT ${c[1]} ${c[2]}`;if(c=a.match(/^CREATE (UNIQUE )?INDEX (?:IF NOT EXISTS )?(\S+) ON \S+ (\(.+)$/i))return(0,b.default)(!/\bINCLUDE\s*\(/i.test(c[3]),`inlineIntoCreateTable: covering index ${c[2]} has no inline form`),`${c[1]??""}INDEX ${c[2]} ${c[3]}`;throw Error(`inlineIntoCreateTable: cannot inline: ${a}`)}),e=a.lastIndexOf(")");return(0,b.default)(e>0,"inlineIntoCreateTable: no column list to extend"),`${a.slice(0,e).trimEnd()},
      ${d.join(",\n      ")}
    ${a.slice(e)}`}function B(a){return`CREATE SCHEMA IF NOT EXISTS ${a}`}function C(a){return`
    CREATE TYPE ${a}.job_state AS ENUM (
      '${s.created}',
      '${s.retry}',
      '${s.active}',
      '${s.completed}',
      '${s.cancelled}',
      '${s.failed}'
    )
  `}let D="pgboss.test_clock";function E(a){return`${a}.__pgboss_test_clock`}function F(a){return`SELECT COALESCE(CASE WHEN current_setting('${D}', true) = 'on' THEN (SELECT c.now FROM ${E(a)} c LIMIT 1) END, pg_catalog.now());`}function G(a,b={}){let{replace:c=!1,body:d="SELECT pg_catalog.now();"}=b;return`
    CREATE ${c?"OR REPLACE ":""}FUNCTION ${a}.job_now()
    RETURNS timestamp with time zone AS
    $$
      ${d}
    $$
    LANGUAGE sql STABLE;
  `}function H(a){return`
    CREATE TABLE ${a}.version (
      version int primary key,
      cron_on timestamp with time zone,
      bam_on timestamp with time zone,
      flow_on timestamp with time zone,
      reindex_on timestamp with time zone,
      monitor_backoff_on timestamp with time zone
    )
  `}function I(a){return`
    CREATE TABLE ${a}.queue (
      name text NOT NULL,
      policy text NOT NULL,
      retry_limit int NOT NULL,
      retry_delay int NOT NULL,
      retry_backoff bool NOT NULL,
      retry_delay_max int,
      expire_seconds int NOT NULL,
      retention_seconds int NOT NULL,
      deletion_seconds int NOT NULL,
      dead_letter text REFERENCES ${a}.queue (name) CHECK (dead_letter IS DISTINCT FROM name),
      partition bool NOT NULL,
      table_name text NOT NULL,
      deferred_count int NOT NULL default 0,
      blocked_count int NOT NULL default 0,
      queued_count int NOT NULL default 0,
      ready_count int NOT NULL default 0,
      warning_queued int NOT NULL default 0,
      active_count int NOT NULL default 0,
      failed_count int NOT NULL default 0,
      total_count int NOT NULL default 0,
      retained_count int,
      retained_on timestamp with time zone,
      created_delta int NOT NULL default 0,
      completed_delta int NOT NULL default 0,
      failed_delta int NOT NULL default 0,
      delta_on timestamp with time zone,
      delta_seconds int,
      wait_bins int[],
      run_bins int[],
      ready_oldest_seconds int,
      ready_history int[] NOT NULL default '{}',
      heartbeat_seconds int,
      notify bool NOT NULL DEFAULT false,
      paused_on timestamp with time zone,
      singletons_active text[],
      monitor_claim_on timestamp with time zone,
      monitor_on timestamp with time zone,
      maintain_on timestamp with time zone,
      created_on timestamp with time zone not null default now(),
      updated_on timestamp with time zone not null default now(),
      PRIMARY KEY (name)
    )
  `}function J(a){return`
    CREATE TABLE ${a}.schedule (
      name text REFERENCES ${a}.queue ON DELETE CASCADE,
      key text not null DEFAULT '',
      kind text not null DEFAULT '${u.cron}' CHECK (kind IN ('${u.cron}', '${u.rrule}')),
      cron text not null,
      timezone text DEFAULT 'UTC',
      data jsonb,
      options jsonb,
      created_on timestamp with time zone not null default now(),
      updated_on timestamp with time zone not null default now(),
      last_job_id uuid,
      sent_on timestamp with time zone,
      PRIMARY KEY (name, key)
    )
  `}function K(a){return`
    CREATE TABLE ${a}.subscription (
      event text not null,
      name text not null REFERENCES ${a}.queue ON DELETE CASCADE,
      created_on timestamp with time zone not null default now(),
      updated_on timestamp with time zone not null default now(),
      PRIMARY KEY(event, name)
    )
  `}function L(a){return`
    CREATE TABLE ${a}.bam (
      id uuid PRIMARY KEY default gen_random_uuid(),
      name text NOT NULL,
      version int NOT NULL,
      status text NOT NULL DEFAULT 'pending',
      queue text,
      table_name text NOT NULL,
      command text NOT NULL,
      error text,
      created_on timestamp with time zone NOT NULL DEFAULT clock_timestamp(),
      started_on timestamp with time zone,
      completed_on timestamp with time zone
    )
  `}function M(a){return`
    CREATE TABLE ${a}.warning (
      id uuid PRIMARY KEY default gen_random_uuid(),
      type text NOT NULL,
      message text NOT NULL,
      data jsonb,
      created_on timestamp with time zone NOT NULL DEFAULT now()
    )
  `}function N(a){return`CREATE INDEX warning_i1 ON ${a}.warning (created_on DESC)`}function O(a){return`
    CREATE TABLE ${a}.job_dependency (
      child_name text NOT NULL,
      child_id uuid NOT NULL,
      parent_name text NOT NULL,
      parent_id uuid NOT NULL,
      PRIMARY KEY (child_name, child_id, parent_name, parent_id)
    )
  `}function P(a,b,c){return`
    DELETE FROM ${a}.instance
    WHERE id IN (
      SELECT id FROM ${a}.instance
      WHERE id IN (
        SELECT id FROM (
          SELECT id, row_number() OVER (ORDER BY started_on DESC, id DESC) as n
          FROM ${a}.instance
          WHERE ${b} AND (stopped_on IS NOT NULL OR heartbeat_on < ${a}.job_now() - heartbeat_seconds * 3 * interval '1 second')
        ) ranked
        WHERE n > ${c}
      )
      FOR UPDATE SKIP LOCKED
    )
  `}function Q(a){return`
    me AS (SELECT id, started_on FROM ${a}.instance WHERE id = $1),
    slot AS (
      SELECT i.*
      FROM ${a}.instance i, me
      WHERE i.id <> me.id
        AND i.host = $3
        AND (i.name = $2 OR (i.name IS NULL AND $2::text IS NULL))
        AND i.started_on < me.started_on
        AND i.heartbeat_on <= me.started_on
        AND NOT (i.pid = $4 AND i.started_on >= $5::timestamptz)
    ),
    boundary AS (SELECT max(started_on) as at FROM slot WHERE stopped_on IS NOT NULL),
    streak AS (
      SELECT s.*
      FROM slot s, boundary b
      WHERE s.stopped_on IS NULL
        AND (b.at IS NULL OR s.started_on > b.at)
    )`}function R(a){return`(heartbeat_on < ${a}.job_now() - heartbeat_seconds * 3 * interval '1 second'
        OR (pid = $4 AND heartbeat_on < $5::timestamptz))`}let S=`id, name, host, pid, version, node_version, heartbeat_seconds,
      supervise, schedule, migrate, persist_queue_stats, persist_warnings,
      pool_max, pool_total, pool_idle, pool_waiting, workers, metrics, config, application_name, started_on, heartbeat_on`,T=`$1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17::text::jsonb, $18::text::jsonb, $19::text::jsonb,
      current_setting('application_name')`,U=`pool_max = EXCLUDED.pool_max,
        pool_total = EXCLUDED.pool_total,
        pool_idle = EXCLUDED.pool_idle,
        pool_waiting = EXCLUDED.pool_waiting,
        workers = EXCLUDED.workers,
        metrics = EXCLUDED.metrics,
        heartbeat_on = EXCLUDED.heartbeat_on`;function V(a){return`CREATE INDEX IF NOT EXISTS job_dep_parent_idx ON ${a}.job_dependency (parent_name, parent_id)`}function W(a){return`
    CREATE TABLE ${a}.instance (
      id uuid PRIMARY KEY,
      name text,
      host text NOT NULL,
      pid int NOT NULL,
      version text NOT NULL,
      node_version text NOT NULL,
      application_name text,
      heartbeat_seconds int NOT NULL,
      supervise bool NOT NULL,
      schedule bool NOT NULL,
      migrate bool NOT NULL,
      persist_queue_stats bool NOT NULL,
      persist_warnings bool NOT NULL,
      pool_max int,
      pool_total int,
      pool_idle int,
      pool_waiting int,
      workers jsonb NOT NULL DEFAULT '[]'::jsonb,
      metrics jsonb,
      config jsonb NOT NULL DEFAULT '{}'::jsonb,
      crash_restarts int NOT NULL DEFAULT 0,
      crash_restarts_since timestamptz,
      started_on timestamptz NOT NULL DEFAULT now(),
      heartbeat_on timestamptz NOT NULL DEFAULT now(),
      stopped_on timestamptz
    )
  `}function X(a,b=!1){return`
    CREATE TABLE ${a}.job (
      id uuid not null default gen_random_uuid(),
      name text not null,
      priority integer not null default(0),
      data jsonb,
      state ${a}.job_state not null default '${s.created}',
      retry_limit integer not null default 2,
      retry_count integer not null default 0,
      retry_delay integer not null default 0,
      retry_backoff boolean not null default false,
      retry_delay_max integer,
      expire_seconds int not null default 900,
      deletion_seconds int not null default 604800,
      singleton_key text,
      singleton_on timestamp without time zone,
      group_id text,
      group_tier text,
      start_after timestamp with time zone not null default now(),
      created_on timestamp with time zone not null default now(),
      started_on timestamp with time zone,
      completed_on timestamp with time zone,
      keep_until timestamp with time zone NOT NULL default now() + interval '1209600',
      output jsonb,
      dead_letter text,
      policy text,
      heartbeat_on timestamp with time zone,
      heartbeat_seconds int,
      blocked boolean not null default false,
      blocking boolean not null default false,
      pending_dependencies int not null default 0,
      source_name text,
      source_id uuid,
      source_created_on timestamp with time zone,
      source_retry_count int,
      source_output jsonb,
      source_root_id uuid,
      trace_context jsonb,
      upsert_by_key bool
    ) ${b?"":"PARTITION BY LIST (name)"}
  `}let Y='id, name, data, retry_count as "retryCount", expire_seconds as "expireInSeconds", heartbeat_seconds as "heartbeatSeconds", group_id as "groupId", group_tier as "groupTier"',Z=`${Y},
  policy,
  state,
  priority,
  retry_limit as "retryLimit",
  retry_delay as "retryDelay",
  retry_backoff as "retryBackoff",
  retry_delay_max as "retryDelayMax",
  start_after as "startAfter",
  started_on as "startedOn",
  singleton_key as "singletonKey",
  singleton_on as "singletonOn",
  deletion_seconds as "deleteAfterSeconds",
  heartbeat_on as "heartbeatOn",
  created_on as "createdOn",
  completed_on as "completedOn",
  keep_until as "keepUntil",
  dead_letter as "deadLetter",
  blocked,
  blocking,
  pending_dependencies as "pendingDependencies",
  output,
  source_name as "sourceName",
  source_id as "sourceId",
  source_created_on as "sourceCreatedOn",
  source_retry_count as "sourceRetryCount",
  source_output as "sourceOutput",
  source_root_id as "sourceRootId"
`;function $(a,b=!1,c=!1){return`
    ${ad(a,b)};
    ${ae(a,b)};
    ${af(a)};
    ${ag(a)};
    ${ah(a)};
    ${ak(a)};
    ${al(a)};
    ${am(a,c)};
    ${an(a)};
    ${ai(a)};
    ${aj(a,c)};
    ${ao(a)};
    ${ap(a)};
    ${aq(a)};
    ${ar(a)};
    ${as(a)};
    ${at(a)};
    ${au(a)};
    ${av(a)};
    ${aw(a)};
  `}function _(a,b=!1){return b?`
      CREATE FUNCTION ${a}.create_queue(queue_name text, options jsonb)
      RETURNS VOID AS
      $$
      BEGIN
        INSERT INTO ${a}.queue (
          name,
          policy,
          retry_limit,
          retry_delay,
          retry_backoff,
          retry_delay_max,
          expire_seconds,
          retention_seconds,
          deletion_seconds,
          warning_queued,
          dead_letter,
          partition,
          table_name,
          heartbeat_seconds,
          created_on,
          updated_on
        )
        VALUES (
          queue_name,
          options->>'policy',
          COALESCE((options->>'retryLimit')::int, 2),
          COALESCE((options->>'retryDelay')::int, 0),
          COALESCE((options->>'retryBackoff')::bool, false),
          (options->>'retryDelayMax')::int,
          COALESCE((options->>'expireInSeconds')::int, 900),
          COALESCE((options->>'retentionSeconds')::int, 1209600),
          COALESCE((options->>'deleteAfterSeconds')::int, 604800),
          COALESCE((options->>'warningQueueSize')::int, 0),
          options->>'deadLetter',
          false,
          'job',
          (options->>'heartbeatSeconds')::int,
          ${a}.job_now(),
          ${a}.job_now()
        )
        ON CONFLICT DO NOTHING;
      END;
      $$
      LANGUAGE plpgsql;
    `:`
    CREATE FUNCTION ${a}.create_queue(queue_name text, options jsonb)
    RETURNS VOID AS
    $$
    DECLARE
      tablename varchar := CASE WHEN options->>'partition' = 'true'
                            THEN 'j' || encode(sha224(queue_name::bytea), 'hex')
                            ELSE '${z}'
                            END;
      queue_created_on timestamptz;
    BEGIN

      WITH q as (
        INSERT INTO ${a}.queue (
          name,
          policy,
          retry_limit,
          retry_delay,
          retry_backoff,
          retry_delay_max,
          expire_seconds,
          retention_seconds,
          deletion_seconds,
          warning_queued,
          dead_letter,
          partition,
          table_name,
          heartbeat_seconds,
          notify,
          created_on,
          updated_on
        )
        VALUES (
          queue_name,
          options->>'policy',
          COALESCE((options->>'retryLimit')::int, 2),
          COALESCE((options->>'retryDelay')::int, 0),
          COALESCE((options->>'retryBackoff')::bool, false),
          (options->>'retryDelayMax')::int,
          COALESCE((options->>'expireInSeconds')::int, 900),
          COALESCE((options->>'retentionSeconds')::int, 1209600),
          COALESCE((options->>'deleteAfterSeconds')::int, 604800),
          COALESCE((options->>'warningQueueSize')::int, 0),
          options->>'deadLetter',
          COALESCE((options->>'partition')::bool, false),
          tablename,
          (options->>'heartbeatSeconds')::int,
          COALESCE((options->>'notify')::bool, false),
          ${a}.job_now(),
          ${a}.job_now()
        )
        ON CONFLICT DO NOTHING
        RETURNING created_on
      )
      SELECT created_on into queue_created_on from q;

      IF queue_created_on IS NULL OR options->>'partition' IS DISTINCT FROM 'true' THEN
        RETURN;
      END IF;

      EXECUTE format('CREATE TABLE ${a}.%I (LIKE ${a}.job INCLUDING DEFAULTS)', tablename);

      EXECUTE ${a}.job_table_format($cmd$${ac(a)}$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$${ad(a)}$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$${ae(a)}$cmd$, tablename);

      EXECUTE ${a}.job_table_format($cmd$${aj(a)}$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$${ai(a)}$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$${ao(a)}$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$${ap(a)}$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$${aq(a)}$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$${ar(a)}$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$${as(a)}$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$${at(a)}$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$${au(a)}$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$${av(a)}$cmd$, tablename);
      EXECUTE ${a}.job_table_format($cmd$${aw(a)}$cmd$, tablename);

      IF options->>'policy' = 'short' THEN
        EXECUTE ${a}.job_table_format($cmd$${af(a)}$cmd$, tablename);
      ELSIF options->>'policy' = 'singleton' THEN
        EXECUTE ${a}.job_table_format($cmd$${ag(a)}$cmd$, tablename);
      ELSIF options->>'policy' = 'stately' THEN
        EXECUTE ${a}.job_table_format($cmd$${ah(a)}$cmd$, tablename);
      ELSIF options->>'policy' = 'exclusive' THEN
        EXECUTE ${a}.job_table_format($cmd$${ak(a)}$cmd$, tablename);
      ELSIF options->>'policy' = '${t.key_strict_fifo}' THEN
        EXECUTE ${a}.job_table_format($cmd$${al(a)}$cmd$, tablename);
        EXECUTE ${a}.job_table_format($cmd$${am(a)}$cmd$, tablename);
        EXECUTE ${a}.job_table_format($cmd$${an(a)}$cmd$, tablename);
      END IF;

      EXECUTE format('ALTER TABLE ${a}.%I ADD CONSTRAINT cjc CHECK (name=%L)', tablename, queue_name);
      EXECUTE format('ALTER TABLE ${a}.job ATTACH PARTITION ${a}.%I FOR VALUES IN (%L)', tablename, queue_name);
    END;
    $$
    LANGUAGE plpgsql;
  `}function aa(a,b=!1){let c=b?`DELETE FROM ${a}.job WHERE name = queue_name;`:`
      SELECT table_name, partition
      FROM ${a}.queue
      WHERE name = queue_name
      INTO v_table, v_partition;

      IF v_partition THEN
        EXECUTE format('DROP TABLE IF EXISTS ${a}.%I', v_table);
      ELSE
        EXECUTE format('DELETE FROM ${a}.%I WHERE name = %L', v_table, queue_name);
      END IF;
    `,d=b?"":`
    DECLARE
      v_table varchar;
      v_partition bool;`;return`
    CREATE FUNCTION ${a}.delete_queue(queue_name text)
    RETURNS VOID AS
    $$${d}
    BEGIN
      ${c}
      DELETE FROM ${a}.queue WHERE name = queue_name;
    END;
    $$
    LANGUAGE plpgsql;
  `}function ab(a){return`('pgboss_' || left(encode(sha224('${(0,c.A)(a)}'::bytea), 'hex'), 24))`}function ac(a){return`ALTER TABLE ${a}.job ADD PRIMARY KEY (name, id)`}function ad(a,b=!1){return`ALTER TABLE ${a}.job ADD CONSTRAINT q_fkey FOREIGN KEY (name) REFERENCES ${a}.queue (name) ON DELETE RESTRICT${b?"":" DEFERRABLE INITIALLY DEFERRED"}`}function ae(a,b=!1){return`ALTER TABLE ${a}.job ADD CONSTRAINT dlq_fkey FOREIGN KEY (dead_letter) REFERENCES ${a}.queue (name) ON DELETE RESTRICT${b?"":" DEFERRABLE INITIALLY DEFERRED"}`}function af(a){return`CREATE UNIQUE INDEX job_i1 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = '${s.created}' AND policy = '${t.short}'`}function ag(a){return`CREATE UNIQUE INDEX job_i2 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state = '${s.active}' AND policy = '${t.singleton}'`}function ah(a){return`CREATE UNIQUE INDEX job_i3 ON ${a}.job (name, state, COALESCE(singleton_key, '')) WHERE state <= '${s.active}' AND policy = '${t.stately}'`}function ai(a){return`CREATE UNIQUE INDEX job_i4 ON ${a}.job (name, singleton_on, COALESCE(singleton_key, '')) WHERE state <> '${s.cancelled}' AND singleton_on IS NOT NULL`}function aj(a,b=!1){return`CREATE INDEX job_i11 ON ${a}.job (name, priority DESC, created_on, start_after) WHERE state < '${s.active}' AND NOT blocked`}function ak(a){return`CREATE UNIQUE INDEX job_i6 ON ${a}.job (name, COALESCE(singleton_key, '')) WHERE state <= '${s.active}' AND policy = '${t.exclusive}'`}function al(a){return`CREATE UNIQUE INDEX job_i8 ON ${a}.job (name, singleton_key) WHERE state IN ('${s.active}', '${s.retry}', '${s.failed}') AND policy = '${t.key_strict_fifo}'`}function am(a,b=!1){return`CREATE INDEX job_i10 ON ${a}.job (name, singleton_key, state DESC, created_on, id)${b?"":" INCLUDE (start_after)"} WHERE state < '${s.active}' AND NOT blocked AND policy = '${t.key_strict_fifo}'`}function an(a){return`ALTER TABLE ${a}.job ADD CONSTRAINT job_key_strict_fifo_singleton_key_check CHECK (NOT (policy = '${t.key_strict_fifo}' AND singleton_key IS NULL))`}function ao(a){return`CREATE INDEX job_i7 ON ${a}.job (name, group_id) WHERE state = '${s.active}' AND group_id IS NOT NULL`}function ap(a){return`CREATE INDEX job_i9 ON ${a}.job (name, id) WHERE blocking AND state = '${s.completed}'`}function aq(a){return`CREATE INDEX job_i12 ON ${a}.job (source_root_id) WHERE source_root_id IS NOT NULL`}function ar(a){return`CREATE UNIQUE INDEX job_i13 ON ${a}.job (name, singleton_key) WHERE state = '${s.created}' AND upsert_by_key`}function as(a){return`CREATE INDEX job_i14 ON ${a}.job (name, state, blocked, start_after) WHERE ${x}`}function at(a){return`CREATE INDEX job_i15 ON ${a}.job (name, created_on)`}function au(a){return`CREATE INDEX job_i16 ON ${a}.job (name, completed_on) WHERE completed_on IS NOT NULL`}function av(a){return`CREATE INDEX job_i17 ON ${a}.job (name, singleton_key, created_on) WHERE state < '${s.active}' AND singleton_key IS NOT NULL`}function aw(a){return`CREATE INDEX job_i18 ON ${a}.job (name, group_id, priority DESC, created_on, start_after) WHERE state < '${s.active}' AND NOT blocked AND group_id IS NOT NULL`}function ax(a,b,c){return`
    UPDATE ${a}.version
    SET ${b} = ${a}.job_now()
    WHERE EXTRACT( EPOCH FROM (${a}.job_now() - COALESCE(${b}, ${a}.job_now() - interval '1 week') ) ) >= ${c}
    RETURNING ${b} as claimed_on
  `}function ay(a){return`ORDER BY name FOR NO KEY UPDATE${a?" SKIP LOCKED":""}`}function az(a){return`(SELECT retained_on FROM ${a}.queue WHERE name = $1)`}let aA=`
  name,
  key,
  kind,
  cron,
  COALESCE(timezone, 'UTC') as timezone,
  data,
  options,
  created_on as "createdOn",
  updated_on as "updatedOn",
  last_job_id as "lastJobId"
`,aB=`
  event,
  name,
  created_on as "createdOn",
  updated_on as "updatedOn"
`;function aC(a,b=!1){return`
    CREATE TABLE ${a}.queue_stats (
      id uuid NOT NULL DEFAULT gen_random_uuid(),
      name text NOT NULL,
      deferred_count int NOT NULL DEFAULT 0,
      queued_count   int NOT NULL DEFAULT 0,
      ready_count    int NOT NULL DEFAULT 0,
      active_count   int NOT NULL DEFAULT 0,
      failed_count   int NOT NULL DEFAULT 0,
      total_count    int NOT NULL DEFAULT 0,
      created_delta   int,
      completed_delta int,
      failed_delta    int,
      delta_seconds   int,
      delta_on        timestamptz,
      wait_bins       int[],
      run_bins        int[],
      ready_oldest_seconds int,
      captured_on timestamptz NOT NULL DEFAULT now(),
      ${b?"PRIMARY KEY (id)":"PRIMARY KEY (id, captured_on)"}
    ) ${b?"":"PARTITION BY RANGE (captured_on)"}
  `}function aD(a,b=!1){return`CREATE INDEX queue_stats_i1 ON ${a}.queue_stats (name, captured_on DESC) ${b?"":"INCLUDE (deferred_count, queued_count, ready_count, active_count, failed_count, total_count)"}`}function aE(a){return`CREATE INDEX queue_stats_i2 ON ${a}.queue_stats (captured_on, id)`}function aF(a){return`
    DO $$
    DECLARE
      d date;
      i int;
      part_name text;
    BEGIN
      FOR i IN 0..1 LOOP
        d := (${a}.job_now() AT TIME ZONE 'UTC')::date + i;
        part_name := 'queue_stats_' || to_char(d, 'YYYYMMDD');
        IF NOT EXISTS (
          SELECT 1 FROM pg_class c
          JOIN pg_namespace n ON n.oid = c.relnamespace
          WHERE n.nspname = ${(0,c.J)((0,c.w)(a))} AND c.relname = part_name
        ) THEN
          LOCK TABLE ONLY ${a}.queue_stats IN ACCESS EXCLUSIVE MODE;
          EXECUTE format(
            'CREATE TABLE IF NOT EXISTS ${a}.%I PARTITION OF ${a}.queue_stats FOR VALUES FROM (%L) TO (%L)',
            part_name,
            to_char(d, 'YYYY-MM-DD') || ' 00:00:00+00',
            to_char(d + 1, 'YYYY-MM-DD') || ' 00:00:00+00'
          );
        END IF;
      END LOOP;
    END;
    $$
  `}function aG(a){return`to_char(${a} AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.US"Z"')`}let aH={max:a=>`max(${a})::int`,min:a=>`min(${a})::int`,avg:a=>`round(avg(${a}))::int`};function aI(a,b){return`INSERT INTO ${a}.version(version) VALUES ('${b}')`}function aJ(a,b){let{schema:c,table:d,name:e,limit:f}=b;return`next AS (
        SELECT ${a.selectCols}
        FROM candidates c
        JOIN ${c}.${d} j ON j.name = '${e}' AND j.id = c.id
        WHERE ${a.baseConditions}
        ORDER BY c.priority desc, c.created_on
        LIMIT ${f}
        ${a.lockClause}
      )`}function aK(a,b,c){return a.push(b),`$${a.length}::${c}`}function aL(a,b){let{schema:c,table:d,name:e,policy:f,limit:g,includeMetadata:h,includeTraceContext:i=!1,ignoreStartAfter:j=!1,groupConcurrency:k,minPriority:l,maxPriority:m}=a,n=f===t.key_strict_fifo,o=f===t.singleton||f===t.stately,p=g>1&&o,q=null!=a.ignoreGroups&&a.ignoreGroups.length>0,r=null!=k,u=null!=l,v=null!=m,w=r?"number"==typeof k?{default:k}:k:null,x=r&&w?.tiers&&Object.keys(w.tiers).length>0,y=r&&!x&&w?.default===1,z=r&&!y,A=function(a){let{ignoreGroups:b,groupConcurrency:c,minPriority:d,maxPriority:e}=a,f=null!=b&&b.length>0,g=null!=c,h=null!=d,i=null!=e,j=g?"number"==typeof c?{default:c}:c:null,k=j?.tiers&&Object.keys(j.tiers).length>0,l=[],m=0,n="",o="",p="",q="",r="";return f&&(m++,n=`$${m}::text[]`,l.push(b)),g&&j&&(m++,o=`$${m}::int`,l.push(j.default),k&&(m++,p=`$${m}::text::jsonb`,l.push(JSON.stringify(j.tiers)))),h&&(m++,q=`$${m}::int`,l.push(d)),i&&(m++,r=`$${m}::int`,l.push(e)),{values:l,ignoreGroupsParam:n,defaultGroupLimitParam:o,tiersParam:p,minPriorityParam:q,maxPriorityParam:r}}(a),B=x?`COALESCE((${A.tiersParam} ->> group_tier)::int, ${A.defaultGroupLimitParam})`:A.defaultGroupLimitParam,C=z?"COALESCE(((SELECT counts FROM active_group_count_map) ->> j.group_id)::int, 0)":"",D=["j.id",p?"j.singleton_key":"",r?"j.group_id, j.group_tier":"",p||r?"j.priority, j.created_on":"",z?`${C} as active_cnt`:""].filter(Boolean).join(", "),E=z?`active_group_count_map AS MATERIALIZED (
        SELECT COALESCE(jsonb_object_agg(group_id, active_cnt), '{}'::jsonb) as counts
        FROM (
          SELECT group_id, COUNT(*)::int as active_cnt
          FROM ${c}.${d}
          WHERE name = '${e}' AND state = '${s.active}' AND group_id IS NOT NULL
          GROUP BY group_id
        ) active_groups
      ), `:"",F=r?y?`(j.group_id IS NULL
            OR NOT EXISTS (
              SELECT 1
              FROM ${c}.${d} active_group_probe
              WHERE active_group_probe.name = '${e}'
                AND active_group_probe.state = '${s.active}'
                AND active_group_probe.group_id IS NOT NULL
                AND active_group_probe.group_id = j.group_id
            ))`:`(j.group_id IS NULL
            OR ${C} < ${B})`:"",G=q?`(j.group_id IS NULL OR j.group_id <> ALL(${A.ignoreGroupsParam}))`:"",H=n?`strict_fifo_heads AS MATERIALIZED (
        SELECT DISTINCT ON (h.singleton_key) h.id
        FROM ${c}.${d} h
        WHERE h.name = '${e}'
          AND h.state < '${s.active}'
          AND NOT h.blocked
          AND h.policy = '${t.key_strict_fifo}'
          ${!j?`AND h.start_after <= ${c}.job_now()`:""}
        ORDER BY h.singleton_key, h.state DESC, h.created_on, h.id
      ), `:"",I=`NOT EXISTS (SELECT 1 FROM ${c}.queue pq WHERE pq.name = '${e}' AND pq.paused_on IS NOT NULL)`,J=j?"":`j.start_after <= ${c}.job_now()`,K=u?`j.priority >= ${A.minPriorityParam}`:"",L=v?`j.priority <= ${A.maxPriorityParam}`:"",M=a=>[`${a}.name = '${e}'`,`${a}.state < '${s.active}'`,`NOT ${a}.blocked`,I,!j?`${a}.start_after <= ${c}.job_now()`:"",u?`${a}.priority >= ${A.minPriorityParam}`:"",v?`${a}.priority <= ${A.maxPriorityParam}`:""].filter(Boolean).join("\n          AND "),N=M("j"),O=a=>o?`NOT EXISTS (
            SELECT 1
            FROM ${c}.${d} singleton_probe
            WHERE singleton_probe.name = ${a}.name
              AND singleton_probe.state = '${s.active}'
              AND singleton_probe.policy = '${f}'
              AND COALESCE(singleton_probe.singleton_key, '') = COALESCE(${a}.singleton_key, '')
          )`:"",P=O("j"),Q=[G,F].filter(Boolean).join("\n          AND "),R=[`j.name = '${e}'`,`j.state < '${s.active}'`,"NOT j.blocked",I,J,n?"j.id IN (SELECT id FROM strict_fifo_heads)":"",n?`NOT EXISTS (
            SELECT 1
            FROM ${c}.${d} b
            WHERE b.name = j.name
              AND b.singleton_key = j.singleton_key
              AND b.state IN ('${s.active}', '${s.retry}', '${s.failed}')
              AND b.policy = '${t.key_strict_fifo}'
              AND b.id <> j.id
          )`:"",P,G,K,L,F].filter(Boolean).join("\n          AND "),S=p?`, singleton_ranking AS (
        SELECT id, ${r?"priority, created_on, group_id, group_tier, ":""}${z?"active_cnt, ":""}
          row_number() OVER (PARTITION BY singleton_key ORDER BY priority desc, created_on) as singleton_rn
        FROM next
      )`:"",T=r?`,
      group_ranking AS (
        SELECT t.id
          , t.group_id
          , t.group_tier
          ${p?", singleton_rn":""}
          , ROW_NUMBER() OVER (PARTITION BY t.group_id ORDER BY t.priority desc, t.created_on) as group_rn
          , ${z?"t.active_cnt":"0"} as active_cnt
        FROM ${p?"singleton_ranking":"next"} t
        ${p?"WHERE singleton_rn = 1":""}
      ),
      group_filtered AS (
        SELECT id FROM group_ranking
        WHERE group_id IS NULL
          OR (active_cnt + group_rn) <= ${B}
      )`:"",U=r?"group_filtered":p?"singleton_ranking":"next",V=r?"":`FROM ${U}`,W=r?`j.id = ANY (ARRAY(SELECT id FROM ${U}))`:`j.id = ${U}.id`,X=b?`AND j.state < '${s.active}'`:"",$=`UPDATE ${c}.${d} j SET
        state = '${s.active}',
        started_on = ${c}.job_now(),
        heartbeat_on = ${c}.job_now(),
        retry_count = CASE WHEN started_on IS NOT NULL THEN retry_count + 1 ELSE retry_count END
      ${V}
      WHERE name = '${e}' AND ${W}
      ${p&&!r?"AND singleton_rn = 1":""}
      ${X}
      RETURNING j.${h?Z:Y}${i?', j.trace_context as "__traceContext"':""}`;return{values:A.values,params:A,hasSingleGroupConcurrency:y,hasActiveGroupCounts:z,maxGroupLimit:w?Math.max(w.default,...Object.values(w.tiers??{})):0,selectCols:D,activeGroupCountMapCte:E,strictFifoHeadsCte:H,baseConditions:N,baseConditionsFor:M,singletonProbe:P,singletonProbeFor:O,groupFilters:Q,whereConditions:R,lockClause:b?"":"FOR UPDATE OF j SKIP LOCKED",claimCtes:`${S}
      ${T}`,claimUpdate:$}}function aM(a){return`AND state = '${s.active}'
        AND (id::text || ':' || retry_count::text) = ANY($${a}::text[])`}let aN=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;function aO(a,b){return`AND ${a}state = '${s.active}'
        AND ${a}retry_count = ${b}.retry_count`}function aP(a,b,c,d){return`UPDATE ${a}.${b}
      SET completed_on = ${a}.job_now(),
        state = '${s.completed}',
        output = $3::jsonb,
        blocked = ${c?"false":"blocked"},
        pending_dependencies = ${c?"0":"pending_dependencies"}
      WHERE name = $1
        AND id = ANY($2::uuid[])
        AND ${c?`state < '${s.completed}'`:`state = '${s.active}'`}
        ${d?aM(4):""}`}function aQ(a){return`locked_children AS (
      SELECT j.name, j.id, d.n
      FROM ${a}.job j
      JOIN decremented d ON d.child_name = j.name
        AND d.child_id = j.id
      WHERE j.blocked
      ORDER BY j.name, j.id
      FOR UPDATE OF j
    )`}function aR(a){return`UPDATE ${a}.job j
      SET pending_dependencies = GREATEST(j.pending_dependencies - lc.n, 0),
          blocked = GREATEST(j.pending_dependencies - lc.n, 0) > 0,
          start_after = CASE WHEN GREATEST(j.pending_dependencies - lc.n, 0) = 0
            THEN GREATEST(j.start_after, ${a}.job_now())
            ELSE j.start_after END
      FROM locked_children lc
      WHERE j.name = lc.name
        AND j.id = lc.id`}function aS(a){return`(right(${a}, 1) = 'Z' OR ${a} ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}')`}let aT=`
      id,
      name,
      data,
      priority,
      start_after,
      created_on,
      singleton_key,
      singleton_on,
      group_id,
      group_tier,
      expire_seconds,
      deletion_seconds,
      keep_until,
      retry_limit,
      retry_delay,
      retry_backoff,
      retry_delay_max,
      policy,
      dead_letter,
      heartbeat_seconds,
      blocked,
      blocking,
      pending_dependencies,
      trace_context`;function aU(a,b,c=""){return`COALESCE(id, gen_random_uuid()) as id,
      ${b} as name,
      data,
      COALESCE(priority, 0) as priority,
      j.start_after,
      ${a}.job_now() as created_on,
      "singletonKey",
      CASE
        ${c}
        WHEN "singletonSeconds" IS NOT NULL THEN 'epoch'::timestamp + '1s'::interval * ("singletonSeconds"::float8 * floor(( date_part('epoch', ${a}.job_now()) + COALESCE("singletonOffset",0)::float8) / "singletonSeconds"::float8 ))
        ELSE NULL
        END as singleton_on,
      "groupId" as group_id,
      "groupTier" as group_tier,
      COALESCE("expireInSeconds", q.expire_seconds, 900) as expire_seconds,
      COALESCE("deleteAfterSeconds", q.deletion_seconds, 604800) as deletion_seconds,
      j.start_after + (COALESCE("retentionSeconds", q.retention_seconds, 1209600) * interval '1s') as keep_until,
      COALESCE("retryLimit", q.retry_limit, 2) as retry_limit,
      COALESCE("retryDelay", q.retry_delay, 0) as retry_delay,
      COALESCE("retryBackoff", q.retry_backoff, false) as retry_backoff,
      COALESCE("retryDelayMax", q.retry_delay_max) as retry_delay_max,
      q.policy,
      COALESCE("deadLetter", q.dead_letter) as dead_letter,
      COALESCE("heartbeatSeconds", q.heartbeat_seconds) as heartbeat_seconds,
      COALESCE(blocked, false) as blocked,
      COALESCE(blocking, false) as blocking,
      COALESCE("pendingDependencies", 0) as pending_dependencies,
      "__traceContext" as trace_context`}function aV(a){return`CASE
          WHEN ${aS('"startAfter"')} THEN CAST("startAfter" as timestamp with time zone)
          ELSE ${a}.job_now() + CAST(COALESCE("startAfter",'0') as interval)
          END as start_after`}function aW(a=""){return`id uuid,
        priority integer,
        data jsonb,
        "startAfter" text,
        "retryLimit" integer,
        "retryDelay" integer,
        "retryDelayMax" integer,
        "retryBackoff" boolean,
        "singletonKey" text,
        "singletonSeconds" integer,
        "singletonOffset" integer,
        ${a}
        "groupId" text,
        "groupTier" text,
        "expireInSeconds" integer,
        "deleteAfterSeconds" integer,
        "retentionSeconds" integer,
        "deadLetter" text,
        "heartbeatSeconds" integer,
        blocked boolean,
        blocking boolean,
        "pendingDependencies" integer,
        "__traceContext" jsonb`}function aX(a,b,c){return`CASE
          WHEN bool_or(${c} <= ${a}.job_now()) THEN ${b}
          ELSE ${b} || '|' || CAST(CEIL(EXTRACT(EPOCH FROM (MIN(${c}) - ${a}.job_now())) * 1000) AS bigint)
        END`}function aY(a,b){return`bool_or(${b} <= ${a}.job_now() + interval '30 seconds')`}function aZ(a,{table:b,name:c,returnId:d=!0,notify:e=!1,slots:f=!1,upsertByKey:g=!1}){let h=`
    INSERT INTO ${a}.${b} (
      ${aT}${g?", upsert_by_key":""}
    )
    SELECT
      ${aU(a,`'${c}'`,f?'WHEN "__singletonSlot" IS NOT NULL THEN CAST("__singletonSlot" as timestamp)':"")}${g?", true as upsert_by_key":""}
    FROM (
      SELECT *, ${aV(a)}
      FROM json_to_recordset($1::text::json) as x (
        ${aW(f?'"__singletonSlot" text,':"")}
      )
    ) j
    LEFT JOIN ${a}.queue q ON q.name = '${c}'
    ORDER BY "singletonKey"
    ON CONFLICT DO NOTHING
    ${e?"RETURNING id, start_after":d?"RETURNING id":""}
  `;return e?`
    WITH ins AS (
      ${h}
    ),
    notified AS (
      SELECT pg_notify(${ab(a)}, ${aX(a,`'${c}'`,"start_after")})
      FROM ins
      HAVING ${aY(a,"start_after")}
    )
    SELECT id FROM ins WHERE (SELECT count(*) FROM notified) ${d?">= 0":"< 0"}
  `:h}function a$(a,b){return`state = '${s.active}'
            AND (started_on + expire_seconds * interval '1s') < ${a}.job_now()
            AND name = ANY(${bs(b)})`}function a_(a,b){return`state = '${s.active}'
            AND heartbeat_seconds IS NOT NULL
            AND (heartbeat_on + heartbeat_seconds * interval '1s') < ${a}.job_now()
            AND name = ANY(${bs(b)})`}function a0(a,b,c,d,e){return`
    WITH picked AS (
      SELECT id FROM ${a}.${b} WHERE ${c} LIMIT ${e}
    ),
    ${a3(a,b,`${c} AND id IN (SELECT id FROM picked)`,d)}
    SELECT (SELECT count(*) FROM picked)::int AS "expiryPicked"
  `}function a1(){return"SELECT COUNT(*), COALESCE(array_agg(id), '{}'::uuid[]) AS ids FROM results"}function a2(a,b){return`(extract(epoch from (${a} - ${b})) * interval '1s')`}function a3(a,b,c,d,e=!1){let f=e?`'${s.failed}'::${a}.job_state`:`CASE
          WHEN retry_count < retry_limit THEN '${s.retry}'::${a}.job_state
          ELSE '${s.failed}'::${a}.job_state
          END`,g=e?`${a}.job_now()`:`CASE WHEN retry_count < retry_limit THEN NULL ELSE ${a}.job_now() END`;return`deleted_jobs AS (
      DELETE FROM ${a}.${b}
      WHERE ${c}
      RETURNING *
    ),
    retried_jobs AS (
      INSERT INTO ${a}.${b} (
        id,
        name,
        priority,
        data,
        state,
        retry_limit,
        retry_count,
        retry_delay,
        retry_backoff,
        retry_delay_max,
        start_after,
        started_on,
        singleton_key,
        singleton_on,
        group_id,
        group_tier,
        expire_seconds,
        deletion_seconds,
        created_on,
        completed_on,
        keep_until,
        policy,
        output,
        dead_letter,
        heartbeat_on,
        heartbeat_seconds,
        blocked,
        blocking,
        pending_dependencies,
        source_name,
        source_id,
        source_created_on,
        source_retry_count,
        source_output,
        source_root_id,
        trace_context
      )
      SELECT
        id,
        name,
        priority,
        data,
        ${f} as state,
        retry_limit,
        retry_count,
        retry_delay,
        retry_backoff,
        retry_delay_max,
        r.next_start_after as start_after,
        started_on,
        singleton_key,
        singleton_on,
        group_id,
        group_tier,
        expire_seconds,
        deletion_seconds,
        created_on,
        ${g} as completed_on,
        r.next_start_after + ${a2("keep_until","start_after")} as keep_until,
        policy,
        ${d},
        dead_letter,
        NULL as heartbeat_on,
        heartbeat_seconds,
        blocked,
        blocking,
        pending_dependencies,
        source_name,
        source_id,
        source_created_on,
        source_retry_count,
        source_output,
        source_root_id,
        trace_context
      FROM deleted_jobs, LATERAL (
        SELECT CASE WHEN retry_count = retry_limit THEN start_after
             WHEN NOT retry_backoff THEN ${a}.job_now() + retry_delay * interval '1'
             ELSE ${a}.job_now() + LEAST(
               retry_delay_max,
               GREATEST(retry_delay, 1) * (
                2 ^ LEAST(16, retry_count + 1) / 2 +
                2 ^ LEAST(16, retry_count + 1) / 2 * random()
               )
             ) * interval '1s'
        END as next_start_after
      ) r
      ON CONFLICT DO NOTHING
      RETURNING *
    ),
    failed_jobs as (
      INSERT INTO ${a}.${b} (
        id,
        name,
        priority,
        data,
        state,
        retry_limit,
        retry_count,
        retry_delay,
        retry_backoff,
        retry_delay_max,
        start_after,
        started_on,
        singleton_key,
        singleton_on,
        group_id,
        group_tier,
        expire_seconds,
        deletion_seconds,
        created_on,
        completed_on,
        keep_until,
        policy,
        output,
        dead_letter,
        heartbeat_on,
        heartbeat_seconds,
        blocked,
        blocking,
        pending_dependencies,
        source_name,
        source_id,
        source_created_on,
        source_retry_count,
        source_output,
        source_root_id,
        trace_context
      )
      SELECT
        id,
        name,
        priority,
        data,
        '${s.failed}'::${a}.job_state as state,
        retry_limit,
        retry_count,
        retry_delay,
        retry_backoff,
        retry_delay_max,
        start_after,
        started_on,
        singleton_key,
        singleton_on,
        group_id,
        group_tier,
        expire_seconds,
        deletion_seconds,
        created_on,
        ${a}.job_now() as completed_on,
        keep_until,
        policy,
        ${d},
        dead_letter,
        NULL as heartbeat_on,
        heartbeat_seconds,
        blocked,
        blocking,
        pending_dependencies,
        source_name,
        source_id,
        source_created_on,
        source_retry_count,
        source_output,
        source_root_id,
        trace_context
      FROM deleted_jobs
      WHERE id NOT IN (SELECT id from retried_jobs)
      RETURNING *
    ),
    results as (
      SELECT * FROM retried_jobs
      UNION ALL
      SELECT * FROM failed_jobs
    ),
    dlq_jobs as (
      INSERT INTO ${a}.job (name, priority, data, retry_limit, retry_backoff, retry_delay, start_after, created_on, keep_until, deletion_seconds,
        expire_seconds, singleton_key, group_id, group_tier, heartbeat_seconds, policy, dead_letter, retry_delay_max,
        source_name, source_id, source_created_on, source_retry_count, source_output, source_root_id, trace_context)
      SELECT
        r.dead_letter,
        r.priority,
        r.data,
        q.retry_limit,
        q.retry_backoff,
        q.retry_delay,
        ${a}.job_now(),
        ${a}.job_now(),
        ${a}.job_now() + q.retention_seconds * interval '1s',
        q.deletion_seconds,
        q.expire_seconds,
        r.singleton_key,
        r.group_id,
        r.group_tier,
        q.heartbeat_seconds,
        ${a5("r.singleton_key")},
        q.dead_letter,
        q.retry_delay_max,
        r.name,
        r.id,
        r.created_on,
        r.retry_count,
        r.output,
        COALESCE(r.source_root_id, r.id),
        r.trace_context
      FROM results r
        JOIN ${a}.queue q ON q.name = r.dead_letter
      WHERE state = '${s.failed}'
      ON CONFLICT DO NOTHING
    )`}let a4=`started_on::text as started_on_text,
      singleton_on::text as singleton_on_text,
      created_on::text as created_on_text,
      keep_until::text as keep_until_text,
      start_after::text as start_after_text,
      source_created_on::text as source_created_on_text`;function a5(a){return`CASE WHEN q.policy = '${t.key_strict_fifo}' AND ${a} IS NULL THEN NULL ELSE q.policy END`}function a6(a,b){return`j.name = $1
        AND j.state < '${s.active}'
        AND NOT EXISTS (
          SELECT 1 FROM ${a}.${b} k
          WHERE j.policy = '${t.key_strict_fifo}'
            AND k.name = j.name
            AND k.singleton_key = j.singleton_key
            AND k.policy = '${t.key_strict_fifo}'
            AND k.state IN ('${s.active}', '${s.retry}', '${s.failed}')
        )
        AND ($3::text IS NULL OR j.source_name = $3)
        AND ($4::text::jsonb IS NULL OR j.data @> $4::text::jsonb)
        AND ($5::timestamptz IS NULL OR j.created_on < $5)
        AND ($6::uuid[] IS NULL OR j.id = ANY($6::uuid[]))`}let a7=`(id, name, data, priority, retry_limit, retry_backoff, retry_delay, retry_delay_max,
       expire_seconds, start_after, created_on, keep_until, deletion_seconds, policy, singleton_key, group_id, group_tier,
       heartbeat_seconds, dead_letter, source_root_id, trace_context, blocking)`;function a8(a,b,c){return`${b}, COALESCE(${c}, m.source_name), m.data, m.priority, q.retry_limit, q.retry_backoff,
      q.retry_delay, q.retry_delay_max, q.expire_seconds, ${a}.job_now(), ${a}.job_now(),
      ${a}.job_now() + q.retention_seconds * interval '1s', q.deletion_seconds, q.policy,
      m.singleton_key, m.group_id, m.group_tier, q.heartbeat_seconds, q.dead_letter,
      COALESCE(m.source_root_id, m.source_id), m.trace_context,
      EXISTS (SELECT 1 FROM ${a}.job_dependency d WHERE d.parent_name = m.source_name AND d.parent_id = m.source_id)`}function a9(a,b,c){return`(j.policy IS DISTINCT FROM '${t.key_strict_fifo}' OR j.singleton_key IS NULL OR j.id IN (
        SELECT DISTINCT ON (m.singleton_key) m.id
        FROM ${a}.${b} m
        WHERE ${c} AND m.policy = '${t.key_strict_fifo}'
        ORDER BY m.singleton_key, m.created_on, m.id
      ))`}function ba(a){return`state = '${s.failed}',
      completed_on = ${a}.job_now(),
      source_output = COALESCE(j.source_output, j.output),
      output = jsonb_build_object(
        'message', 'Not redriven: queue ' || q.name || CASE
          WHEN j.singleton_key IS NULL THEN ' already has a job this one conflicts with'
          ELSE ' already has a job with singletonKey ' || j.singleton_key
        END || ' under its ' || COALESCE(q.policy, 'standard') || ' policy',
        'reason', 'redrive_conflict',
        'destination', q.name,
        'policy', q.policy,
        'singletonKey', j.singleton_key
      )`}let bb="ffffffff-ffff-ffff-ffff-ffffffffffff";function bc(a,b,c,d){return"cockroachdb"===d?`${a} IN (${b} ORDER BY ${a} LIMIT ${c})`:`${a} <= COALESCE((SELECT id FROM edge), '${bb}'::uuid)`}function bd(a,b,d,e,f){let{after:g,batchSize:h=1e4,retainedBefore:i,backend:j}=f,k=(0,c.J)(d),l=g?`AND id > ${(0,c.J)(g)}::uuid`:"",m=`name = ${k} ${l}
        AND ${bc("id",`SELECT id FROM ${a}.${b} WHERE name = ${k} ${l}`,h,j)}`,n=`${y} AND completed_on <= (SELECT retained_on FROM ${a}.queue WHERE name = ${k})`,o=`${y} AND completed_on <= to_timestamp(${Number(i)}::float8 / 1000)`;return`
    WITH edge AS (
      SELECT id
      FROM ${a}.${b}
      WHERE name = ${k} ${l}
      ORDER BY id
      OFFSET ${h-1}
      LIMIT 1
    ),
    removed AS (
      DELETE FROM ${a}.${b}
      WHERE ${m}
        AND ${e}
      RETURNING state, completed_on
    )
    SELECT
      (SELECT id FROM edge) AS "walkCursor",
      (SELECT count(*) FROM removed)::int AS deleted,
      (SELECT count(*) FROM removed WHERE ${n})::int AS "deletedRetained"${void 0!==i?`,
      ((SELECT count(*) FROM ${a}.${b} WHERE ${m} AND ${o})
        - (SELECT count(*) FROM removed WHERE ${o}))::int AS retained`:""}
  `}let be="interval '7200 seconds'",bf="interval '1 hour'";function bg(a,b="interval '10 seconds'"){return`(${a}.job_now() - ${b})`}function bh(a,b,c=be){return`(CASE WHEN ${a}.delta_on > ${b} - ${c} THEN ${a}.delta_on END)`}function bi(a,b){return`s.delta_on <= ${a}.job_now() - ${b} OR s.delta_seconds IS NULL`}function bj(a,b){return`s.delta_on >= ${a}.job_now() - (CASE WHEN ${b}.deletion_seconds > 0 AND ${b}.deletion_seconds < ${b}.retention_seconds
    THEN ${b}.deletion_seconds ELSE ${b}.retention_seconds END) * interval '1s'`}function bk(a,b){return`CASE WHEN ${b} IS NULL OR ${b} > ${a} THEN ${b} ELSE ${a} END`}function bl(a,b){return`s.captured_on >= ${a}.job_now() - 2 * ${b} AND s.delta_on IS NOT NULL`}let bm=`'{${Array(48).fill("NULL").join(",")}}'::int[]`;function bn(a){let b=Math.log(.01),c=Math.log(2)/2,d=`floor((ln(GREATEST((${a})::float8, 0.001::float8)) - ${b}::float8) / ${c}::float8)::int + 1`;return`LEAST(GREATEST(${d}, 0), ${47})`}function bo(a){return`(SELECT array_agg(c.n ORDER BY s.slot)
          FROM generate_series(0, ${47}) AS s(slot)
            LEFT JOIN (SELECT ${"wait"===a?"floor(p / 64.0)::int":"(p % 64)::int"} AS slot, sum(n)::int AS n
                       FROM unnest(latency.ps, latency.ns) AS u(p, n) GROUP BY 1) c ON c.slot = s.slot)`}function bp(a,b,c,d=!1,e={}){let f=`j.state < '${s.active}'`,g=`${f} AND j.blocked`,h=`${f} AND NOT j.blocked AND j.start_after > ${a}.job_now()`,i=`${f} AND NOT j.blocked AND j.start_after <= ${a}.job_now()`,j=`j.state IN ('${s.completed}', '${s.failed}')`,k=bg(a,e.lag),l=d?{select:`
        stats."createdDelta",
        stats."completedDelta",
        stats."failedDelta",
        ${bo("wait")} as "waitBins",
        ${bo("run")} as "runBins",
        stats."readyOldestSeconds",
        COALESCE(stats."recount" > stats."settled", false) as "trueUp",`,join:`
      LEFT JOIN (
        SELECT
            q.name,
            created."createdDelta",
            done."completedDelta",
            done."failedDelta",
            done."latencyBins",
            oldest."readyOldestSeconds",
            recreated.n + refinished.n as "recount",
            q.settled as "settled"
          FROM (
            SELECT q.name, a.h, t.top, t.settled,
              ${bh("q",k,e.resetMax)} AS w_start, ${k} AS w_end
            FROM ${a}.queue q${function(a,b=bf){return`
            LEFT JOIN LATERAL (
              SELECT ${bk("x.b","x.f")} AS h
              FROM (
                SELECT COALESCE(
                    max(s.delta_on) FILTER (WHERE ${bi(a,b)}),
                    min(s.delta_on)
                  ) AS b,
                  min(s.delta_on) FILTER (WHERE ${bj(a,"q")}) AS f
                FROM ${a}.queue_stats s
                WHERE s.name = q.name AND ${bl(a,b)}
              ) x
            ) a ON true
            LEFT JOIN LATERAL (
              SELECT max(s.delta_on) AS top,
                sum(s.created_delta + s.completed_delta + s.failed_delta) AS settled
              FROM ${a}.queue_stats s
              WHERE s.name = q.name AND ${bl(a,b)} AND s.delta_on > a.h
            ) t ON true`}(a,e.trueUpMax)}
            WHERE q.name = ANY($1::text[])
          ) q
          LEFT JOIN LATERAL (
            SELECT count(*)::int as "createdDelta"
            FROM ${a}.${b} j
            WHERE j.name = q.name AND j.created_on >= q.w_start AND j.created_on < q.w_end
          ) created ON true
          LEFT JOIN LATERAL (
            SELECT
              (count(*) FILTER (WHERE j.state = '${s.completed}'))::int as "completedDelta",
              (count(*) FILTER (WHERE j.state = '${s.failed}'))::int as "failedDelta",
              array_agg(${bn("date_part('epoch', (j.started_on - GREATEST(j.created_on, j.start_after)))")} * 64 + ${bn("date_part('epoch', (j.completed_on - j.started_on))")})
                FILTER (WHERE ${j} AND j.started_on IS NOT NULL) as "latencyBins"
            FROM ${a}.${b} j
            WHERE j.name = q.name AND j.completed_on >= q.w_start AND j.completed_on < q.w_end
          ) done ON true
          LEFT JOIN LATERAL (
            SELECT round(extract(epoch from (${a}.job_now() - min(GREATEST(j.created_on, j.start_after)))))::int as "readyOldestSeconds"
            FROM ${a}.${b} j
            WHERE j.name = q.name AND ${i}
          ) oldest ON true
          LEFT JOIN LATERAL (
            SELECT count(*)::int AS n
            FROM ${a}.${b} j
            WHERE j.name = q.name AND j.created_on >= q.h AND j.created_on < q.top
          ) recreated ON true
          LEFT JOIN LATERAL (
            SELECT count(*)::int AS n
            FROM ${a}.${b} j
            WHERE j.name = q.name AND j.completed_on >= q.h AND j.completed_on < q.top AND ${j}
          ) refinished ON true
      ) stats ON stats.name = n.name`,lateral:`LEFT JOIN LATERAL (
        SELECT array_agg(g.p) AS ps, array_agg(g.n) AS ns
        FROM (SELECT p, count(*)::int AS n FROM unnest(stats."latencyBins") AS u(p) GROUP BY p) g
      ) latency ON true`}:{select:"",join:"",lateral:""};return{text:`
    SELECT
        n.name,
        COALESCE(live."deferredCount", 0) as "deferredCount",
        COALESCE(live."queuedCount", 0) as "queuedCount",
        COALESCE(live."readyCount", 0) as "readyCount",
        COALESCE(live."blockedCount", 0) as "blockedCount",
        COALESCE(live."activeCount", 0) as "activeCount",
        COALESCE(live."failedCount", 0) as "failedCount",
        COALESCE(live."liveCount", 0) as "liveCount",
        since."retainedSince",
        since."retainedRecent",
        since."retainedFrom",${l.select}
        singletons."singletonsActive"
      FROM unnest($1::text[]) AS n(name)
      LEFT JOIN (
        SELECT
            j.name,
            (count(*) FILTER (WHERE ${h}))::int as "deferredCount",
            (count(*) FILTER (WHERE ${g}))::int as "blockedCount",
            (count(*) FILTER (WHERE ${i}))::int as "readyCount",
            (count(*) FILTER (WHERE ${f}))::int as "queuedCount",
            (count(*) FILTER (WHERE j.state = '${s.active}'))::int as "activeCount",
            (count(*) FILTER (WHERE j.state = '${s.failed}'))::int as "failedCount",
            count(*)::int as "liveCount"
          FROM ${a}.${b} j
          WHERE j.name = ANY($1::text[]) AND ${x}
          GROUP BY 1
      ) live ON live.name = n.name
      LEFT JOIN LATERAL (
        SELECT qr.retained_on as "retainedFrom",
          (SELECT count(*)::int
            FROM ${a}.${b} j
            WHERE j.name = qr.name
              AND j.completed_on > qr.retained_on
              AND j.completed_on <= ${k}
              AND ${y}) as "retainedSince",
          (SELECT count(*)::int
            FROM ${a}.${b} j
            WHERE j.name = qr.name
              AND j.completed_on > GREATEST(qr.retained_on, ${k})
              AND j.completed_on <= ${a}.job_now()
              AND ${y}) as "retainedRecent"
        FROM ${a}.queue qr
        WHERE qr.name = n.name
      ) since ON true
      LEFT JOIN (
        SELECT j.name, array_agg(j.singleton_key) as "singletonsActive"
          FROM ${a}.${b} j
          WHERE j.name = ANY($1::text[])
            AND j.state = '${s.active}'
            AND j.policy IN ('${t.singleton}','${t.stately}')
          GROUP BY 1
      ) singletons ON singletons.name = n.name${l.join}
      ${l.lateral}
  `,values:[c]}}function bq(a){let b='queue.retained_on IS NOT DISTINCT FROM stats."retainedFrom"',c='COALESCE(stats."liveCount", 0)',d=`CASE WHEN ${b} THEN queue.retained_count + COALESCE(stats."retainedSince", 0) ELSE queue.retained_count END`;return`
      retained_count = ${d},
      retained_on = CASE WHEN ${b} AND queue.retained_on IS NOT NULL THEN GREATEST(queue.retained_on, ${a}) ELSE queue.retained_on END,
      total_count = CASE
        WHEN queue.retained_count IS NULL THEN GREATEST(queue.total_count, ${c})
        WHEN ${b} THEN ${c} + ${d} + COALESCE(stats."retainedRecent", 0)
        ELSE queue.total_count
      END,`}let br="EXTRACT(EPOCH FROM (clock_timestamp() - transaction_timestamp()))::float8";function bs(a){return`ARRAY[${a.map(c.J).join(",")}]::text[]`}function bt(a){return(0,c.J)(JSON.stringify(a))}function bu(a){let b=Array.isArray(a)?a.join(";\n"):a;return`
    BEGIN;
    SET LOCAL lock_timeout = 30000;
    SET LOCAL idle_in_transaction_session_timeout = 30000;
    ${b};
    COMMIT;
  `}function bv(a,b,c,d){var e,f;let g=Array.isArray(b)?b:[b];return bu(d?g:[(e=a,f=c,`SELECT pg_advisory_xact_lock(${bw(e,f)})`),...g])}function bw(a,b){return`('x' || encode(sha224((current_database() || '.pgboss.${(0,c.A)(a)}${b||""}')::bytea), 'hex'))::bit(64)::bigint`}function bx(a,b,c){return c?{cte:"",guard:""}:{cte:`lock AS MATERIALIZED (SELECT pg_try_advisory_xact_lock(${bw(a,b)}) AS got),
    `,guard:" AND (SELECT got FROM lock)"}}function by(a){return`/* pgboss bam ${a} */`}function bz(a,b){return b?`${a} BETWEEN ${Number(b.min)} AND ${Number(b.max)}`:"true"}let bA={1:t.short,2:t.singleton,3:t.stately,6:t.exclusive,8:t.key_strict_fifo,10:t.key_strict_fifo},bB=[4,7,9,11,12,13,14,15,16,17,18],bC=["version","queue","schedule","subscription","bam","warning","queue_stats","job_dependency","instance"];function bD(a){return a?r.partitioned:r.nonPartitioned}function bE(a,b){return a.split(r.schemaToken).join(b)}let bF=r.partitioned.enum,bG={minPages:128,maxEntriesPerPage:5,minSizeRatio:4,maxIndexBytes:0x80000000},bH=`LEFT JOIN LATERAL (
      SELECT COALESCE(sum(COALESCE(ts.avg_width, xs.avg_width, 0)), 0) AS key_width
      FROM unnest(x.indkey::int2[]) WITH ORDINALITY AS k(attnum, pos)
      LEFT JOIN pg_attribute a ON a.attrelid = x.indrelid AND a.attnum = k.attnum
      LEFT JOIN pg_stats ts ON ts.schemaname = n.nspname AND ts.tablename = t.relname AND ts.attname = a.attname
      LEFT JOIN pg_attribute ia ON ia.attrelid = i.oid AND ia.attnum = k.pos::int2
      LEFT JOIN pg_stats xs ON xs.schemaname = n.nspname AND xs.tablename = i.relname AND xs.attname = ia.attname
    ) w ON true`,bI=`
      floor(i.reltuples)::float8 as entries,
      pg_relation_size(i.oid)::float8 as bytes,`;function bJ(a,c,d){return null==a?c:((0,b.default)("number"==typeof a&&Number.isFinite(a)&&a>=0,`configuration assert: reindex.${d} must be a finite number >= 0`),a)}function bK(a,b){return b?.length?`t.relname = ANY(${bs(b)})`:`t.relname IN (SELECT table_name FROM ${a}.queue UNION SELECT 'job' UNION SELECT '${z}')`}function bL(a){return`"${a.replace(/"/g,'""')}"`}let bM={backends:"SELECT max(age(backend_xmin)) FROM pg_catalog.pg_stat_activity WHERE backend_xmin IS NOT NULL AND (xact_start IS NULL OR xact_start < $1)",slots:"SELECT max(age(xmin)) FROM pg_catalog.pg_replication_slots WHERE xmin IS NOT NULL",slotsCatalog:"SELECT max(age(catalog_xmin)) FROM pg_catalog.pg_replication_slots WHERE catalog_xmin IS NOT NULL",standbys:"SELECT max(age(backend_xmin)) FROM pg_catalog.pg_stat_replication WHERE backend_xmin IS NOT NULL",prepared:"SELECT max(age(transaction)) FROM pg_catalog.pg_prepared_xacts"},bN=Object.keys(bM);function bO(a,b){return`REINDEX INDEX CONCURRENTLY ${a}.${bL(b)}`}function bP(a,b){return`DROP INDEX CONCURRENTLY IF EXISTS ${a}.${bL(b)}`}a.s(["$G",0,function(a,b,d,e,f){let g=null==e?"NULL":`${(0,c.J)(e)}::timestamptz`;return`
    UPDATE ${a}.bam
    SET status = ${(0,c.J)(d)}, started_on = ${g}
    WHERE id = '${b}'
      AND status = 'in_progress'
      AND started_on = ${(0,c.J)(f)}::timestamptz
  `},"$H",0,function(a,b){return`
    WITH input AS (
      SELECT * FROM json_to_recordset($2::text::json) AS x (id uuid, retry_count int, output jsonb)
    ),
    results AS (
      UPDATE ${a}.${b} j
      SET completed_on = ${a}.job_now(),
        state = '${s.completed}',
        output = i.output
      FROM input i
      WHERE j.name = $1
        AND j.id = i.id
        ${aO("j.","i")}
      RETURNING j.id
    )
    ${a1()}
  `},"$O",0,t,"$q",0,function(a,b,d,e){let f=`SELECT ${a}.create_queue(${(0,c.J)(b)}, ${bt(d)}::jsonb)`;return bv(a,f,"create-queue",e)},"$u",0,function(a){return`
    SELECT pg_cancel_backend(pid) AS cancelled
    FROM pg_stat_activity
    WHERE datname = current_database()
      AND pid <> pg_backend_pid()
      AND state = 'active'
      AND query LIKE '${by(a)}%'
  `},"AO",0,function(a,b,c,d=!1){let e=d?`
      DO $$
      DECLARE
        v_table text;
        v_partition bool;
      BEGIN
        SELECT table_name, partition FROM ${a}.queue WHERE name = '${b}' INTO v_table, v_partition;
        IF NOT FOUND THEN
          RETURN;
        END IF;

        IF v_partition AND to_regclass(format('${a}.%I', v_table)) IS NOT NULL THEN
          EXECUTE format('LOCK TABLE ${a}.${z}, ${a}.%I, ${a}.job IN ACCESS EXCLUSIVE MODE NOWAIT', v_table);
        END IF;

        PERFORM ${a}.delete_queue('${b}');

        IF v_partition THEN
          DELETE FROM ${a}.bam WHERE table_name = v_table AND status <> 'completed';
        END IF;
      END $$
    `:`SELECT ${a}.delete_queue('${b}')`;return bv(a,e,"delete-queue",c)},"Ag",0,function(a,b=!1){let{schema:c,table:d,limit:e}=a,f=aL(a,b),g=`
      next AS (
        SELECT ${f.selectCols}
        FROM ${c}.${d} j
        WHERE ${f.whereConditions}
        ORDER BY j.priority desc, j.created_on
        LIMIT ${e}
        ${f.lockClause}
      )`;return{text:`
      WITH
      ${f.strictFifoHeadsCte}
      ${f.activeGroupCountMapCte}
      ${g}
      ${f.claimCtes}
      ${f.claimUpdate}
    `,values:f.values}},"Ay",0,function(a,b,c=[]){let d=[...bD(b).tables];if(b)for(let a of c)d.push(a.table);return d},"BM",0,function(a){let b=a.match(/CREATE\s+(?:UNIQUE\s+)?INDEX\s+(?:CONCURRENTLY\s+)?(?:IF\s+NOT\s+EXISTS\s+)?"?([\w$]+)"?/i);return b?b[1]:null},"Cc",0,function(a,c=bN){(0,b.default)(c.length,"getXminHorizon requires at least one source");let d=c.map(a=>`(${bM[a]}) as "${a}"`),e=c.includes("backends")?`,
      (SELECT to_jsonb(h) FROM (
        SELECT
          pid,
          application_name                                    as "applicationName",
          usename::text                                       as "userName",
          state,
          age(backend_xmin)                                   as age,
          extract(epoch from (now() - xact_start))::int       as "xactSeconds"
        FROM pg_catalog.pg_stat_activity
        WHERE backend_xmin IS NOT NULL
          AND (xact_start IS NULL OR xact_start < $1)
          AND pid <> pg_backend_pid()
        ORDER BY age(backend_xmin) DESC, xact_start NULLS LAST
        LIMIT 1
      ) h) as "backendHolder",
      (SELECT count(*)::int FROM pg_catalog.pg_stat_activity
        WHERE backend_xmin IS NOT NULL AND xact_start IS NULL
          AND pid <> pg_backend_pid()) as "opaqueBackends",
      current_setting('application_name') as "selfApplicationName"`:"";return{text:`
    SELECT
      ${d.join(",\n      ")},
      (SELECT max(extract(epoch from (now() - xact_start)))::int
         FROM pg_catalog.pg_stat_activity
        WHERE backend_xmin IS NOT NULL AND xact_start IS NOT NULL) as "oldestTransactionSeconds"${e}
  `,values:c.includes("backends")?[a]:[]}},"Ch",0,function(a,b,c,d=1e3){return{text:`SELECT *, ${a4}
      FROM ${a}.${b}
      WHERE ${a_(a,c)}
      LIMIT ${d}`,values:[]}},"Cz",0,1e3,"DH",0,function(a,b,d){return`
    UPDATE ${a}.bam
    SET status = 'rejected', error = ${(0,c.J)(d)}, completed_on = ${a}.job_now()
    WHERE id = '${b}'
  `},"DQ",0,function(a,b=[],{nextSlot:c=!1}={}){let d=`
      SELECT x.*, ${aV(a)}
      FROM json_to_recordset($2::text::json) as x (
        ${aW('name text, "scheduleName" text, "scheduleKey" text, occurrence timestamptz, slot text, "bridgeKey" text, "bridgeSlot" text, state text, "nextSlot" boolean,')}
      )
      JOIN claimed c ON c.name = COALESCE(x."scheduleName", x.name) AND c.key = x."scheduleKey"
      WHERE (c.prev IS NULL OR x.occurrence > c.prev)
        AND (x."bridgeKey" IS NULL OR NOT EXISTS (
          SELECT 1 FROM ${a}.job b
          WHERE b.name = '__pgboss__send-it'
            AND b.singleton_on = CAST(x.slot as timestamp)
            AND COALESCE(b.singleton_key, '') = x."bridgeKey"
            AND b.state <> '${s.cancelled}'
        ))
  `,e=`
    INSERT INTO ${a}.job (
      ${aT},
      state,
      completed_on
    )
    SELECT
      ${aU(a,"j.name",'WHEN "bridgeSlot" IS NOT NULL THEN CAST("bridgeSlot" as timestamp)')},
      CAST(COALESCE(j.state, '${s.created}') as ${a}.job_state),
      CASE WHEN j.state = '${s.completed}' THEN ${a}.job_now() END
    FROM ${c?"eligible":`(${d})`} j
    LEFT JOIN ${a}.queue q ON q.name = j.name
    ORDER BY j.name, j."singletonKey"
    ON CONFLICT DO NOTHING
    RETURNING id, name, start_after
  `,f=b.length>0?`, notified AS (
      SELECT pg_notify(${ab(a)}, ${aX(a,"name","start_after")})
      FROM ins
      WHERE name = ANY(${bs(b)})
      GROUP BY name
      HAVING ${aY(a,"start_after")}
    )`:"",g=`
      SELECT d.*, s.sent_on as prev
      FROM json_to_recordset($1::text::json) as d (name text, key text, cron text, timezone text, data jsonb, options jsonb, through timestamptz)
      JOIN ${a}.schedule s
        ON s.name = d.name
        AND s.key = d.key
        AND s.cron = d.cron
        AND COALESCE(s.timezone, 'UTC') = d.timezone
        AND s.data IS NOT DISTINCT FROM d.data
        AND s.options IS NOT DISTINCT FROM d.options
  `;return`
    WITH due AS (${g}), report AS (${g}), claimed AS (
      UPDATE ${a}.schedule s
      SET sent_on = d.through
      FROM due d
      WHERE s.name = d.name
        AND s.key = d.key
        AND s.cron = d.cron
        AND COALESCE(s.timezone, 'UTC') = d.timezone
        AND s.options IS NOT DISTINCT FROM d.options
        AND s.data IS NOT DISTINCT FROM d.data
        AND s.sent_on IS NOT DISTINCT FROM d.prev
        AND (d.prev IS NULL OR d.prev < d.through)
      RETURNING d.name, d.key, d.prev
    )${c?`, eligible AS (${d})`:""}, ins AS (${e})${f}
    SELECT r.name, r.key, r.prev, EXISTS (SELECT 1 FROM claimed c WHERE c.name = r.name AND c.key = r.key) as claimed, NULL::uuid as id, NULL::boolean as inserted
    FROM report r
    UNION ALL
    SELECT name, NULL, NULL, NULL, id, true FROM ins${b.length>0?" WHERE (SELECT count(*) FROM notified) >= 0":""}${c?`
    UNION ALL
    SELECT name, NULL, NULL, NULL, id, false FROM eligible WHERE "nextSlot" IS TRUE`:""}
  `},"DR",0,function(a,b){return`TRUNCATE ${a}.${b}`},"DV",0,function(a,b,c,d){return{text:`
    WITH due AS (
      SELECT name
      FROM ${a}.queue
      WHERE name = ANY($1::text[])
        AND EXTRACT( EPOCH FROM (${a}.job_now() - COALESCE(monitor_claim_on, monitor_on, ${a}.job_now() - interval '1 week') ) ) >= ${c}
      ${ay(d)}
    )
    UPDATE ${a}.queue
    SET monitor_claim_on = ${a}.job_now()
    FROM due
    WHERE queue.name = due.name
    RETURNING queue.name,
      NOT EXISTS (SELECT 1 FROM ${a}.version WHERE monitor_backoff_on > ${a}.job_now()) as "refreshStats",
      queue.paused_on as "pausedOn",
      queue.queued_count as "queuedCount"
  `,values:[b]}},"Ds",0,function(a){return`
    WITH options as (SELECT $2::jsonb as data)
    UPDATE ${a}.queue SET
      retry_limit = COALESCE((o.data->>'retryLimit')::int, retry_limit),
      retry_delay = COALESCE((o.data->>'retryDelay')::int, retry_delay),
      retry_backoff = COALESCE((o.data->>'retryBackoff')::bool, retry_backoff),
      retry_delay_max = CASE WHEN (o.data -> 'retryDelayMax') IS NOT NULL
        THEN (o.data->>'retryDelayMax')::int
        ELSE retry_delay_max END,
      expire_seconds = COALESCE((o.data->>'expireInSeconds')::int, expire_seconds),
      retention_seconds = COALESCE((o.data->>'retentionSeconds')::int, retention_seconds),
      deletion_seconds = COALESCE((o.data->>'deleteAfterSeconds')::int, deletion_seconds),
      warning_queued = COALESCE((o.data->>'warningQueueSize')::int, warning_queued),
      heartbeat_seconds = CASE WHEN (o.data -> 'heartbeatSeconds') IS NOT NULL
        THEN (o.data->>'heartbeatSeconds')::int
        ELSE heartbeat_seconds END,
      notify = COALESCE((o.data->>'notify')::bool, notify),
      dead_letter = CASE WHEN (o.data -> 'deadLetter') IS NOT NULL
        THEN o.data->>'deadLetter'
        ELSE dead_letter END,
      updated_on = ${a}.job_now()
    FROM options o
    WHERE name = $1
  `},"ET",0,function(){return`RESET ${D}`},"Ei",0,function(a,b=!1,c=!1){return`
    SELECT ${aB} FROM ${a}.subscription
    WHERE event = $1
      ${c?"AND (event, name) > ($2, $3)":""}
    ORDER BY name
    ${b?`LIMIT $${c?4:2}`:""}
  `},"Em",0,function(a,b){return ax(a,"reindex_on",b)},"Ez",0,function(a){return`SELECT 1 FROM ${a}.instance WHERE id = $1::uuid`},"FH",0,function(a,b,d=!1,e=!1){return`
    SELECT i.relname as name
    FROM pg_class i
    JOIN pg_index x ON x.indexrelid = i.oid
    JOIN pg_class t ON t.oid = x.indrelid
    JOIN pg_namespace n ON n.oid = i.relnamespace
    WHERE n.nspname = ${(0,c.J)((0,c.w)(a))}
      AND i.relkind = 'i'
      AND NOT x.indisvalid
      AND i.relname ~ '_ccnew[0-9]*$'
      AND ${bK(a,b)}
      ${e?"":"AND pg_has_role(current_user, i.relowner, 'USAGE')"}
      ${d?"":"AND NOT EXISTS (SELECT 1 FROM pg_stat_progress_create_index p WHERE p.relid = x.indrelid)"}
  `},"G8",0,{divisionByZero:"22012",lockNotAvailable:"55P03",foreignKeyViolation:"23503",undefinedTable:"42P01",checkViolation:"23514"},"H3",0,function(a){return`SELECT round(date_part('epoch', ${a}.job_now()) * 1000) as time`},"HG",0,function(a,b,c={}){return bD(b).functions.map(b=>{let d=bE(b.def,a);return"job_now"===b.name&&c.clockOverride&&(d=d.replace(n(d),` ${F(a)} `)),{name:b.name,expectedBody:o(n(d)),definition:d.replace(/\s+/g," ").trim()}})},"He",0,function(a){return`
    INSERT INTO ${a}.job (name, data, priority, retry_limit, retry_backoff, retry_delay, start_after, created_on, keep_until, deletion_seconds,
      expire_seconds, singleton_key, group_id, group_tier, heartbeat_seconds, policy, dead_letter, retry_delay_max,
      source_name, source_id, source_created_on, source_retry_count, source_output, source_root_id, trace_context)
    SELECT $1, $2::text::jsonb, $9, q.retry_limit, q.retry_backoff, q.retry_delay, ${a}.job_now(), ${a}.job_now(), ${a}.job_now() + q.retention_seconds * interval '1s', q.deletion_seconds,
      q.expire_seconds, $8, $10, $11, q.heartbeat_seconds, ${a5("$8::text")}, q.dead_letter, q.retry_delay_max,
      $4, $5, $6, $7, $3::text::jsonb, COALESCE($12::uuid, $5::uuid), $13::text::jsonb
    FROM ${a}.queue q WHERE q.name = $1
    ON CONFLICT DO NOTHING
  `},"II",0,function(a,b=!1){return`
    SELECT child_name as "childName", child_id as "childId"
    FROM ${a}.job_dependency
    WHERE parent_name = $1 AND parent_id = $2
      ${b?"AND (child_name, child_id) > ($3, $4::uuid)":""}
    ORDER BY child_name, child_id
    LIMIT ${b?"$5":"$3"}
  `},"IN",0,function(a,b=!1){return`
    SELECT
      id,
      name,
      host,
      pid,
      version,
      node_version as "nodeVersion",
      application_name as "applicationName",
      heartbeat_seconds as "heartbeatSeconds",
      supervise,
      schedule,
      migrate,
      persist_queue_stats as "persistQueueStats",
      persist_warnings as "persistWarnings",
      pool_max as "poolMax",
      pool_total as "poolTotal",
      pool_idle as "poolIdle",
      pool_waiting as "poolWaiting",
      workers,
      metrics,
      config,
      crash_restarts as "crashRestarts",
      crash_restarts_since as "crashRestartsSince",
      started_on as "startedOn",
      heartbeat_on as "heartbeatOn",
      stopped_on as "stoppedOn",
      stopped_on IS NULL AND heartbeat_on >= ${a}.job_now() - heartbeat_seconds * 3 * interval '1 second' as live
    FROM ${a}.instance
    ${b?`WHERE (started_on, id) > ((SELECT started_on FROM ${a}.instance WHERE id = $1::uuid), $1::uuid)`:""}
    ORDER BY started_on, id
    LIMIT ${b?"$2":"$1"}
  `},"IU",0,function(a,b){let d=function(a,{useLiveness:b=!1,pendingOnly:d=!1,versions:e}={}){let f=bz("c.version",e),g=`NOT EXISTS (
    SELECT 1 FROM ${a}.bam p
    WHERE p.version = c.version
      AND p.table_name = c.table_name
      AND p.created_on < c.created_on
      AND p.status <> 'completed'
  )`;if(!b)return`
      WITH candidate AS (
        SELECT c.id, c.status AS prior_status, c.started_on AS prior_started_on
        FROM ${a}.bam c
        WHERE ${d?"c.status = 'pending'":`(
          c.status IN ('pending', 'failed')
          OR (c.status = 'in_progress' AND c.started_on < ${a}.job_now() - interval '86400 seconds')
        )`}
        AND ${f}
        AND ${g}
        AND NOT EXISTS (
          SELECT 1 FROM ${a}.bam g
          WHERE g.status = 'in_progress' AND g.started_on >= ${a}.job_now() - interval '86400 seconds'
        )
        ORDER BY (c.status != 'pending'), c.created_on
        LIMIT 1
      )
      UPDATE ${a}.bam b
      SET status = 'in_progress', started_on = ${a}.job_now()
      FROM candidate
      WHERE b.id = candidate.id
        AND b.status = candidate.prior_status
        AND b.started_on IS NOT DISTINCT FROM candidate.prior_started_on
      RETURNING b.id, b.name, b.version, b.status, b.queue, b.table_name as "table", b.command, b.error,
                b.created_on as "createdOn", b.started_on as "startedOn", b.completed_on as "completedOn",
                (candidate.prior_status <> 'pending') as reattempt,
                candidate.prior_status as "priorStatus", candidate.prior_started_on::text as "priorStartedOn",
                b.started_on::text as "claimedStartedOn"
    `;let h=(b,d)=>`(
    ${b} < ${a}.job_now() - interval '300 seconds'
    AND NOT EXISTS (
    SELECT 1 FROM pg_locks l
    WHERE l.locktype = 'relation'
      AND l.granted
      AND l.mode = 'ShareUpdateExclusiveLock'
      AND l.database = (SELECT oid FROM pg_database WHERE datname = current_database())
      AND l.relation = to_regclass(quote_ident(${(0,c.J)((0,c.w)(a))}) || '.' || quote_ident(${d}))
  )
  )`;return`
    WITH candidate AS (
      SELECT c.id, c.status AS prior_status, c.started_on AS prior_started_on
      FROM ${a}.bam c
      WHERE ${d?"c.status = 'pending'":`(
        c.status IN ('pending', 'failed')
        OR (c.status = 'in_progress' AND ${h("c.started_on","c.table_name")})
      )`}
      AND ${f}
      AND ${g}
      AND NOT EXISTS (
        SELECT 1 FROM ${a}.bam g
        WHERE g.status = 'in_progress' AND NOT ${h("g.started_on","g.table_name")}
      )
      ORDER BY (c.status != 'pending'), c.created_on
      LIMIT 1
      FOR UPDATE OF c SKIP LOCKED
    )
    UPDATE ${a}.bam b
    SET status = 'in_progress', started_on = ${a}.job_now()
    FROM candidate
    WHERE b.id = candidate.id
      AND b.status = candidate.prior_status
      AND b.started_on IS NOT DISTINCT FROM candidate.prior_started_on
    RETURNING b.id, b.name, b.version, b.status, b.queue, b.table_name as "table", b.command, b.error,
              b.created_on as "createdOn", b.started_on as "startedOn", b.completed_on as "completedOn",
              (candidate.prior_status <> 'pending') as reattempt,
              candidate.prior_status as "priorStatus", candidate.prior_started_on::text as "priorStartedOn",
              b.started_on::text as "claimedStartedOn"
  `}(a,b);return b.noAdvisoryLocks?d:bv(a,d,"bamClaim")},"JM",0,function(a,b){return`
    SELECT j.id, gen_random_uuid() AS new_id
    FROM ${a}.${b} j
    WHERE ${a6(a,b)}
      AND EXISTS (SELECT 1 FROM ${a}.queue q WHERE q.name = COALESCE($2, j.source_name))
    ORDER BY j.created_on
    LIMIT $7
    FOR UPDATE
  `},"K9",0,function(a){return!!a?.includes(D)},"KM",0,function(a){return`
    INSERT INTO ${a}.subscription (event, name, created_on, updated_on)
    VALUES ($1, $2, ${a}.job_now(), ${a}.job_now())
    ON CONFLICT (event, name) DO UPDATE SET
      event = EXCLUDED.event,
      name = EXCLUDED.name,
      updated_on = ${a}.job_now()
  `},"KP",0,function(a){return`
    UPDATE ${a}.queue SET paused_on = COALESCE(paused_on, ${a}.job_now())
    WHERE name = $1
    RETURNING name
  `},"KZ",0,function(a,b,c,d={}){return bd(a,b,c,`state < '${s.active}'`,d)},"K_",0,function(a,b){return`
    UPDATE ${a}.bam
    SET status = 'completed', completed_on = ${a}.job_now(), error = NULL
    WHERE id = '${b}'
  `},"Kq",0,function(a,b,d,e,f={}){let{after:g,batchSize:h=1e4,noAdvisoryLocks:i,backend:j}=f,k=(0,c.J)(d),l=g?`AND ${e}_id > ${(0,c.J)(g)}::uuid`:"",m=g?`AND j.id > ${(0,c.J)(g)}::uuid`:"",n=`COALESCE((SELECT id FROM edge), '${bb}'::uuid)`,o=`
    WITH edge AS (
      SELECT ${e}_id AS id
      FROM ${a}.job_dependency
      WHERE ${e}_name = ${k} ${l}
      ORDER BY ${e}_id
      OFFSET ${h-1}
      LIMIT 1
    ),
    removed AS (
      DELETE FROM ${a}.job_dependency d
      WHERE ${e}_name = ${k} ${l}
        AND ${bc(`${e}_id`,`SELECT ${e}_id FROM ${a}.job_dependency WHERE ${e}_name = ${k} ${l}`,h,j)}
        AND NOT EXISTS (
          SELECT 1 FROM ${a}.${b} j
          WHERE j.name = ${k} ${m}
            AND j.id <= ${n}
            AND j.id = d.${e}_id
        )
      RETURNING 1
    )
    SELECT
      (SELECT id FROM edge) AS "walkCursor",
      (SELECT count(*) FROM removed)::int AS deleted
  `;return bv(a,o,b+"cleanupDependencies",i)},"L8",0,G,"LT",0,function(a,b){return`
    WITH prior AS (
      SELECT cron_on, EXTRACT( EPOCH FROM (${a}.job_now() - cron_on) ) as elapsed FROM ${a}.version
    ), claim AS (
      ${ax(a,"cron_on",b)}
    )
    SELECT prior.cron_on as "priorCronOn", prior.elapsed as "elapsed", EXISTS (SELECT 1 FROM claim) as "claimed",
      (SELECT claimed_on FROM claim) as "claimedOn"
    FROM prior
  `},"LZ",0,function(a,b,c){let d=aH[b],e="auto"===c?`WITH extent AS (
         SELECT min(captured_on) AS lo, max(captured_on) AS hi
         FROM ${a}.queue_stats
         WHERE name = $1
       ),
       bounds AS (
         SELECT
           greatest(coalesce($2::timestamptz, lo), lo) AS lo,
           least(coalesce($3::timestamptz, hi), hi)    AS hi
         FROM extent
       ),
       w AS (
         SELECT greatest(1, ceil(extract(epoch from (hi - lo))::float8 / greatest($5, 1)::float8)::bigint) AS secs
         FROM bounds
       )`:"WITH w AS (SELECT greatest($5, 1)::bigint AS secs)",f=a=>`to_timestamp(floor(extract(epoch from ${a})::float8 / w.secs::float8) * w.secs::float8)`;return`
    ${e},
    gauges AS (
      SELECT
        ${f("captured_on")} as bucket,
        ${d("deferred_count")} as "deferredCount",
        ${d("queued_count")}   as "queuedCount",
        ${d("ready_count")}    as "readyCount",
        ${d("active_count")}   as "activeCount",
        ${d("failed_count")}   as "failedCount",
        ${d("total_count")}    as "totalCount"
      FROM ${a}.queue_stats, w
      WHERE name = $1
        AND ($2::timestamptz IS NULL OR captured_on >= $2)
        AND ($3::timestamptz IS NULL OR captured_on <= $3)
      GROUP BY 1
    ),
    counters AS (
      SELECT
        ${f("delta_on")} as bucket,
        sum(created_delta)::int   as "createdDelta",
        sum(completed_delta)::int as "completedDelta",
        sum(failed_delta)::int    as "failedDelta",
        sum(delta_seconds)::int   as "deltaSeconds",
        max(delta_on)             as "deltaOn",
        max(ready_oldest_seconds) as "readyOldestSeconds"
      FROM ${a}.queue_stats, w
      WHERE name = $1
        AND delta_on IS NOT NULL
        AND ($2::timestamptz IS NULL OR delta_on >= $2)
        AND ($3::timestamptz IS NULL OR delta_on <= $3)
      GROUP BY 1
    ),
    placed AS (
      SELECT
        COALESCE(
          max(g.bucket) OVER (ORDER BY COALESCE(g.bucket, c.bucket) ROWS UNBOUNDED PRECEDING),
          min(g.bucket) OVER ()
        ) as bucket,
        g."deferredCount",
        g."queuedCount",
        g."readyCount",
        g."activeCount",
        g."failedCount",
        g."totalCount",
        c."createdDelta",
        c."completedDelta",
        c."failedDelta",
        c."deltaSeconds",
        c."deltaOn",
        c."readyOldestSeconds",
        c.bucket as "counterBucket"
      FROM gauges g
        FULL JOIN counters c ON c.bucket = g.bucket
    ),
    passes AS (
      SELECT ${f("delta_on")} as "counterBucket", wait_bins, run_bins
      FROM ${a}.queue_stats, w
      WHERE name = $1
        AND delta_on IS NOT NULL
        AND wait_bins IS NOT NULL
        AND ($2::timestamptz IS NULL OR delta_on >= $2)
        AND ($3::timestamptz IS NULL OR delta_on <= $3)
    ),
    slots AS (
      SELECT p.bucket, u.slot, coalesce(sum(u.w), 0)::int AS w, coalesce(sum(u.r), 0)::int AS r
      FROM (SELECT DISTINCT bucket, "counterBucket" FROM placed) p
        JOIN passes ps ON ps."counterBucket" = p."counterBucket",
        unnest(ps.wait_bins, ps.run_bins) WITH ORDINALITY AS u(w, r, slot)
      GROUP BY 1, 2
    ),
    histograms AS (
      SELECT
        bucket,
        array_agg(w ORDER BY slot) as "waitBins",
        array_agg(r ORDER BY slot) as "runBins"
      FROM slots
      GROUP BY 1
    ),
    folded AS (
    SELECT
      bucket as "capturedOn",
      max("deferredCount")::int as "deferredCount",
      max("queuedCount")::int   as "queuedCount",
      max("readyCount")::int    as "readyCount",
      max("activeCount")::int   as "activeCount",
      max("failedCount")::int   as "failedCount",
      max("totalCount")::int    as "totalCount",
      sum("createdDelta")::int   as "createdDelta",
      sum("completedDelta")::int as "completedDelta",
      sum("failedDelta")::int    as "failedDelta",
      sum("deltaSeconds")::int   as "deltaSeconds",
      max("deltaOn")             as "deltaOn",
      max("readyOldestSeconds")::int as "readyOldestSeconds"
    FROM placed
    WHERE bucket IS NOT NULL
    GROUP BY 1
    )
    SELECT f.*, h."waitBins", h."runBins"
    FROM folded f
      LEFT JOIN histograms h ON h.bucket = f."capturedOn"
    ORDER BY f."capturedOn" DESC
    LIMIT ${"auto"===c?"least($4, $5)":"$4"}
  `},"La",0,function(a,b,c,d={}){return bd(a,b,c,"true",d)},"Lj",0,function(a,b,c){return`
    WITH results AS (
      UPDATE ${a}.${b}
      SET heartbeat_on = ${a}.job_now()
      WHERE name = $1
        AND id = ANY($2::uuid[])
        AND state = '${s.active}'
        ${c?aM(3):""}
      RETURNING id
    )
    ${a1()}
  `},"Lk",0,bu,"Ly",0,function(a,b=!1,c=!1){return`
    SELECT ${aA} FROM ${a}.schedule
    WHERE name = $1
      ${c?"AND (name, key) > ($2, $3)":""}
    ORDER BY key
    ${b?`LIMIT $${c?4:2}`:""}
  `},"M",0,function(a){return`
    DELETE FROM ${a}.schedule
    WHERE name = $1
      AND COALESCE(key, '') = $2
  `},"MB",0,function(a,b){return`
    WITH resumable as (
      SELECT id, completed_on
      FROM ${a}.${b}
      WHERE name = $1
        AND id = ANY($2::uuid[])
        AND state = '${s.cancelled}'
    ),
    results as (
      UPDATE ${a}.${b} j
      SET completed_on = NULL,
        state = '${s.created}',
        upsert_by_key = NULL,
        start_after = GREATEST(j.start_after, ${a}.job_now()),
        keep_until = GREATEST(j.start_after, ${a}.job_now()) + ${a2("j.keep_until","j.start_after")}
      FROM resumable r
      WHERE j.name = $1
        AND j.id = r.id
        AND j.state = '${s.cancelled}'
      RETURNING r.completed_on
    )
    SELECT COUNT(*), (COUNT(*) FILTER (WHERE completed_on <= ${az(a)}))::int AS retained
    FROM results
  `},"MG",0,function(a,b){return`
    DO $$
    DECLARE
      r record;
      cutoff date := (${a}.job_now() AT TIME ZONE 'UTC')::date - ${b};
      suffix text;
      part_date date;
    BEGIN
      FOR r IN
        SELECT c.relname
        FROM pg_inherits i
        JOIN pg_class p ON p.oid = i.inhparent
        JOIN pg_class c ON c.oid = i.inhrelid
        JOIN pg_namespace n ON n.oid = p.relnamespace
        WHERE n.nspname = ${(0,c.J)((0,c.w)(a))} AND p.relname = 'queue_stats'
      LOOP
        suffix := substring(r.relname FROM 'queue_stats_(.*)$');
        IF suffix ~ '^[0-9]{8}$' THEN
          part_date := to_date(suffix, 'YYYYMMDD');
          IF part_date < cutoff THEN
            EXECUTE 'DROP TABLE IF EXISTS ${a}.' || quote_ident(r.relname);
          END IF;
        END IF;
      END LOOP;
    END;
    $$
  `},"NL",0,function(a,b){return`
    SELECT command FROM ${a}.bam
    WHERE status NOT IN ('completed', 'rejected')
      AND ${bz("version",b)}
  `},"NZ",0,function(a){return`SELECT to_regclass('${a}.version') as name`},"Nf",0,bG,"Ng",0,function(a,b=!1){let c=b=>`(SELECT ${b} FROM ${a}.bam WHERE id = $1::uuid)`;return`
    SELECT id, name, version, status, queue, table_name as "table", command, error,
           created_on as "createdOn", started_on as "startedOn", completed_on as "completedOn"
    FROM ${a}.bam
    ${b?`WHERE (version, created_on, id) > (${c("version")}, ${c("created_on")}, $1::uuid)`:""}
    ORDER BY version, created_on, id
    LIMIT ${b?"$2":"$1"}
  `},"OM",0,v,"Of",0,function(a,b){return`UPDATE ${a}.version SET version = '${b}'`},"P$",0,function(a,b=!0){let c=bD(b),d=c.tables.map(b=>`${a}.${b}`).join(", "),e=c.functions.map(b=>{var c;return`${a}.${b.name}(${(c=b.def).slice(c.indexOf("(")+1,c.indexOf(")")).split(",").map(a=>a.trim().replace(/\s+DEFAULT\s+.*$/i,"")).filter(Boolean).map(a=>a.split(/\s+/).slice(1).join(" ")).join(", ")})`}).join(", ");return`DROP FUNCTION IF EXISTS ${e};
DROP TABLE IF EXISTS ${d};
DROP TYPE IF EXISTS ${a}.job_state;`},"P4",0,function(a,b){return`
    SELECT t.relname as name,
      s.n_live_tup as "liveTuples",
      s.n_dead_tup as "deadTuples",
      (extract(epoch from GREATEST(s.last_autovacuum, s.last_vacuum)) * 1000)::float8 as "lastVacuum",
      extract(epoch from (now() - GREATEST(s.last_autovacuum, s.last_vacuum)))::int as "vacuumAgeSeconds",
      coalesce((SELECT option_value::int FROM pg_options_to_table(t.reloptions)
                 WHERE option_name = 'autovacuum_vacuum_threshold'),
               current_setting('autovacuum_vacuum_threshold')::int) as "threshold",
      coalesce((SELECT option_value::float8 FROM pg_options_to_table(t.reloptions)
                 WHERE option_name = 'autovacuum_vacuum_scale_factor'),
               current_setting('autovacuum_vacuum_scale_factor')::float8) as "scaleFactor",
      coalesce((SELECT option_value::boolean FROM pg_options_to_table(t.reloptions)
                 WHERE option_name = 'autovacuum_enabled'), true) as "autovacuumEnabled"
    FROM pg_catalog.pg_class t
    JOIN pg_catalog.pg_namespace n ON n.oid = t.relnamespace
    JOIN pg_catalog.pg_stat_user_tables s ON s.relid = t.oid
    WHERE n.nspname = ${(0,c.J)((0,c.w)(a))}
      AND t.relkind = 'r'
      AND ${bK(a,b)}
  `},"Pl",0,function(a,b){return`
    SELECT group_id, COUNT(*)::int AS count
    FROM ${a}.${b}
    WHERE name = $1
      AND state = '${s.active}'
      AND group_id = ANY($2::text[])
    GROUP BY group_id
  `},"Qw",0,function(a,b){let d=b.match(/CREATE\s+(?:UNIQUE\s+)?INDEX\s+CONCURRENTLY\s+(?:IF\s+NOT\s+EXISTS\s+)?"?([\w$]+)"?/i);return d?`
    SELECT NOT i.indisvalid AS invalid
    FROM pg_class c
    JOIN pg_index i ON i.indexrelid = c.oid
    JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = ${(0,c.J)((0,c.w)(a))} AND c.relname = ${(0,c.J)(d[1])}
  `:null},"R6",0,function(a){return`
    SELECT status, count(*)::int as count, max(created_on) as "lastCreatedOn"
    FROM ${a}.bam
    GROUP BY status
    ORDER BY status
  `},"RH",0,function(a,b){return`
    WITH input AS (
      SELECT * FROM json_to_recordset($2::text::json) AS x (id uuid, retry_count int, output jsonb)
    )
    UPDATE ${a}.${b} j
    SET completed_on = ${a}.job_now(),
      state = '${s.completed}',
      output = i.output
    FROM input i
    WHERE j.name = $1
      AND j.id = i.id
      ${aO("j.","i")}
    RETURNING j.id
  `},"Rl",0,function(a,b,c){return{text:`SELECT *, ${a4}
      FROM ${a}.${b} WHERE name = $1 AND id = ANY($2::uuid[]) AND state < '${s.completed}' ${c?aM(3):""}`,values:[]}},"Ry",0,function(a,b){return P(a,"id <> $1 AND (CASE WHEN $2::text IS NULL THEN name IS NULL AND host = $3 ELSE name = $2 END)",b)},"SL",0,function(a,b){return ax(a,"flow_on",b)},"Sn",0,function(a){return`
    UPDATE ${a}.queue SET paused_on = NULL
    WHERE name = $1
    RETURNING notify
  `},"T2",0,function(a,b){return`
    INSERT INTO ${a}.job ${a7}
    SELECT ${a8(a,"p.new_id","$2")}
    FROM unnest($1::uuid[], $3::uuid[]) AS p (id, new_id)
      JOIN ${a}.${b} m ON m.name = $4 AND m.id = p.id
      JOIN ${a}.queue q ON q.name = COALESCE($2, m.source_name)
    ORDER BY m.created_on
    ON CONFLICT DO NOTHING
    RETURNING id
  `},"TO",0,function(a,b,d){let e=bJ(d?.minPages,bG.minPages,"minPages"),f=bJ(d?.maxEntriesPerPage,bG.maxEntriesPerPage,"maxEntriesPerPage"),g=bJ(d?.minSizeRatio,bG.minSizeRatio,"minSizeRatio");return`
    SELECT
      i.relname as name,
      t.relname as table,
      i.relpages as pages,
      ${bI}
      pg_has_role(current_user, i.relowner, 'USAGE') as owned
    FROM pg_class i
    JOIN pg_index x ON x.indexrelid = i.oid
    JOIN pg_class t ON t.oid = x.indrelid
    JOIN pg_namespace n ON n.oid = i.relnamespace
    ${bH}
    WHERE n.nspname = ${(0,c.J)((0,c.w)(a))}
      AND i.relkind = 'i'
      AND x.indisvalid
      AND ${bK(a,b)}
      AND i.relpages > ${e}
      AND i.reltuples >= 0
      AND i.reltuples / GREATEST(i.relpages, 1) < ${f}
      AND i.relpages > ${g} * GREATEST(ceil((i.reltuples * (w.key_width + 20)) / 8192.0), 1)
    ORDER BY pg_relation_size(i.oid) DESC
  `},"TW",0,function(a,b){let c=`name = $1 AND (id, retry_count) IN (SELECT id, retry_count FROM output_map) AND state = '${s.active}'`;return`
    WITH output_map AS (
      SELECT * FROM json_to_recordset($2::text::json) AS x (id uuid, retry_count int, output jsonb)
    ),
    ${a3(a,b,c,"(SELECT om.output FROM output_map om WHERE om.id = deleted_jobs.id)")}
    ${a1()}
  `},"Tr",0,function(a){return`SELECT to_regclass('${a}.${z}') as name`},"UA",0,function(a){return`
    WITH ${Q(a)},
    crashed AS (
      SELECT id, crash_restarts, crash_restarts_since, heartbeat_on,
        row_number() OVER (ORDER BY started_on, id) as n,
        count(*) OVER () as k
      FROM streak
      WHERE ${R(a)}
    ),
    head AS (
      SELECT crash_restarts as base, COALESCE(crash_restarts_since, heartbeat_on) as since, k
      FROM crashed WHERE n = 1
    ),
    counts AS (
      SELECT c.id, h.base + c.n - 1 as restarts, h.since
      FROM crashed c, head h
      WHERE c.n > 1
      UNION ALL
      SELECT me.id, COALESCE(h.base + h.k, 0), h.since
      FROM me LEFT JOIN head h ON true
    )
    UPDATE ${a}.instance i
    SET crash_restarts = counts.restarts::int,
      crash_restarts_since = counts.since
    FROM counts
    WHERE i.id = counts.id
  `},"Um",0,function(a){return`
    INSERT INTO ${a}.warning (type, message, data, created_on)
    VALUES ($1, $2, $3::text::jsonb, ${a}.job_now())
  `},"Ur",0,function(a){return`SELECT ${aA} FROM ${a}.schedule WHERE name = $1 AND COALESCE(key, '') = $2`},"Uv",0,function(a,b){let c=`
    INSERT INTO ${a}.job_dependency (child_name, child_id, parent_name, parent_id)
    SELECT child_name, child_id, parent_name, parent_id
    FROM json_to_recordset($1::text::json) AS x (
      child_name text,
      child_id uuid,
      parent_name text,
      parent_id uuid
    )
    ON CONFLICT DO NOTHING
  `;return b?c.replace("$1",()=>bt(b)):c},"Vz",0,function(a){return`
    INSERT INTO ${a}.schedule (name, key, kind, cron, timezone, data, options, created_on, updated_on, sent_on)
    VALUES ($1, $2, $3, $4, $5, $6, $7, ${a}.job_now(), ${a}.job_now(), ${a}.job_now())
    ON CONFLICT (name, key) DO UPDATE SET
      kind = EXCLUDED.kind,
      cron = EXCLUDED.cron,
      timezone = EXCLUDED.timezone,
      data = EXCLUDED.data,
      options = EXCLUDED.options,
      updated_on = ${a}.job_now(),
      sent_on = CASE
        WHEN ${a}.schedule.cron = EXCLUDED.cron
          AND COALESCE(${a}.schedule.timezone, 'UTC') = COALESCE(EXCLUDED.timezone, 'UTC')
          AND COALESCE(${a}.schedule.options->>'precision', '${w.minute}') = COALESCE(EXCLUDED.options->>'precision', '${w.minute}')
        THEN ${a}.schedule.sent_on
        ELSE ${a}.job_now()
      END
  `},"WI",0,function(a,b=!1,c=!1){return`
    SELECT ${aA} FROM ${a}.schedule
    ${c?"WHERE (name, key) > ($1, $2)":""}
    ORDER BY name, key
    ${b?`LIMIT $${c?3:1}`:""}
  `},"WT",0,function(a,b,c){var d,e,f,g,h,i,j;let k=c?.noTablePartitioning??!1,l=c?.noDeferrableConstraints??!1,m=c?.noAdvisoryLocks??!1,n=c?.noCoveringIndexes??!1;if(c?.inlineTableIndexes&&k){return bv(a,(d=a,e=b,[(f={createSchema:c?.createSchema,noDeferrable:l,noCovering:n}).createSchema?B(d):"",C(d),G(d),H(d),I(d),J(d),K(d),L(d),A(X(d,!0),[ac(d),$(d,f.noDeferrable,f.noCovering)]),A(M(d),[N(d)]),A(aC(d,!0),[aD(d,f.noCovering),aE(d)]),A(O(d),[V(d)]),W(d),_(d,!0),aa(d,!0),aI(d,e)]),void 0,m)}let o=[c?.createSchema?B(a):"",C(a),G(a),H(a),I(a),J(a),K(a),L(a),k?"":(g=a,`
    CREATE FUNCTION ${g}.job_table_format(command text, table_name text)
    RETURNS text AS
    $$
      SELECT format(
        regexp_replace(
          regexp_replace(command, '\\.job\\y', '.%1$I', 'g'),
          '\\yjob_i(\\d+)', '%1$s_i\\1', 'g'
        ),
        table_name
      );
    $$
    LANGUAGE sql IMMUTABLE;
  `),k?"":(h=a,`
    CREATE FUNCTION ${h}.job_table_run(command text, tbl_name text DEFAULT NULL, queue_name text DEFAULT NULL)
    RETURNS VOID AS
    $$
    DECLARE
      tbl RECORD;
    BEGIN
      IF queue_name IS NOT NULL THEN
        SELECT table_name INTO tbl_name FROM ${h}.queue WHERE name = queue_name;
      END IF;

      IF tbl_name IS NOT NULL THEN
        EXECUTE ${h}.job_table_format(command, tbl_name);
        RETURN;
      END IF;

      EXECUTE ${h}.job_table_format(command, '${z}');

      FOR tbl IN SELECT table_name FROM ${h}.queue WHERE partition = true
      LOOP
        EXECUTE ${h}.job_table_format(command, tbl.table_name);
      END LOOP;
    END;
    $$
    LANGUAGE plpgsql;
  `),k?"":(i=a,`
    CREATE FUNCTION ${i}.job_table_run_async(command_name text, version int, command text, tbl_name text DEFAULT NULL, queue_name text DEFAULT NULL)
    RETURNS VOID AS
    $$
    BEGIN
      IF queue_name IS NOT NULL THEN
        SELECT table_name INTO tbl_name FROM ${i}.queue WHERE name = queue_name;
      END IF;

      IF tbl_name IS NOT NULL THEN
        INSERT INTO ${i}.bam (name, version, status, queue, table_name, command)
        VALUES (
          command_name,
          version,
          'pending',
          queue_name,
          tbl_name,
          ${i}.job_table_format(command, tbl_name)
        );
        RETURN;
      END IF;

      INSERT INTO ${i}.bam (name, version, status, queue, table_name, command)
      SELECT
        command_name,
        version,
        'pending',
        NULL,
        '${z}',
        ${i}.job_table_format(command, '${z}')
      UNION ALL
      SELECT
        command_name,
        version,
        'pending',
        queue.name,
        queue.table_name,
        ${i}.job_table_format(command, queue.table_name)
      FROM ${i}.queue
      WHERE partition = true;
    END;
    $$
    LANGUAGE plpgsql;
  `),X(a,k),ac(a),k?$(a,l,n):(j=a,`
    CREATE TABLE ${j}.${z} (LIKE ${j}.job INCLUDING GENERATED INCLUDING DEFAULTS);

    SELECT ${j}.job_table_run($cmd$${ac(j)}$cmd$, '${z}');
    SELECT ${j}.job_table_run($cmd$${ad(j)}$cmd$, '${z}');
    SELECT ${j}.job_table_run($cmd$${ae(j)}$cmd$, '${z}');
    SELECT ${j}.job_table_run($cmd$${af(j)}$cmd$, '${z}');
    SELECT ${j}.job_table_run($cmd$${ag(j)}$cmd$, '${z}');
    SELECT ${j}.job_table_run($cmd$${ah(j)}$cmd$, '${z}');
    SELECT ${j}.job_table_run($cmd$${ak(j)}$cmd$, '${z}');
    SELECT ${j}.job_table_run($cmd$${al(j)}$cmd$, '${z}');
    SELECT ${j}.job_table_run($cmd$${am(j)}$cmd$, '${z}');
    SELECT ${j}.job_table_run($cmd$${an(j)}$cmd$, '${z}');
    SELECT ${j}.job_table_run($cmd$${ai(j)}$cmd$, '${z}');
    SELECT ${j}.job_table_run($cmd$${aj(j)}$cmd$, '${z}');
    SELECT ${j}.job_table_run($cmd$${ao(j)}$cmd$, '${z}');
    SELECT ${j}.job_table_run($cmd$${ap(j)}$cmd$, '${z}');
    SELECT ${j}.job_table_run($cmd$${aq(j)}$cmd$, '${z}');
    SELECT ${j}.job_table_run($cmd$${ar(j)}$cmd$, '${z}');
    SELECT ${j}.job_table_run($cmd$${as(j)}$cmd$, '${z}');
    SELECT ${j}.job_table_run($cmd$${at(j)}$cmd$, '${z}');
    SELECT ${j}.job_table_run($cmd$${au(j)}$cmd$, '${z}');
    SELECT ${j}.job_table_run($cmd$${av(j)}$cmd$, '${z}');
    SELECT ${j}.job_table_run($cmd$${aw(j)}$cmd$, '${z}');

    ALTER TABLE ${j}.job ATTACH PARTITION ${j}.${z} DEFAULT;
  `),M(a),N(a),aC(a,k),aD(a,n),k?aE(a):"",k?"":aF(a),O(a),V(a),W(a),_(a,k),aa(a,k),aI(a,b)];return bv(a,o,void 0,m)},"XG",0,function(a,b=!1,c=!1){return`
    SELECT ${aB} FROM ${a}.subscription
    ${c?"WHERE (event, name) > ($1, $2)":""}
    ORDER BY event, name
    ${b?`LIMIT $${c?3:1}`:""}
  `},"XI",0,function(a,b,c){var d,e,f,g;let h=`name = $1 AND id = ANY($2::uuid[]) AND state < '${s.completed}' ${c?aM(4):""}`;return d=a,e=b,f=h,g="$3::jsonb",`
    WITH ${a3(d,e,f,g)}
    ${a1()}
  `},"XK",0,"SELECT version() AS version","XN",0,function(a,b){return`
    UPDATE ${a}.queue
    SET retained_count = $2,
      retained_on = to_timestamp($3::float8 / 1000),
      total_count = queued_count + active_count + failed_count + $2 + (
        SELECT count(*)::int
        FROM ${a}.${b} j
        WHERE j.name = $1
          AND j.completed_on > to_timestamp($3::float8 / 1000)
          AND j.completed_on <= ${a}.job_now()
          AND ${y}
      )
    WHERE name = $1
  `},"XO",0,function(a){return`
    INSERT INTO ${a}.instance (${S})
    VALUES (${T}, ${a}.job_now(), ${a}.job_now())
    ON CONFLICT (id) DO UPDATE SET
      name = EXCLUDED.name,
      host = EXCLUDED.host,
      pid = EXCLUDED.pid,
      version = EXCLUDED.version,
      node_version = EXCLUDED.node_version,
      heartbeat_seconds = EXCLUDED.heartbeat_seconds,
      supervise = EXCLUDED.supervise,
      schedule = EXCLUDED.schedule,
      migrate = EXCLUDED.migrate,
      persist_queue_stats = EXCLUDED.persist_queue_stats,
      persist_warnings = EXCLUDED.persist_warnings,
      application_name = EXCLUDED.application_name,
      config = EXCLUDED.config,
      started_on = EXCLUDED.started_on,
      stopped_on = NULL,
      crash_restarts = 0,
      crash_restarts_since = NULL,
      ${U}
    RETURNING started_on as "startedOn"
  `},"YB",0,function(a,b){return`
    DELETE FROM ${a}.instance
    WHERE heartbeat_on < ${a}.job_now() - interval '${b} days'
  `},"YE",0,function(a,b,c){return{text:`
    WITH locked_parents AS (
      SELECT j.name, j.id
      FROM ${a}.${b} j
      WHERE j.blocking
        AND j.state = '${s.completed}'
        AND j.name = ANY($1::text[])
      ORDER BY j.name, j.id
      FOR UPDATE OF j SKIP LOCKED
      LIMIT 1000
    ),
    decremented AS (
      SELECT d.child_name, d.child_id, COUNT(*)::int AS n
      FROM ${a}.job_dependency d
      JOIN locked_parents p ON d.parent_name = p.name
        AND d.parent_id = p.id
      GROUP BY d.child_name, d.child_id
    ),
    ${aQ(a)},
    unblocked AS (
      ${aR(a)}
      RETURNING 1
    ),
    cleared AS (
      UPDATE ${a}.${b} j
      SET blocking = false
      FROM locked_parents p
      WHERE j.name = p.name
        AND j.id = p.id
      RETURNING 1
    )
    SELECT COUNT(*)::int AS resolved FROM cleared
  `,values:[c]}},"YV",0,function(a){return`
    DELETE FROM ${a}.subscription
    WHERE event = $1 and name = $2
  `},"YX",0,aZ,"Yh",0,function(a){let b=(0,c.J)((0,c.w)(a));return`
    SELECT n.nspname as name
    FROM pg_namespace n
    JOIN pg_class c ON c.relnamespace = n.oid AND c.relname = 'version' AND c.relkind IN ('r', 'p')
    WHERE lower(n.nspname) = lower(${b}) AND n.nspname <> ${b}
    ORDER BY n.nspname
  `},"Z0",0,function(a){return`
    (SELECT name, 'queue' AS kind FROM ${a}.queue WHERE dead_letter = $1 AND name <> $1 LIMIT 1)
    UNION ALL
    (SELECT name, 'job' AS kind FROM ${a}.job WHERE dead_letter = $1 AND name <> $1 LIMIT 1)
    LIMIT 1
  `},"ZL",0,function(a,b,c){let{queued:d,byKey:e,byData:f,byId:g,after:h}=c,i=1,j=[];if(g&&(++i,j.push(`AND id = $${i}`)),e&&(++i,j.push(`AND singleton_key = $${i}`)),f&&(++i,j.push(`AND data @> $${i}::text::jsonb`)),d&&j.push(`AND state < '${s.active}'`),h){let a=`$${++i}::timestamptz`,b=`$${++i}::uuid`;j.push(`AND created_on >= ${a}`),j.push(`AND (created_on, id) > (${a}, ${b})`)}return`
    SELECT ${Z}
    FROM ${a}.${b}
    WHERE name = $1
      ${j.join("\n      ")}
    ORDER BY created_on, id
    LIMIT $${++i}
    `},"ZN",0,function(a){return`
    INSERT INTO ${a}.instance (${S})
    VALUES (${T}, $20::timestamptz, ${a}.job_now())
    ON CONFLICT (id) DO UPDATE SET
      ${U}
  `},"ZR",0,function(a,b,c,d=1e3){return{text:`SELECT *, ${a4}
      FROM ${a}.${b}
      WHERE ${a$(a,c)}
      LIMIT ${d}`,values:[]}},"ZU",0,function(a,b){let c=`name = $1 AND (id, retry_count) IN (SELECT id, retry_count FROM output_map) AND state = '${s.active}'`;return`
    WITH output_map AS (
      SELECT * FROM json_to_recordset($2::text::json) AS x (id uuid, retry_count int, output jsonb)
    ),
    ${a3(a,b,c,"(SELECT om.output FROM output_map om WHERE om.id = deleted_jobs.id)",!0)}
    ${a1()}
  `},"Zb",0,"job","Zg",0,by,"Zy",0,function(a,b){return ax(a,"bam_on",b)},"_I",0,20,"_n",0,function(a,b,c,d={}){let e=bp(a,b,[c]).text.replaceAll("$1::text[]",bs([c])),f=bx(a,"queue-stats",d.noAdvisoryLocks||d.firstCapture);return`
    WITH ${f.cte}stats AS (SELECT * FROM (${e}) agg WHERE true${f.guard})
    UPDATE ${a}.queue SET
      deferred_count = COALESCE(stats."deferredCount", 0),
      blocked_count = COALESCE(stats."blockedCount", 0),
      queued_count = COALESCE(stats."queuedCount", 0),
      ready_count = COALESCE(stats."readyCount", 0),
      active_count = COALESCE(stats."activeCount", 0),
      failed_count = COALESCE(stats."failedCount", 0),
      ${bq(bg(a))}
      singletons_active = stats."singletonsActive",
      monitor_on = ${a}.job_now()
    FROM (
      SELECT q.name
      FROM unnest(${bs([c])}) AS q(name)
    ) q
    LEFT JOIN stats ON stats.name = q.name
    WHERE queue.name = q.name${f.guard}
    RETURNING
      queue.name,
      queue.deferred_count as "deferredCount",
      queue.queued_count as "queuedCount",
      queue.ready_count as "readyCount",
      queue.active_count as "activeCount",
      queue.failed_count as "failedCount",
      queue.total_count as "totalCount",
      queue.created_delta as "createdDelta",
      queue.completed_delta as "completedDelta",
      queue.failed_delta as "failedDelta",
      queue.delta_seconds as "deltaSeconds",
      queue.delta_on as "deltaOn",
      queue.monitor_on as "capturedOn"
  `},"ai",0,function(a,b=!1){return`
    SELECT parent_name as "parentName", parent_id as "parentId"
    FROM ${a}.job_dependency
    WHERE child_name = $1 AND child_id = $2
      ${b?"AND (parent_name, parent_id) > ($3, $4::uuid)":""}
    ORDER BY parent_name, parent_id
    LIMIT ${b?"$5":"$3"}
  `},"al",0,bP,"b2",0,bv,"bF",0,function(a){return`SELECT 1 FROM ${a}.warning WHERE id = $1::uuid`},"bL",0,function(a,b){let c=new Set(bC),d=new Map;for(let{table:e,def:f}of bD(b).constraints)c.has(e)&&(d.get(e)??d.set(e,[]).get(e)).push(bE(f,a));return[...d].map(([a,b])=>({table:a,constraints:b}))},"c$",0,function(a){return`SELECT version from ${a}.version`},"cP",0,function(a,b){return`
    WITH candidates AS (
      SELECT j.id, gen_random_uuid() AS new_id
      FROM ${a}.${b} j
      JOIN ${a}.queue q ON q.name = COALESCE($2, j.source_name)
      WHERE ${a6(a,b)}
      ORDER BY j.created_on
      LIMIT $7
      FOR UPDATE OF j SKIP LOCKED
    ),
    ins AS (
      INSERT INTO ${a}.job ${a7}
      SELECT ${a8(a,"c.new_id","$2")}
      FROM candidates c
        JOIN ${a}.${b} m ON m.name = $1 AND m.id = c.id
        JOIN ${a}.queue q ON q.name = COALESCE($2, m.source_name)
      ORDER BY m.created_on
      ON CONFLICT DO NOTHING
      RETURNING id
    ),
    settled AS (
      SELECT c.id, (i.id IS NOT NULL) AS inserted
      FROM candidates c LEFT JOIN ins i ON i.id = c.new_id
    ),
    removed AS (
      DELETE FROM ${a}.${b}
      WHERE name = $1 AND id IN (SELECT id FROM settled WHERE inserted)
    ),
    repointed AS (
      UPDATE ${a}.job_dependency d
      SET parent_name = r.new_name, parent_id = r.new_id
      FROM (
        SELECT c.new_id, COALESCE($2, m.source_name) AS new_name, m.source_name, m.source_id
        FROM candidates c
          JOIN ins i ON i.id = c.new_id
          JOIN ${a}.${b} m ON m.name = $1 AND m.id = c.id
      ) r
      WHERE d.parent_name = r.source_name
        AND d.parent_id = r.source_id
    ),
    conflicted AS (
      UPDATE ${a}.${b} j
      SET ${ba(a)}
      FROM settled s, ${a}.queue q
      WHERE j.name = $1
        AND j.id = s.id
        AND NOT s.inserted
        AND q.name = COALESCE($2, j.source_name)
        AND ${a9(a,b,"m.name = $1 AND m.id IN (SELECT id FROM settled WHERE NOT inserted)")}
    )
    SELECT count(*)::int AS moved FROM ins
  `},"dp",0,function(a,b,c,d={}){return bd(a,b,c,`state > '${s.active}'`,d)},"e0",0,ab,"eV",0,function(a,b){return`SELECT version::int/(version::int-${b}) from ${a}.version`},"eW",0,"division by zero","es",0,function(a,b,c,d){let e=b&&b.length>0,f=e?[b]:[],g=e?["q.name = ANY($1::text[])"]:[];return void 0!==d&&(f.push(d),g.push(`q.name > $${f.length}`)),void 0!==c&&f.push(c),{text:`
    SELECT
      q.name,
      q.policy,
      q.retry_limit as "retryLimit",
      q.retry_delay as "retryDelay",
      q.retry_backoff as "retryBackoff",
      q.retry_delay_max as "retryDelayMax",
      q.expire_seconds as "expireInSeconds",
      q.retention_seconds as "retentionSeconds",
      q.deletion_seconds as "deleteAfterSeconds",
      q.partition,
      q.heartbeat_seconds as "heartbeatSeconds",
      q.notify,
      q.paused_on IS NOT NULL as paused,
      q.paused_on as "pausedOn",
      q.dead_letter as "deadLetter",
      q.deferred_count as "deferredCount",
      q.blocked_count as "blockedCount",
      q.warning_queued as "warningQueueSize",
      q.queued_count as "queuedCount",
      q.ready_count as "readyCount",
      q.active_count as "activeCount",
      q.failed_count as "failedCount",
      q.total_count as "totalCount",
      q.created_delta as "createdDelta",
      q.completed_delta as "completedDelta",
      q.failed_delta as "failedDelta",
      q.delta_seconds as "deltaSeconds",
      q.delta_on as "deltaOn",
      q.wait_bins as "waitBins",
      q.run_bins as "runBins",
      q.ready_oldest_seconds as "readyOldestSeconds",
      q.singletons_active as "singletonsActive",
      q.table_name as "table",
      q.created_on as "createdOn",
      q.updated_on as "updatedOn"
    FROM ${a}.queue q
    ${g.length?`WHERE ${g.join(" AND ")}`:""}
    ORDER BY q.name
    ${void 0!==c?`LIMIT $${f.length}`:""}
   `,values:f}},"fZ",0,function(a,b=!1){return`
    SELECT
      id,
      type,
      message,
      data,
      created_on as "createdOn"
    FROM ${a}.warning
    WHERE ($1::text IS NULL OR type = $1)
    ${b?`AND (created_on, id) < ((SELECT created_on FROM ${a}.warning WHERE id = $3::uuid), $3::uuid)`:""}
    ORDER BY created_on DESC, id DESC
    LIMIT $2
  `},"fa",0,function(a,b,c,d,e,f={}){var g;let h,i,j=bp(a,b,c,e,f),k=e?(h=bh("queue",g=bg(a,f.lag),f.resetMax),i=`round(extract(epoch from (${g} - ${h})))::int`,`
      created_delta = COALESCE(stats."createdDelta", 0),
      completed_delta = COALESCE(stats."completedDelta", 0),
      failed_delta = COALESCE(stats."failedDelta", 0),
      delta_seconds = CASE WHEN ${i} < 0 THEN 0 ELSE ${i} END,
      delta_on = GREATEST(queue.delta_on, ${g}),
      wait_bins = COALESCE(stats."waitBins", ${bm}),
      run_bins = COALESCE(stats."runBins", ${bm}),
      ready_oldest_seconds = COALESCE(stats."readyOldestSeconds", 0),`):"",l=j.text.replaceAll("$1::text[]",bs(c)),m=bx(a,"queue-stats",d),n=m.cte?`released AS (
      UPDATE ${a}.queue SET monitor_claim_on = NULL
      FROM (
        SELECT name
        FROM ${a}.queue
        WHERE name = ANY(${bs(c)}) AND NOT (SELECT got FROM lock)
        ORDER BY name
        FOR NO KEY UPDATE
      ) r
      WHERE queue.name = r.name
    ),
    `:"";return bu(`
    WITH ${m.cte}${n}stats AS (SELECT * FROM (${l}) agg WHERE true${m.guard})
    UPDATE ${a}.queue SET
      deferred_count = COALESCE(stats."deferredCount", 0),
      blocked_count = COALESCE(stats."blockedCount", 0),
      queued_count = COALESCE(stats."queuedCount", 0),
      ready_count = COALESCE(stats."readyCount", 0),
      active_count = COALESCE(stats."activeCount", 0),
      failed_count = COALESCE(stats."failedCount", 0),
      ${bq(bg(a,f.lag))}${k}
      singletons_active = stats."singletonsActive",
      monitor_on = ${a}.job_now(),
      ready_history = (
        SELECT COALESCE(array_agg(v ORDER BY ord), '{}'::int[])
        FROM (
          SELECT v, ord
          FROM (
            SELECT COALESCE(stats."readyCount", 0)::int AS v, 0::bigint AS ord
            UNION ALL
            SELECT h.v, h.ord
            FROM unnest(COALESCE(queue.ready_history, '{}'::int[])) WITH ORDINALITY AS h(v, ord)
          ) merged
          ORDER BY ord
          LIMIT 60
        ) capped
      )
    FROM (
      SELECT name
      FROM ${a}.queue
      WHERE name = ANY(${bs(c)})${m.guard}
        AND (SELECT count(*) FROM stats) >= 0
      ORDER BY name
      FOR NO KEY UPDATE
    ) q
    LEFT JOIN stats ON stats.name = q.name
    WHERE queue.name = q.name${m.guard}
    RETURNING
      queue.name,
      queue.queued_count as "queuedCount",
      queue.warning_queued as "warningQueueSize",${e?'\n      COALESCE(stats."trueUp", false) as "trueUp",':""}
      ${br} as "pinSeconds"
  `)},"g7",0,function(){return"SELECT current_database() AS name"},"g9",0,1e3,"gZ",0,"pgboss","h6",0,function(a,b,c,d,e={}){let f=bs(c),g=e.trueUpMax??bf,h=bx(a,"queue-stats",d);return bu(`
    WITH ${h.cte}win AS (
      SELECT w.*, row_number() OVER (PARTITION BY w.name ORDER BY w.delta_on, w.captured_on) AS i
      FROM (${function(a,b,c=bf){return`
      SELECT x.id, x.captured_on, x.name, x.delta_on, x.created_delta, x.completed_delta, x.failed_delta,
        ${bk("x.b","x.f")} AS h
      FROM (
        SELECT s.id, s.captured_on, s.name, s.delta_on, s.created_delta, s.completed_delta, s.failed_delta,
          COALESCE(
            max(CASE WHEN ${bi(a,c)} THEN s.delta_on END)
              OVER (PARTITION BY s.name),
            min(s.delta_on) OVER (PARTITION BY s.name)
          ) AS b,
          min(CASE WHEN ${bj(a,"q")} THEN s.delta_on END) OVER (PARTITION BY s.name) AS f
        FROM ${a}.queue_stats s
        JOIN ${a}.queue q ON q.name = s.name
        WHERE s.name = ANY(${b}) AND ${bl(a,c)}
      ) x`}(a,f,g)}) w
      WHERE w.delta_on > w.h${h.guard}
    ),
    th AS (
      SELECT w.name, w.h, array_prepend(w.h, array_agg(w.delta_on ORDER BY w.i)) AS t
      FROM win w
      GROUP BY w.name, w.h
    ),
    binned AS (
      SELECT j.name, width_bucket(j.created_on, th.t) AS cb, NULL::int AS fb, j.state
      FROM th
      JOIN ${a}.${b} j ON j.name = th.name AND j.created_on >= th.h
      UNION ALL
      SELECT j.name, NULL::int AS cb, width_bucket(j.completed_on, th.t) AS fb, j.state
      FROM th
      JOIN ${a}.${b} j ON j.name = th.name AND j.completed_on >= th.h
      WHERE j.state IN ('${s.completed}', '${s.failed}')
    ),
    grouped AS (
      SELECT name, cb, fb, state, count(*)::int AS n
      FROM binned
      WHERE cb IS NOT NULL OR fb IS NOT NULL
      GROUP BY 1, 2, 3, 4
    ),
    counted AS (
      SELECT name, cb AS i, sum(n)::int AS created, 0 AS completed, 0 AS failed
      FROM grouped WHERE cb IS NOT NULL GROUP BY 1, 2
      UNION ALL
      SELECT name, fb AS i, 0,
        COALESCE(sum(n) FILTER (WHERE state = '${s.completed}'), 0)::int,
        COALESCE(sum(n) FILTER (WHERE state = '${s.failed}'), 0)::int
      FROM grouped WHERE fb IS NOT NULL GROUP BY 1, 2
    ),
    recount AS (
      SELECT w.id, w.captured_on,
        sum(c.created)::int AS created, sum(c.completed)::int AS completed, sum(c.failed)::int AS failed
      FROM win w
      JOIN counted c ON c.name = w.name AND c.i = w.i
      GROUP BY w.id, w.captured_on
    ),
    raised AS (
      UPDATE ${a}.queue_stats s SET
        created_delta = GREATEST(s.created_delta, r.created),
        completed_delta = GREATEST(s.completed_delta, r.completed),
        failed_delta = GREATEST(s.failed_delta, r.failed)
      FROM recount r
      WHERE s.id = r.id AND s.captured_on = r.captured_on${h.guard}
        AND (r.created > s.created_delta OR r.completed > s.completed_delta OR r.failed > s.failed_delta)
      RETURNING s.id
    )
    SELECT (SELECT count(*) FROM raised)::int AS raised, ${br} as "pinSeconds"
    WHERE true${h.guard}
  `)},"hN",0,function(a,b){return{text:`DELETE FROM ${a}.${b} WHERE name = $1 AND id = ANY($2::uuid[])`,values:[]}},"hk",0,function(a){return`
    UPDATE ${a}.schedule s SET kind = k.kind
    FROM json_to_recordset($1::text::json) as k (name text, key text, kind text, cron text)
    WHERE s.name = k.name
      AND COALESCE(s.key, '') = k.key
      AND s.cron = k.cron
  `},"iQ",0,function(a,b){let c=b.match(/CREATE\s+(?:UNIQUE\s+)?INDEX\s+CONCURRENTLY\s+(?:IF\s+NOT\s+EXISTS\s+)?("?[\w$]+"?)/i);return c?`DROP INDEX CONCURRENTLY IF EXISTS ${a}.${c[1]}`:null},"is",0,function(a,b){return`
    INSERT INTO ${a}.${b} (
      id, name, priority, data, state, retry_limit, retry_count, retry_delay,
      retry_backoff, retry_delay_max, start_after, started_on, singleton_key, singleton_on,
      group_id, group_tier, expire_seconds, deletion_seconds, created_on, completed_on,
      keep_until, policy, output, dead_letter,
      heartbeat_on, heartbeat_seconds, blocked, blocking, pending_dependencies,
      source_name, source_id, source_created_on, source_retry_count, source_output, source_root_id, trace_context
    ) VALUES (
      $1, $2, $3, $4::text::jsonb, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20,
      $11::timestamptz + ${a2("$21::timestamptz","$37::timestamptz")}, $22,
      $23::text::jsonb, $24, $25, $26, $27, $28, $29, $30, $31, $32, $33, $34::text::jsonb, $35, $36::text::jsonb
    ) ON CONFLICT DO NOTHING
    RETURNING id
  `},"j$",0,function(a,b){return`
    SELECT ${Z}
    FROM ${a}.${b}
    WHERE name = $1
      AND id = $2
    `},"jE",0,function(a){return 2*a>7200?`interval '${2*a} seconds'`:be},"jN",0,function(a){return`
    SELECT name FROM ${a}.subscription
    WHERE event = $1
  `},"ji",0,function(a,{table:b,name:c},d){let e=aZ(a,{table:b,name:c,returnId:!0}).replace("$1",()=>bt(d));return`
    WITH ins AS (
      ${e}
    )
    SELECT 1 / (CASE WHEN (SELECT count(*) FROM ins) = ${d.length} THEN 1 ELSE 0 END)
  `},"jo",0,function(a,b){return`
    SELECT
      i.relname as name,
      t.relname as table,
      i.relpages as pages,
      ${bI}
      pg_has_role(current_user, i.relowner, 'USAGE') as owned
    FROM pg_class i
    JOIN pg_index x ON x.indexrelid = i.oid
    JOIN pg_class t ON t.oid = x.indrelid
    JOIN pg_namespace n ON n.oid = i.relnamespace
    WHERE n.nspname = ${(0,c.J)((0,c.w)(a))}
      AND i.relkind = 'i'
      AND x.indisvalid
      AND ${bK(a,b)}
    ORDER BY pg_relation_size(i.oid) DESC
  `},"jw",0,function(a,b){return`SELECT ${aG("created_on")} AS "createdOn" FROM ${a}.${b} WHERE name = $1 AND id = $2::uuid`},"kW",0,function(a,b){return{text:`
    WITH budget AS (
      SELECT
        naptime,
        LEAST(
          GREATEST(2 * naptime, LEAST($1::float8, 600)),
          3600
        ) AS backoff
      FROM (
        SELECT EXTRACT(EPOCH FROM current_setting('autovacuum_naptime')::interval)::float8 AS naptime
      ) n
    )
    UPDATE ${a}.version v
    SET monitor_backoff_on = GREATEST(
      COALESCE(v.monitor_backoff_on, ${a}.job_now()),
      ${a}.job_now() + make_interval(secs => b.backoff)
    )
    FROM budget b
    WHERE $1::float8 > 0.1 * b.naptime
    RETURNING
      b.naptime  as "naptimeSeconds",
      EXTRACT(EPOCH FROM (v.monitor_backoff_on - ${a}.job_now()))::float8 as "backoffSeconds",
      v.monitor_backoff_on as "backoffUntil"
  `,values:[b]}},"kn",0,function(a,b){return`
    DELETE FROM ${a}.warning
    WHERE created_on < ${a}.job_now() - interval '${b} days'
  `},"kq",0,function(a,b,c,d){return{text:`
    UPDATE ${a}.queue
    SET maintain_on = NULL
    FROM (
      SELECT name
      FROM ${a}.queue
      WHERE name = ANY($1::text[])
        AND maintain_on = $2::timestamptz
      ${ay(d)}
    ) q
    WHERE queue.name = q.name
  `,values:[b,c]}},"kt",0,function(a){return`
    WITH ${Q(a)}
    SELECT max(heartbeat_on + heartbeat_seconds * 3 * interval '1 second') as "recountAt"
    FROM streak
    WHERE NOT ${R(a)}
  `},"ku",0,function(a,b,c,d,e,f=!1){let g="singletonKey"===d&&"all"!==e?`ORDER BY job.created_on ${"oldest"===e?"ASC":"DESC"} LIMIT 1`:"",h=`
        CASE WHEN (o.data -> 'startAfter') IS NOT NULL
          THEN CASE WHEN ${aS("o.data->>'startAfter'")}
                 THEN (o.data->>'startAfter')::timestamptz
                 ELSE ${a}.job_now() + CAST(o.data->>'startAfter' AS interval) END
          ELSE job.start_after END`,i=f?`, notified AS (
      SELECT pg_notify(${ab(a)}, ${aX(a,`'${c}'`,"upd.start_after")})
      FROM upd, o
      WHERE upd.start_after <= ${a}.job_now() OR (o.data -> 'startAfter') IS NOT NULL
      HAVING ${aY(a,"upd.start_after")}
    )
    SELECT id FROM upd WHERE (SELECT count(*) FROM notified) >= 0`:`
    SELECT id FROM upd`;return`
    WITH o AS (SELECT $1::text::jsonb AS data),
    target AS (
      SELECT job.id
      FROM ${a}.${b} job, o
      WHERE job.name = '${c}'
        AND job.state < '${s.active}'
        AND ${"id"===d?"job.id = (o.data->>'id')::uuid":"job.singleton_key = o.data->>'singletonKey'"}
      ${g}
    ),
    upd AS (
      UPDATE ${a}.${b} job
      SET data = CASE WHEN (o.data -> 'data') IS NOT NULL THEN o.data->'data' ELSE job.data END,
          priority = COALESCE((o.data->>'priority')::int, job.priority),
          start_after = ${h},
          keep_until = CASE
            WHEN (o.data -> 'retentionSeconds') IS NOT NULL
              THEN (${h}) + ((o.data->>'retentionSeconds')::int * interval '1s')
            WHEN (o.data -> 'startAfter') IS NOT NULL
              THEN (${h}) + ${a2("job.keep_until","job.start_after")}
            ELSE job.keep_until END,
          expire_seconds = COALESCE((o.data->>'expireInSeconds')::int, job.expire_seconds),
          deletion_seconds = COALESCE((o.data->>'deleteAfterSeconds')::int, job.deletion_seconds),
          retry_limit = COALESCE((o.data->>'retryLimit')::int, job.retry_limit),
          retry_delay = COALESCE((o.data->>'retryDelay')::int, job.retry_delay),
          retry_backoff = COALESCE((o.data->>'retryBackoff')::bool, job.retry_backoff),
          retry_delay_max = CASE WHEN (o.data -> 'retryDelayMax') IS NOT NULL THEN (o.data->>'retryDelayMax')::int ELSE job.retry_delay_max END,
          dead_letter = CASE WHEN (o.data -> 'deadLetter') IS NOT NULL THEN o.data->>'deadLetter' ELSE job.dead_letter END,
          heartbeat_seconds = CASE WHEN (o.data -> 'heartbeatSeconds') IS NOT NULL THEN (o.data->>'heartbeatSeconds')::int ELSE job.heartbeat_seconds END,
          group_id = CASE WHEN (o.data -> 'groupId') IS NOT NULL THEN o.data->>'groupId' ELSE job.group_id END,
          group_tier = CASE WHEN (o.data -> 'groupTier') IS NOT NULL THEN o.data->>'groupTier' ELSE job.group_tier END
      FROM o
      WHERE job.id IN (SELECT id FROM target)
        AND job.state < '${s.active}'
      RETURNING job.id, job.start_after
    )${i}
  `},"lD",0,bN,"lL",0,function(a){return`
    SELECT
      name,
      deferred_count as "deferredCount",
      queued_count   as "queuedCount",
      ready_count    as "readyCount",
      active_count   as "activeCount",
      failed_count   as "failedCount",
      total_count    as "totalCount",
      created_delta   as "createdDelta",
      completed_delta as "completedDelta",
      failed_delta    as "failedDelta",
      delta_seconds   as "deltaSeconds",
      delta_on        as "deltaOn",
      wait_bins       as "waitBins",
      run_bins        as "runBins",
      ready_oldest_seconds as "readyOldestSeconds",
      table_name     as "table",
      monitor_on     as "capturedOn",
      (extract(epoch from (${a}.job_now() - monitor_on)) * 1000)::float8 as "cacheAgeMs",
      (SELECT monitor_backoff_on > ${a}.job_now() FROM ${a}.version) as "monitorBackoff"
    FROM ${a}.queue
    WHERE name = $1
  `},"lT",0,"already exists","lU",0,function(a,b,d){return`
    UPDATE ${a}.bam
    SET status = 'failed', error = ${(0,c.J)(d)}, completed_on = ${a}.job_now()
    WHERE id = '${b}'
  `},"lf",0,function(a,b,c){return b.length?[...c.map(({name:b})=>bP(a,b)),...b.map(({name:b})=>bO(a,b))]:[]},"lh",0,function(a,b,c){let{schema:d,table:e,limit:f}=a,g=aL(a,b),h=`
          SELECT j.id, j.name, j.priority, j.created_on, j.group_id, j.group_tier, j.singleton_key
          FROM ${d}.${e} j
          WHERE ${g.baseConditions}
          ORDER BY j.priority desc, j.created_on
          LIMIT ${c}`,i=[g.singletonProbe,g.groupFilters].filter(Boolean).join("\n          AND ");return{text:`
      WITH
      ${g.activeGroupCountMapCte}
      candidates AS (
        SELECT j.id, j.priority, j.created_on
        FROM (${h}
        ) j
        ${i?`WHERE ${i}`:""}
      ),
      window_status AS MATERIALIZED (
        SELECT w.read_cnt, w.read_cnt - p.passed_cnt as filtered_cnt
        FROM (SELECT count(*)::int as read_cnt FROM (${h}
        ) j) w
        CROSS JOIN (SELECT count(*)::int as passed_cnt FROM (${h}
        ) j WHERE ${g.groupFilters}) p
      ),
      ${aJ(g,a)}
      ${g.claimCtes},
      claimed AS (
      ${g.claimUpdate}
      )
      SELECT s.*, c.*
      FROM (
        SELECT l.locked as "__locked"
          , CASE WHEN l.locked < ${f} THEN (SELECT read_cnt FROM window_status) END as "__read"
          , CASE WHEN l.locked < ${f} THEN (SELECT filtered_cnt FROM window_status) END as "__filtered"
          , CASE WHEN l.locked < ${f} THEN COALESCE((
              SELECT i.indisvalid FROM pg_catalog.pg_index i WHERE i.indexrelid = to_regclass('${d}.${e}_i18')
            ), false) END as "__index_ready"
        FROM (SELECT count(*)::int as locked FROM next) l
      ) s
      LEFT JOIN claimed c ON true
    `,values:g.values}},"lr",0,function(a,b){return`SELECT pg_notify(${ab(a)}, '${b}')`},"lu",0,function(a,b,c,d){var e,f,g,h,i;return e=a,f=b,g="maintain_on",h=c,i=d,{text:`
    WITH due AS (
      SELECT name
      FROM ${e}.queue
      WHERE name = ANY($1::text[])
        AND EXTRACT( EPOCH FROM (${e}.job_now() - COALESCE(${g}, ${e}.job_now() - interval '1 week') ) ) >= ${h}
      ${ay(i)}
    )
    UPDATE ${e}.queue
    SET ${g} = ${e}.job_now()
    FROM due
    WHERE queue.name = due.name
    RETURNING queue.name, ${aG(`queue.${g}`)} AS "claimedOn"
  `,values:[f]}},"mL",0,function(a,b){return`
    WITH results as (
      UPDATE ${a}.job
      SET state = '${s.retry}',
        retry_limit = retry_limit + 1,
        completed_on = NULL,
        start_after = GREATEST(start_after, ${a}.job_now()),
        keep_until = GREATEST(start_after, ${a}.job_now()) + ${a2("keep_until","start_after")}
      WHERE name = $1
        AND id = ANY($2::uuid[])
        AND state = '${s.failed}'
      RETURNING 1
    )
    SELECT COUNT(*) from results
  `},"mf",0,7,"n7",0,function(a,b,c,d,e=1e3){return bv(a,a0(a,b,a_(a,c),'\'{ "value": { "message": "job heartbeat timeout" } }\'::jsonb',e),b+"failJobsByHeartbeat",d)},"nI",0,bF,"na",0,function(a,b){return P(a,"true",b)},"nq",0,w,"o4",0,function(a){return`
    UPDATE ${a}.job
    SET blocking = false
    WHERE name = $1
      AND id = ANY($2::uuid[])
  `},"oT",0,function(a,b,c=!1){return`
    SELECT DISTINCT singleton_key as "singletonKey"
    FROM ${a}.${b}
    WHERE name = $1
      AND state = '${s.failed}'
      AND policy = '${t.key_strict_fifo}'
      ${c?"AND singleton_key > $2":""}
    ORDER BY "singletonKey"
    LIMIT ${c?"$3":"$2"}
    `},"oU",0,bO,"p$",0,function(a,b,c=[]){let d=new Set(bC),e=new Map,f=[];for(let c of bD(b).columns){if("job"===c.table){f.push(c.column);continue}if(!d.has(c.table))continue;let b=e.get(c.table);b||e.set(c.table,b={table:c.table,columns:[],defaults:{},types:{}}),b.columns.push(c.column),b.types[c.column]={type:bE(c.type,a),notNull:c.notNull},null!=c.default&&(b.defaults[c.column]=bE(c.default,a))}let g=[...e.values()];if(g.push({table:"job",columns:f}),b)for(let a of(g.push({table:z,columns:f}),c))g.push({table:a.table,columns:f});return g},"p1",0,function(a,b){return`
    UPDATE ${a}.${b} j
    SET ${ba(a)}
    FROM ${a}.queue q
    WHERE j.name = $3
      AND j.id = ANY($1::uuid[])
      AND q.name = COALESCE($2, j.source_name)
      AND ${a9(a,b,"m.name = $3 AND m.id = ANY($1::uuid[])")}
  `},"pZ",0,function(a,b,c){let d=`
    INSERT INTO ${a}.queue_stats
      (name, deferred_count, queued_count, ready_count, active_count, failed_count, total_count,
       created_delta, completed_delta, failed_delta, delta_seconds, delta_on,
       wait_bins, run_bins, ready_oldest_seconds, captured_on)
    SELECT name, deferred_count, queued_count, ready_count, active_count, failed_count, total_count,
           created_delta, completed_delta, failed_delta, delta_seconds, delta_on,
           wait_bins, run_bins, ready_oldest_seconds, ${a}.job_now()
    FROM ${a}.queue
    WHERE name = ANY(${bs(b)})
  `;return bv(a,d,"queue-stats-insert",c)},"q3",0,function(a){return`
    SELECT p.prosrc AS source
    FROM pg_proc p
    JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = ${(0,c.J)((0,c.w)(a))}
      AND p.proname = 'job_now'
  `},"qz",0,function(a){return/^\s*(?:CREATE\s+(?:UNIQUE\s+)?INDEX|DROP\s+INDEX)\s+CONCURRENTLY\b/i.test(a)},"r5",0,function(a,b){let c=`
    FROM ${a}.${b} j
    LEFT JOIN ${a}.queue q ON q.name = COALESCE($2, j.source_name)
    WHERE ${a6(a,b)}`;return`
    (SELECT q.name AS destination ${c} AND q.name IS NOT NULL LIMIT $7)
    UNION ALL
    (SELECT NULL AS destination ${c} AND q.name IS NULL LIMIT $7)
  `},"rG",0,10,"rH",0,function(a){return`SELECT table_name as "table", policy FROM ${a}.queue WHERE partition = true`},"rX",0,function(a,b){return a.map((a,c)=>`${function(a){if(aN.test(a))return a;let b=a.replace(/[{}-]/g,"").toLowerCase();return/^[0-9a-f]{32}$/.test(b)?`${b.slice(0,8)}-${b.slice(8,12)}-${b.slice(12,16)}-${b.slice(16,20)}-${b.slice(20)}`:a}(a)}:${b[c]}`)},"rZ",0,function(a,b){return`
    UPDATE ${a}.job_dependency d
    SET parent_name = COALESCE($2, m.source_name), parent_id = p.new_id
    FROM unnest($1::uuid[], $3::uuid[]) AS p (id, new_id)
      JOIN ${a}.${b} m ON m.name = $4 AND m.id = p.id
    WHERE d.parent_name = m.source_name
      AND d.parent_id = m.source_id
  `},"rf",0,E,"rs",0,function(a,b){return`
    UPDATE ${a}.queue SET
      deferred_count = 0,
      blocked_count = 0,
      queued_count = 0,
      ready_count = 0,
      active_count = 0,
      failed_count = 0,
      total_count = 0,
      retained_count = 0,
      retained_on = ${bg(a)},
      singletons_active = NULL,
      monitor_on = ${a}.job_now()
    FROM (
      SELECT name
      FROM ${a}.queue${b?"\n      WHERE name = $1":""}
      ${ay()}
    ) q
    WHERE queue.name = q.name
  `},"s",0,aF,"sa",0,function(a,b,c,d,e=1e3){return bv(a,a0(a,b,a$(a,c),'\'{ "value": { "message": "job timed out" } }\'::jsonb',e),b+"failJobsByTimeout",d)},"sq",0,function(){return`SET ${D} = 'on'`},"tL",0,F,"tO",0,function(a,b,c){let{schema:d,table:e,name:f,limit:g}=a,h=aL(a,b),{values:i,params:j}=h,k=null!=c.cursor?aK(i,c.cursor,"text"):"",l="COALESCE(((SELECT counts FROM active_group_count_map) ->> v.group_id)::int, 0)",m=[j.ignoreGroupsParam?`v.group_id <> ALL(${j.ignoreGroupsParam})`:"",h.hasSingleGroupConcurrency?`NOT EXISTS (
              SELECT 1
              FROM ${d}.${e} active_group_probe
              WHERE active_group_probe.name = '${f}'
                AND active_group_probe.state = '${s.active}'
                AND active_group_probe.group_id IS NOT NULL
                AND active_group_probe.group_id = v.group_id
            )`:"",h.hasActiveGroupCounts?`${l} < ${aK(i,h.maxGroupLimit,"int")}`:""].filter(Boolean).join("\n            AND "),n=[`${g}`];if(h.hasSingleGroupConcurrency)n.push("1");else if(h.hasActiveGroupCounts){let a=j.tiersParam?`COALESCE((${j.tiersParam} ->> f.group_tier)::int, ${j.defaultGroupLimitParam})`:j.defaultGroupLimitParam;n.push(`GREATEST(${a} - ${l}, 0)`)}if(null!=c.localMaxLimit){let a=aK(i,c.localMaxLimit,"int"),b=aK(i,JSON.stringify(c.localActive??{}),"text::jsonb");n.push(`GREATEST(${a} - COALESCE((${b} ->> v.group_id)::int, 0), 0)`)}let o=`(
            SELECT LEAST(${n.join(", ")})
            FROM ${d}.${e} f
            WHERE ${h.baseConditionsFor("f")}
              AND f.group_id = v.group_id
              ${h.singletonProbe?`AND ${h.singletonProbeFor("f")}`:""}
            ORDER BY f.priority desc, f.created_on
            LIMIT 1
          )`,p=a=>`
          SELECT v.group_id, ${m?`CASE WHEN ${m}
            THEN ${o} END`:o} as cap
          FROM (
            SELECT g.group_id
            FROM ${d}.${e} g
            WHERE g.name = '${f}'
              AND g.state < '${s.active}'
              AND NOT g.blocked
              AND g.group_id IS NOT NULL
              ${a?`AND g.group_id > ${a}`:""}
            ORDER BY g.group_id
            LIMIT 1
          ) v
          OFFSET 0`,q="(COALESCE(s.cap, 0) > 0)::int",r=`h.ord < ${c.maxVisits} AND h.passed < ${c.maxGroups}`,t=k?`
      hop_before AS (
        SELECT s.group_id, a.ord, s.cap, a.passed + ${q} as passed
        FROM (SELECT count(*)::int + 1 as ord, COALESCE(max(passed), 0) as passed FROM hop_after) a
        CROSS JOIN LATERAL (${p("")}
        ) s
        WHERE a.ord <= ${c.maxVisits} AND a.passed < ${c.maxGroups}
        UNION ALL
        SELECT s.group_id, h.ord + 1, s.cap, h.passed + ${q}
        FROM hop_before h
        CROSS JOIN LATERAL (${p("h.group_id")}
        ) s
        WHERE ${r} AND h.group_id < ${k}
      ),`:"",u=k?`
        UNION ALL
        SELECT group_id, ord, cap FROM hop_before
        WHERE group_id <= ${k}`:"";return{text:`
      WITH RECURSIVE
      ${h.activeGroupCountMapCte}
      hop_after AS (
        SELECT s.group_id, 1 as ord, s.cap, ${q} as passed
        FROM (${p(k)}
        ) s
        UNION ALL
        SELECT s.group_id, h.ord + 1, s.cap, h.passed + ${q}
        FROM hop_after h
        CROSS JOIN LATERAL (${p("h.group_id")}
        ) s
        WHERE ${r}
      ),${t}
      hop_groups AS MATERIALIZED (
        SELECT group_id, ord, cap FROM hop_after${u}
      ),
      candidates AS (
        SELECT c.id, c.priority, c.created_on
        FROM hop_groups h
        CROSS JOIN LATERAL (
          SELECT j.id, j.priority, j.created_on
          FROM ${d}.${e} j
          WHERE ${h.baseConditionsFor("j")}
            AND j.group_id = h.group_id
            ${h.singletonProbe?`AND ${h.singletonProbe}`:""}
          ORDER BY j.priority desc, j.created_on
          LIMIT COALESCE(h.cap, 0)
        ) c
        WHERE h.cap > 0
        ORDER BY c.priority desc, c.created_on
        LIMIT ${4*g}
      ),
      ${aJ(h,a)}
      ${h.claimCtes},
      claimed AS (
      ${h.claimUpdate}
      )
      SELECT s.*, c.*
      FROM (SELECT (SELECT group_id FROM hop_groups ORDER BY ord DESC LIMIT 1) as "__cursor") s
      LEFT JOIN claimed c ON true
    `,values:i}},"tk",0,function(a){return`UPDATE ${a}.instance SET stopped_on = ${a}.job_now() WHERE id = $1`},"tp",0,function(a,b,c=[]){let d=(b,c,d)=>{let e=bE(d,a);return{name:b,table:c,keys:j(e),include:h(e),predicate:k(e),definition:m(e)}},e=b?z:"job",f=[],g=[];for(let a of bD(b).indexes){f.push(d(a.name,a.table,a.def));let b=a.table===e?a.name.match(/_i(\d+)$/):null;b&&g.push({n:Number(b[1]),def:a.def})}if(b)for(let a of c)for(let{n:b,def:c}of g)(bB.includes(b)||bA[b]===a.policy)&&f.push(d(`${a.table}_i${b}`,a.table,c.split(z).join(a.table)));return f},"uD",0,u,"uO",0,function(a){return`
    UPDATE ${a}.queue
    SET retained_count = CASE WHEN retained_count IS NULL THEN NULL ELSE GREATEST(retained_count - $2, 0) END,
      total_count = GREATEST(total_count - $3, 0)
    WHERE name = $1
  `},"v0",0,function(a){return`
    WITH decremented AS (
      SELECT d.child_name, d.child_id, COUNT(*)::int AS n
      FROM ${a}.job_dependency d
      WHERE d.parent_name = $1
        AND d.parent_id = ANY($2::uuid[])
      GROUP BY d.child_name, d.child_id
    ),
    ${aQ(a)}
    ${aR(a)}
  `},"v5",0,function(a,b){return"postgres"===a&&!b},"vV",0,function(a){return`
    ${G(a,{replace:!0})}
    DROP TABLE IF EXISTS ${E(a)};
  `},"vX",0,function(a,b,c){return`
    SELECT CAST(CEIL(EXTRACT(EPOCH FROM (MIN(start_after) - ${a}.job_now())) * 1000) AS bigint) AS "delayMs"
    FROM (
      (
        SELECT start_after
        FROM ${a}.${b}
        WHERE name = '${c}'
          AND state = '${s.created}'
          AND NOT blocked
          AND start_after > ${a}.job_now()
        ORDER BY start_after ASC
        LIMIT 1
      )
      UNION ALL
      (
        SELECT start_after
        FROM ${a}.${b}
        WHERE name = '${c}'
          AND state = '${s.retry}'
          AND NOT blocked
          AND start_after > ${a}.job_now()
        ORDER BY start_after ASC
        LIMIT 1
      )
    ) next_due
  `},"vp",0,1e3,"wE",0,function(a){return`
    SELECT
      name,
      deferred_count as "deferredCount",
      queued_count   as "queuedCount",
      ready_count    as "readyCount",
      active_count   as "activeCount",
      failed_count   as "failedCount",
      total_count    as "totalCount",
      created_delta   as "createdDelta",
      completed_delta as "completedDelta",
      failed_delta    as "failedDelta",
      delta_seconds   as "deltaSeconds",
      delta_on        as "deltaOn",
      wait_bins       as "waitBins",
      run_bins        as "runBins",
      ready_oldest_seconds as "readyOldestSeconds",
      captured_on    as "capturedOn"
    FROM ${a}.queue_stats
    WHERE name = $1
      AND ($2::timestamptz IS NULL OR captured_on >= $2)
      AND ($3::timestamptz IS NULL OR captured_on <= $3)
    ORDER BY captured_on DESC
    LIMIT $4
  `},"wH",0,.01,"wI",0,function(a,b,c,d){return`
    WITH results AS (
      ${aP(a,b,c,d)}
      RETURNING id
    )
    ${a1()}
  `},"wY",0,function(a,b){return{text:`DELETE FROM ${a}.${b} WHERE (name, id) IN (SELECT n, i FROM unnest($1::text[], $2::uuid[]) AS p(n, i))`,values:[]}},"we",0,function(a,b,c){return`
    WITH results as (
      DELETE FROM ${a}.${b}
      WHERE name = $1
        AND id = ANY($2::uuid[])
        ${c?aM(3):""}
      RETURNING id, state, completed_on
    )
    SELECT COUNT(*), COALESCE(array_agg(id), '{}'::uuid[]) AS ids,
      (COUNT(*) FILTER (WHERE state IN ('${s.completed}', '${s.cancelled}')
        AND completed_on <= ${az(a)}))::int AS retained
    FROM results
  `},"ws",0,function(a){return`SELECT 1 FROM ${a}.bam WHERE id = $1::uuid`},"wz",0,function(a,b,c){return`
    WITH results as (
      UPDATE ${a}.${b}
      SET completed_on = ${a}.job_now(),
        state = '${s.cancelled}'
      WHERE name = $1
        AND id = ANY($2::uuid[])
        AND state < '${s.completed}'
        ${c?aM(3):""}
      RETURNING id
    )
    ${a1()}
  `},"x5",0,function(a,b,c,d){return{text:`
      SELECT name, id
      FROM ${a}.${b}
      WHERE blocking
        AND state = '${s.completed}'
        AND name = ANY($1::text[])
      ORDER BY name, id
      FOR UPDATE${d?"":" SKIP LOCKED"}
      LIMIT 1000
    `,values:[c]}},"x6",0,function(a,b,c,d={}){let e=`(
          (deletion_seconds > 0 AND completed_on + deletion_seconds * interval '1s' < ${a}.job_now()
            AND NOT (blocking AND state = '${s.completed}'))
          OR
          (state < '${s.active}' AND keep_until < ${a}.job_now())
        )`;return bv(a,bd(a,b,c,e,d),b+"deletion",d.noAdvisoryLocks)},"xL",0,function(a,b,d={}){let{after:e,batchSize:f=1e4}=d,[g,h=""]=(e??"").split("|"),i=e?`AND (captured_on, id) > (${(0,c.J)(g)}::timestamptz, ${(0,c.J)(h)}::uuid)`:"";return`
    WITH batch AS (
      SELECT captured_on, id
      FROM ${a}.queue_stats
      WHERE captured_on < ${a}.job_now() - interval '${b} days' ${i}
      ORDER BY captured_on, id
      LIMIT ${f}
    ),
    removed AS (
      DELETE FROM ${a}.queue_stats
      WHERE id IN (SELECT id FROM batch)
      RETURNING 1
    )
    SELECT
      CASE WHEN (SELECT count(*) FROM batch) = ${f}
        THEN (SELECT ${aG("captured_on")} || '|' || id::text FROM batch ORDER BY captured_on DESC, id DESC LIMIT 1)
      END AS "walkCursor",
      (SELECT count(*) FROM removed)::int AS deleted
  `},"xb",0,function(a,b){return`
    UPDATE ${a}.${b}
    SET state = '${s.created}',
        started_on = NULL,
        heartbeat_on = NULL,
        upsert_by_key = NULL
    WHERE name = $1
      AND id = ANY($2::uuid[])
  `},"xi",0,function(a){return`
    UPDATE ${a}.schedule s
    SET last_job_id = x."jobId"
    FROM json_to_recordset($1::text::json) AS x (name text, key text, "jobId" uuid)
    WHERE s.name = x.name
      AND COALESCE(s.key, '') = x.key
  `},"yz",0,s,"zt",0,function(a,b,c,d){return`
    ${aP(a,b,c,d)}
    RETURNING id
  `}],73123)},90987,a=>{var b=a.i(57328),c=a.i(87769),d=a.i(60526),e=a.i(44781),f=a.i(12714),g=a.i(74096),h=a.i(44385);let i=a=>a.replace(/\\([0-7]{3})/g,(a,b)=>String.fromCharCode(parseInt(b,8)));function j(a,b,c){let d=c;"/"!==b.root&&(d=c===b.root||c.startsWith(b.root+"/")?c.slice(b.root.length):"");let e=a+b.mountPoint,f=d.split("/").filter(Boolean),g=[];for(let a=f.length;a>=0;a--)g.push([e,...f.slice(0,a)].join("/"));return{dirs:g}}async function k(a){try{return(await (0,f.readFile)(a,"utf8")).trim()}catch{return null}}function l(a,b){if(!a)return null;let c=RegExp(`^${b} (\\d+)$`,"m").exec(a);return c?Number(c[1]):null}let m=(a,b)=>Math.round(a*10**b)/10**b,n=class{#a;#b=null;#c=null;#d=null;#e=null;#f=null;#g=null;#h=null;constructor(a=""){this.#a=a}start(){this.stop(),this.#b=(async function(a=""){let b,c;try{b=await (0,f.readFile)(a+"/proc/self/cgroup","utf8")}catch{return null}let d=b.split("\n").filter(Boolean).map(a=>{let[b,c,...d]=a.split(":");return{id:b,controllers:c?c.split(","):[],path:d.join(":")}});try{c=function(a){let b=[];for(let c of a.split("\n")){let a=c.indexOf(" - ");if(a<0)continue;let d=c.slice(0,a).split(" "),e=c.slice(a+3).split(" ");d.length<5||e.length<3||b.push({root:i(d[3]),mountPoint:i(d[4]),fsType:e[0],superOptions:e[2].split(",")})}return b}(await (0,f.readFile)(a+"/proc/self/mountinfo","utf8"))}catch{c=d.map(a=>a.controllers.length?{root:"/",mountPoint:"/sys/fs/cgroup/"+a.controllers.join(","),fsType:"cgroup",superOptions:a.controllers}:{root:"/",mountPoint:"/sys/fs/cgroup",fsType:"cgroup2",superOptions:[]})}let e=b=>{let e=d.find(a=>a.controllers.includes(b)),f=c.find(a=>"cgroup"===a.fsType&&a.superOptions.includes(b));return e&&f?j(a,f,e.path):null},g=e("cpu"),h=e("memory");if(g||h)return{version:1,cpu:g,memory:h};let k=d.find(a=>"0"===a.id&&0===a.controllers.length),l=c.find(a=>"cgroup2"===a.fsType);if(k&&l){let b=j(a,l,k.path);return{version:2,cpu:b,memory:b}}return null})(this.#a).catch(()=>null);try{let a=(0,g.createHistogram)(),b=process.hrtime.bigint(),c=setInterval(()=>{let c=process.hrtime.bigint(),d=Number(c-b)-2e7;b=c,a.record(Math.min(Number.MAX_SAFE_INTEGER,Math.max(1,Math.round(d))))},20);c.unref(),this.#c=a,this.#d=c}catch{this.#c=null,this.#d=null}this.#f=null,this.#g=null,this.#e=null,this.#h=null}stop(){this.#d&&(clearInterval(this.#d),this.#d=null),this.#c=null}async check(){let a=null===this.#g,b=process.hrtime.bigint(),c=process.cpuUsage(),e=a?0:Number(b-this.#g)/1e3,f=!a&&this.#f&&e>0?(c.user-this.#f.user+(c.system-this.#f.system))/e:null;this.#f=c,this.#g=b;let i=null,j=null;this.#c&&(!a&&this.#c.count>0&&(i=this.#c.percentile(99)/1e6,j=this.#c.max/1e6),this.#c.reset());let n=null;try{let b=g.performance.eventLoopUtilization();if(0===b.idle&&0===b.active)throw Error("unsupported");!a&&this.#e&&(n=g.performance.eventLoopUtilization(b,this.#e).utilization),this.#e=b}catch{}let o=null,p=null;try{let a=h.default.getHeapStatistics();o=a.used_heap_size,p=a.heap_size_limit}catch{}let q=null;try{q=process.memoryUsage.rss()}catch{}let r=await this.#b,s=r?await async function(a){if(!a.cpu)return null;let b=null;for(let c of a.cpu.dirs){let d=null;if(2===a.version){let[a,b]=(await k(c+"/cpu.max"))?.split(" ")??[];a&&"max"!==a&&Number(b)>0&&(d=Number(a)/Number(b))}else{let a=Number(await k(c+"/cpu.cfs_quota_us")),b=Number(await k(c+"/cpu.cfs_period_us"));a>0&&b>0&&(d=a/b)}null!==d&&d>0&&(!b||d<b.value)&&(b={value:d,dir:c})}return b}(r):null,t=r?await async function(a){if(!a.memory)return null;let b=null;for(let c of a.memory.dirs){let d=await k(c+(2===a.version?"/memory.max":"/memory.limit_in_bytes"));if(!d||"max"===d)continue;let e=Number(d);e>0&&!(e>=0x1000000000000000)&&(!b||e<b.value)&&(b={value:e,dir:c})}return b}(r):null,u=await async function(a){let b=await k(a+"/proc/self/status"),c=b&&/^Cpus_allowed_list:\s*(\S+)$/m.exec(b)?.[1];return(c?function(a){let b=0;for(let c of a.split(",")){let a=/^(\d+)(?:-(\d+))?$/.exec(c.trim());if(!a)return null;b+=void 0===a[2]?1:Number(a[2])-Number(a[1])+1}return b>0?b:null}(c):null)??d.default.availableParallelism()}(this.#a);return{cgroup:r?.version??null,cpu:null===f?null:m(f,3),cpuLimit:m(s?Math.min(s.value,u):u,3),cpuThrottled:r&&s?await this.#i(r,s.dir):null,rss:q,heapUsed:o,heapLimit:p,memoryUsed:r&&t?await async function(a,b){let c=Number(await k(b+(2===a.version?"/memory.current":"/memory.usage_in_bytes"))??0/0);return c>=0?Math.max(0,c-(l(await k(b+"/memory.stat"),2===a.version?"inactive_file":"total_inactive_file")??0)):null}(r,t.dir):null,memoryLimit:t?t.value:d.default.totalmem(),loopDelay:null===i?null:m(i,1),loopDelayMax:null===j?null:m(j,1),loopUtilization:null===n?null:m(n,3)}}async #i(a,b){let c=await k(b+"/cpu.stat"),d=l(c,"nr_periods"),e=l(c,"nr_throttled");if(null===d||null===e)return null;let f=this.#h;if(this.#h={dir:b,periods:d,throttled:e},!f||f.dir!==b)return null;let g=d-f.periods;return g>0?m((e-f.throttled)/g,3):0}};var o=a.i(73123);let p={error:"error"},q=["backend","max","useListenNotify","instanceHeartbeatSeconds","supervise","schedule","migrate","createSchema","superviseIntervalSeconds","maintenanceIntervalSeconds","monitorIntervalSeconds","queueCacheIntervalSeconds","bamIntervalSeconds","flowIntervalSeconds","reindex","reindexIntervalSeconds","monitorVacuum","clockMonitorIntervalSeconds","cronMonitorIntervalSeconds","cronWorkerIntervalSeconds","persistWarnings","warningRetentionDays","persistQueueStats","queueStatRetentionDays","warningSlowQuerySeconds","warningQueueSize"],r=["includeMetadata","ignoreStartAfter","minPriority","maxPriority","localGroupConcurrency","groupConcurrency","heartbeatRefreshSeconds","perJobResults","transactional","transactionTimeoutSeconds","notifyPollingIntervalSeconds","burstWhenReadyExceeds","burstWhenBatchFull"];class s extends c.default{id;#j;#k;#l;#m;#n=null;#o=null;#p=new n;#q;#r=!1;#s=1;events=p;constructor(a,b,c,d){super(),this.id=a,this.#j=b,this.#k=c,this.#l=d}async start(a=1){if(this.#l.registerInstance&&!this.#m){this.#s=a,this.#r=!0,this.#p.start();try{await this.#t()}catch(a){this.emit(p.error,a)}this.#m=this.#l.clock.setInterval(()=>{this.#u()},1e3*this.#l.instanceHeartbeatSeconds)}}async stop(){if(this.#m){this.#r=!1,this.#l.clock.clearInterval(this.#m),this.#m=void 0,void 0!==this.#q&&(this.#l.clock.clearTimeout(this.#q),this.#q=void 0),await this.#n,this.#p.stop();try{await this.#j.executeSql(o.tk(this.#l.schema),[this.id])}catch{}}}async getInstances(a,c){let d=o.IN(this.#l.schema,void 0!==c),{rows:e}=await this.#j.executeSql(d,void 0!==c?[c,a]:[a]);if(void 0!==c&&0===e.length){let{rows:a}=await this.#j.executeSql(o.Ez(this.#l.schema),[c]);(0,b.default)(a.length>0,"getInstances: after names a row that no longer exists")}let f=a=>null==a?null:Number(a);return e.map(a=>({...a,pid:Number(a.pid),heartbeatSeconds:Number(a.heartbeatSeconds),poolMax:f(a.poolMax),poolTotal:f(a.poolTotal),poolIdle:f(a.poolIdle),poolWaiting:f(a.poolWaiting),workers:"string"==typeof a.workers?JSON.parse(a.workers):a.workers,metrics:"string"==typeof a.metrics?JSON.parse(a.metrics):a.metrics,config:"string"==typeof a.config?JSON.parse(a.config):a.config,crashRestarts:Number(a.crashRestarts)}))}async #v(){let a=this.#l.clock,b=new Date(a.now()-1e3*process.uptime()),c=[this.id,this.#l.instanceName??null,d.default.hostname(),process.pid,b];await this.#j.executeSql(o.UA(this.#l.schema),c);let{rows:e}=await this.#j.executeSql(o.kt(this.#l.schema),c),f=e[0]?.recountAt?new Date(e[0].recountAt).getTime():null;null!==f&&this.#r&&(this.#q=a.setTimeout(()=>{this.#q=void 0,this.#v().catch(a=>this.emit(p.error,a))},Math.max(1e3,f-a.now()+1e3)))}async #t(){let{rows:a}=await this.#j.executeSql(o.XO(this.#l.schema),await this.#w());this.#o=a[0]?.startedOn??null,await this.#v(),await this.#j.executeSql(o.Ry(this.#l.schema,o._I),[this.id,this.#l.instanceName??null,d.default.hostname()])}#u(){this.#n||(this.#n=(async()=>{try{null===this.#o?await this.#t():await this.#j.executeSql(o.ZN(this.#l.schema),[...await this.#w(),this.#o])}catch(a){this.emit(p.error,a)}finally{this.#n=null}})())}async #w(){let a=this.#l,b="function"==typeof this.#j.poolCounts?this.#j.poolCounts():null;return[this.id,a.instanceName??null,d.default.hostname(),process.pid,e.f.version,process.version,a.instanceHeartbeatSeconds,!!a.supervise,!!a.schedule,!!a.migrate,!!a.persistQueueStats,!!a.persistWarnings,b?.max??null,b?.total??null,b?.idle??null,b?.waiting??null,JSON.stringify(this.#x()),JSON.stringify(await this.#p.check()),JSON.stringify(this.#y())]}#y(){let a={adapter:this.#l.db?"custom":"pg"};for(let b of q){let c=this.#l[b];void 0!==c&&(a[b]=c)}return this.#s>1&&(a.startAttempt=this.#s),a}#x(){let a=new Map,b=(a,b)=>{if(null===b)return a;let c=new Date(b).toISOString();return null===a||c>a?c:a};for(let c of this.#k.getWipData()){let d=a.get(c.workId);if(!d){for(let a of(d={id:c.workId,queue:c.name,localConcurrency:0,batchSize:c.options.batchSize??1,pollingIntervalSeconds:c.options.pollingIntervalSeconds??null,active:0,lastFetchedOn:null,lastJobEndedOn:null,lastErrorOn:null,options:{}},r)){let b=c.options[a];void 0!==b&&(d.options[a]=b)}a.set(c.workId,d)}d.localConcurrency++,d.active+=c.count,d.lastFetchedOn=b(d.lastFetchedOn,c.lastFetchedOn),d.lastJobEndedOn=b(d.lastJobEndedOn,c.lastJobEndedOn),d.lastErrorOn=b(d.lastErrorOn,c.lastErrorOn)}return[...a.values()]}}a.s(["f",0,s],90987)},34460,a=>{a.s(["f",0,class{#a=new Map;#b=[];clear(){this.#a.clear(),this.#b=[]}waitForJobWithId(a,b){return this.waitForJob(()=>!0,b,a)}waitForJob(a,b,c){let d=b=>(!c||b.id===c)&&a(b.data);for(let a of this.#a.values())if(a.state===b&&d(a))return Promise.resolve(this.#c(a));return this.#d(d,b)}#d(a,b){let c,d=new Promise(a=>{c=a});return this.#b.push({selector:a,awaitedState:b,resolve:c}),d}#e(a,b){return`${a}:${b}`}#c(a){return{id:a.id,name:a.name,data:structuredClone(a.data),state:a.state,output:a.output?structuredClone(a.output):void 0}}addJob(a,b,c,d,e){let f={id:a,name:b,data:structuredClone(c),state:d,output:e?structuredClone(e):void 0},g=this.#e(a,d);this.#a.set(g,f);let h=[],i=[];for(let a of this.#b)a.awaitedState===d&&a.selector(f)?h.push(a):i.push(a);for(let a of(this.#b=i,h))a.resolve(this.#c(f))}}])},67383,a=>{var b=a.i(31672),c=a.i(41949),d=a.i(6230),e=a.i(26982),f=a.i(14321),g=a.i(24155),h=a.i(30483),i=a.i(96824),j=a.i(44781);let k="messaging.system",l="messaging.destination.name",m="messaging.message.id",n="messaging.batch.message_count",o="error.type",p="pgboss.schema",q="pgboss.job.retry_count",r="pgboss.job.state",s="pg-boss",t="pg-boss",u=[.005,.01,.025,.05,.075,.1,.25,.5,.75,1,2.5,5,7.5,10];function v(a){return a instanceof Error?a.constructor.name:"_OTHER"}function w(a,b){return b?`${a} ${b}`:a}function x(a,b){let{[m]:c,[n]:d,[q]:e,...f}=a;return void 0===b?f:{...f,[o]:v(b)}}function y(a,b){a.setAttribute(o,v(b)),b instanceof Error?(a.recordException(b),a.setStatus({code:h.f.ERROR,message:b.message})):a.setStatus({code:h.f.ERROR,message:String(b)})}function z(a){return(performance.now()-a)/1e3}let A=class{enabled;#a;#b;#c;#d;#e;#f;#g;#h=null;#i=null;#j=!1;constructor(a={},b,c){this.enabled=!1!==a.enabled,this.#a=this.enabled&&!0===a.propagateContext,this.#b=a.propagator??e.f,this.#c=b,this.#d={[p]:b},this.#e=(a.tracerProvider??i.f.getTracerProvider()).getTracer(t,j.f.version),this.#f=a.meterProvider,this.#g=c}setDatabase(a){this.#d={"db.namespace":`${a}|${this.#c}`,[p]:this.#c}}#k(a,b,c){let d={[k]:s,"messaging.operation.name":a,"messaging.operation.type":b,...this.#d};return c&&(d[l]=c),d}#l(){if(!this.enabled)return null;let a=this.#f??d.f.getMeterProvider();if(a===this.#h&&this.#i)return this.#i;this.#i?.queueJobs.removeCallback(this.#m);let b=a.getMeter(t,j.f.version);return this.#h=a,this.#i={operationDuration:b.createHistogram("messaging.client.operation.duration",{description:"Duration of messaging operation initiated by a producer or consumer client.",unit:"s",advice:{explicitBucketBoundaries:u}}),sentMessages:b.createCounter("messaging.client.sent.messages",{description:"Number of messages producer attempted to send to the broker.",unit:"{message}"}),consumedMessages:b.createCounter("messaging.client.consumed.messages",{description:"Number of messages that were delivered to the application.",unit:"{message}"}),processDuration:b.createHistogram("messaging.process.duration",{description:"Duration of processing operation.",unit:"s",advice:{explicitBucketBoundaries:u}}),queueJobs:b.createObservableGauge("pgboss.queue.jobs",{description:"Jobs in a queue by state, as of the last queue cache refresh.",unit:"{job}"})},this.#j&&this.#i.queueJobs.addCallback(this.#m),this.#i}#m=a=>{let b=this.#g();if(b)for(let c of Object.values(b)){let b={[k]:s,[l]:c.name,...this.#d};a.observe(c.deferredCount??0,{...b,[r]:"deferred"}),a.observe(c.readyCount??0,{...b,[r]:"ready"}),a.observe(c.blockedCount??0,{...b,[r]:"blocked"}),a.observe(c.activeCount??0,{...b,[r]:"active"}),a.observe(c.failedCount??0,{...b,[r]:"failed"})}};observeQueues(){this.enabled&&!this.#j&&(this.#j=!0,this.#l()?.queueJobs.addCallback(this.#m))}unobserveQueues(){this.#j&&(this.#j=!1,this.#i?.queueJobs.removeCallback(this.#m))}refreshInstruments(){this.#j&&this.#l()}async send(a,d,e,f,h=()=>null){if(!this.enabled)return f(null);let j=this.#k(a,"send",d);"number"==typeof e&&e>1&&(j[n]=e);let k=this.#e.startSpan(w(a,d),{kind:g.f.PRODUCER,attributes:j}),l=i.f.setSpan(b.f.active(),k),o=performance.now(),p=null;if(this.#a){let a={};this.#b.inject(l,a,c.G),p=Object.keys(a).length>0?a:null}try{let a=await b.f.with(l,()=>f(p)),c=h(a),d="number"==typeof e?e:e(a);return 1===d&&c?.length===1&&k.setAttribute(m,c[0]),this.#n(o,d,x(j)),a}catch(a){throw y(k,a),this.#n(o,"number"==typeof e?e:0,x(j,a)),a}finally{k.end()}}#n(a,b,c){let d=this.#l();d?.operationDuration.record(z(a),c),b>0&&d?.sentMessages.add(b,c)}async receive(a,c,d){if(!this.enabled)return c();let e=this.#k("receive","receive",a),f=this.#e.startSpan(w("receive",a),{kind:g.f.CLIENT,attributes:e}),h=performance.now();try{let a=await b.f.with(i.f.setSpan(b.f.active(),f),c);1===a.length?f.setAttribute(m,a[0].id):f.setAttribute(n,a.length),f.addLinks(this.#o(a,d));let g=this.#l();return g?.operationDuration.record(z(h),x(e)),a.length>0&&g?.consumedMessages.add(a.length,x(e)),a}catch(a){throw y(f,a),this.#l()?.operationDuration.record(z(h),x(e,a)),a}finally{f.end()}}consumed(a,b){0!==b&&this.#l()?.consumedMessages.add(b,x(this.#k("process","process",a)))}async process(a,c,d,e){let h;if(!this.enabled)return void await e();let j=this.#k("process","process",a),k=f.C,l=[];if(1===c.length){j[m]=c[0].id,void 0!==c[0].retryCount&&(j[q]=c[0].retryCount);let a=d(c[0]);a&&(k=this.#p(a))}else j[n]=c.length,l=this.#o(c,d);let o=this.#e.startSpan(w("process",a),{kind:g.f.CONSUMER,attributes:j,links:l},k),p=performance.now();try{h=await b.f.with(i.f.setSpan(k,o),e)}catch(a){throw h=a??Error("undefined error"),a}finally{void 0!==h&&y(o,h),this.#l()?.processDuration.record(z(p),x(j,h)),o.end()}}async settle(a,c,d,e){if(!this.enabled)return e();let f=this.#k(a,"settle",c);1===d.length?f[m]=d[0]:f[n]=d.length;let h=this.#e.startSpan(w(a,c),{kind:g.f.CLIENT,attributes:f}),j=performance.now();try{let a=await b.f.with(i.f.setSpan(b.f.active(),h),e);return this.#l()?.operationDuration.record(z(j),x(f)),a}catch(a){throw y(h,a),this.#l()?.operationDuration.record(z(j),x(f,a)),a}finally{h.end()}}#o(a,b){let c=[];for(let d of a){let a=this.#q(b(d));a&&c.push({context:a})}return c}#p(a){return this.#b.extract(f.C,a,c.i)}#q(a){if(!a)return null;let b=i.f.getSpanContext(this.#p(a));return b&&i.f.isSpanContextValid(b)?b:null}};a.s(["f",0,A])},35434,a=>{let b;var c=a.i(8689),d=a.i(57328),e=a.i(66680),f=a.i(87769),g=a.i(33807),h=a.i(30531),i=a.i(73123);let j=(a,b,c,d)=>k(a,b)+`; must be between ${c}-${d}`,k=(a,b)=>`Invalid ${a}: ${b}`;function l(a){return void 0===a?Object.create(null):q(a)}function m(a,b="number"){if("bigint"==typeof a)throw TypeError(`Cannot convert bigint to ${b}`);if(!Number.isFinite(a=Number(a))){let c;throw RangeError((c=a,`Non-finite ${b}: ${c}`))}return a}function n(a,b){return Math.trunc(m(a,b))||0}function o(a,b){return function(a,b="number"){if(a<=0)throw RangeError(`Non-positive ${b}: ${a}`);return a}(n(a,b),b)}function p(a){return null!==a&&("object"==typeof a||"function"==typeof a)}function q(a){if(!p(a))throw TypeError("Invalid object");return a}let r=a=>`Missing ${a}`,s=(a,b,c)=>k(a,b)+"; must be "+Object.keys(c).join(),t=a=>"Missing year"+(a?"/era/eraYear":""),u="Invalid leap month",v=a=>`Cannot parse: ${a}`,w=a=>`Invalid substring: ${a}`,x=function(a,b,c){return Math.min(Math.max(a,b),c)};function y(a){throw RangeError(a)}function z(a){throw TypeError(a)}function A(a,b,c,d,e){let f;return B(b,(void 0===(f=a[b])&&z(r(b)),f),c,d,e)}function B(a,b,c,d,e,f){let g=x(b,c,d);return e&&b!==g&&y(f?j(a,f[b],f[c],f[d]):j(a,b,c,d)),g}function C(a,b=Map){let c=new b;return(b,...d)=>{if(c.has(b))return c.get(b);let e=a(b,...d);return c.set(b,e),e}}let D=(a,b)=>F(a=>({value:a,configurable:1,writable:!b}),a),E=a=>({[Symbol.toStringTag]:{value:a,configurable:1}});function F(a,b){let c={};for(let d in b)c[d]=a(b[d],d);return c}function G(a,b){let c={};for(let d of a)c[d]=b;return c}function H(a){let b={};for(let c of a)b[c]=a=>a[c];return b}function I(a,b,c=Object.create(null)){for(let d of a)c[d]=b[d];return c}function J(a,b,c){for(let d of a)if(b[d]!==c[d])return 0;return 1}function K(a,...b){return(...c)=>a(...b,...c)}function L(){}function M(a){return a[0].toUpperCase()+a.substring(1)}function N(...a){return[].concat(...a).sort()}function O(a){return RegExp(`^${a}$`,"i")}function P(a){return parseInt(a.padEnd(9,"0"))}function Q(a){return a&&"+"!==a?-1:1}function R(a){return void 0===a?0:parseInt(a)}function S(a,b){return String(b).padStart(a,"0")}let T=K(S,2);function U(a,b){return Math.sign(a-b)}function V(a,b){return a<b?-1:+(a>b)}function W(a,b){let c=a/b;return a%b<0n?c-1n:c}function X(a,b){let c=W(a,b);return[c,a-c*b]}function Y(a,b){var c;return[Math.floor(a/b),(a%(c=b)+c)%c]}function Z(a,b){return Math.trunc(a/b)||0}function $(a,b=1){return b*(.5+a/5)}function _(a){return .5===Math.abs(a%1)}let aa={bce:-1,ce:0};function ab(a){let b=a.normalize("NFD").toLowerCase().replace(/[^a-z0-9]/g,"");return"bc"===b||"b"===b?"bce":"ad"===b||"a"===b?"ce":b}function ac(a){return void 0===a?"iso8601":0===a?"gregory":a.id}let ad=/^M(\d{2})(L?)$/;function ae(a){let b=ad.exec(a);return b||y(`Invalid monthCode: ${a}`),[parseInt(b[1]),!!b[2]]}function af(a,b){return"M"+T(a)+(b?"L":"")}function ag(a,b,c){return a+(b||c&&a>=c?1:0)}function ah(a,b){return a-(b&&a>=b?1:0)}let ai={nanosecond:0,microsecond:1,millisecond:2,second:3,minute:4,hour:5,day:6,week:7,month:8,year:9},aj=Object.keys(ai),ak=[1,1e3,1e6,1e9,6e10,36e11,864e11],al=BigInt(1e3),am=BigInt(1e6),an=BigInt(1e9),ao=BigInt(6e10),ap=BigInt(36e11),aq=BigInt(864e11);function ar(a,b){let c=Number(a/aq),d=Number(a%aq);return 864e11/b*c+(Math.trunc(d/b)+d%b/b)}let as=aj.slice(0,6),at=H(as),au=["year"],av=["day"],aw=["day","month","year"],ax=["offset"],ay=["timeZone"],az=["era","eraYear"],aA=["era","eraYear","year"],aB=["month","monthCode"],aC=["day","month","monthCode"],aD=N(as),aE=N(az,au),aF=N(aB,au),aG=N(az,aF),aH=N(["monthCode"],au),aI=N(az,aH),aJ=N(av,["monthCode"]),aK=N(av,aF),aL=N(av,az,aF),aM=N(aK,as),aN=N(aL,as),aO=N(aK,as,ax),aP=N(aL,as,ax),aQ=N(aK,as,ax,ay),aR=N(aL,as,ax,ay),aS=N(av,aH),aT=N(av,az,aH),aU=G(as,0);function aV(a){return aX(a,1),a}let aW={hour:23,minute:59,second:59};function aX(a,b){let c={};for(let d of as)c[d]=B(d,a[d],0,aW[d]||999,b);return c}function aY(a){return 1e9*a$(a)+a_(a)}function aZ(a){return 1e3*a$(a)+a.millisecond}function a$(a){return 3600*a.hour+60*a.minute+a.second}function a_(a){return 1e6*a.millisecond+1e3*a.microsecond+a.nanosecond}function a0(a){let[b,c]=Y(a,864e11);return[a1(c),b]}function a1(a){let[b,c]=Y(a,1e6),[d,e]=Y(c,1e3);return a2(b,d,e)}function a2(a,b=0,c=0){let[d,e]=Y(a,36e5),[f,g]=Y(e,6e4),[h,i]=Y(g,1e3);return{hour:d,minute:f,second:h,millisecond:i,microsecond:b,nanosecond:c}}function a3(a){let[b,c]=X(a,an);return[Number(b),Number(c)]}function a4(a){return a5(a)+BigInt(aY(a))}function a5(a){return BigInt(a7(a))*aq}function a6(a){return 864e5*a7(a)}function a7(a){return a8(a.year,a.month,a.day)}function a8(a,b=1,c=1){let d=b-1;return Date.UTC((a+=Math.floor(d/12))%400-400,b=(d%12+12)%12,0)/864e5+146097*(Z(a,400)+1)+c}function a9(a){let[b,c]=X(a,aq);return{...ba(Number(b)),...a1(Number(c))}}function ba(a){let b=new Date((a%146097+146097)%146097*864e5);return{year:b.getUTCFullYear()+400*Math.floor(a/146097),month:b.getUTCMonth()+1,day:b.getUTCDate()}}function bb(a,b){return Math.trunc((b-a)/864e5)}function bc(a,b){if(!b)return{year:1972,month:a}}function bd(a,b,c){return{year:a,month:b,day:c}}function be(a,b){switch(b){case 2:return bg(a)?29:28;case 4:case 6:case 9:case 11:return 30}return 31}function bf(a){return bg(a)?366:365}function bg(a){return a%4==0&&(a%100!=0||a%400==0)}function bh(a,b,c){return a+=Z(c,12),(b+=c%12||0)<1?(a--,b+=12):b>12&&(a++,b-=12),{year:a,month:b}}function bi(a){return((a8(a.year,a.month,a.day)+4)%7+7)%7||7}function bj(a){return a8(a.year,a.month,a.day)-a8(a.year)+1}function bk(a){let b=a.year,c=Math.floor((bj(a)-bi(a)+10)/7),d=bl(b);return c<1?c=d=bl(--b):c>d&&(c=1,d=bl(++b)),{weekOfYear:c,yearOfWeek:b,Ie:d}}function bl(a){let b=bi({year:a,month:1,day:1});return 4===b||3===b&&bg(a)?53:52}function bm({year:a}){return a<1?{era:"bce",eraYear:1-a}:{era:"ce",eraYear:a}}function bn(a){return bo(a),aV(a)}function bo(a){return bp(a,1),a}function bp(a,b){let{year:c}=a,d=A(a,"month",1,12,b);return{year:c,month:d,day:A(a,"day",1,be(c,d),b)}}function bq(a,b){return a?a.ie(b):b}function br(a,b,c){return a?a.O(b,c):[c,0]}function bs(a,b){return 0===a?bm(b):a?a.h(b):{}}function bt(a,b,c,d){return a?a.je(b,c,d):bd(b,c,d)}function bu(a,b){return a?a.k(b):12}function bv(a,b,c){return a?a.p(b,c):be(b,c)}function bw(a,b){let{year:c,month:d}=bq(a,b),[e,f]=br(a,c,d);return af(e,f)}function bx(a,b){let{year:c}=bq(a,b);return a?a.u(c):bg(c)}function by(a,b){let{year:c}=bq(a,b);return bu(a,c)}function bz(a,b){let{year:c,month:d}=bq(a,b);return bv(a,c,d)}function bA(a,b){let{year:c}=bq(a,b);return a?a.j(c):bf(c)}let bB=aj.map(a=>a+"s"),bC=H(bB),bD=N(bB),bE=bB.slice(0,6),bF=bB.slice(6),bG=bF.slice(1),bH=bB.reduce((a,b,c)=>(a[b]=c,a),{}),bI=G(bB,0),bJ=G(bE,0),bK=K(function(a,b,c){let d={...c};for(let c=0;c<b;c++)d[a[c]]=0;return d},bB),bL=K(function(a,b,c=a){return typeof b!==a&&z(k(c,b)),b},"string");function bM(a,b="number"){return Number.isInteger(a)||y(`Non-integer ${b}: ${a}`),a||0}function bN(a){return"symbol"==typeof a&&z("Cannot convert Symbol to string"),String(a)}function bO(a,b){return p(a)?String(a):bL(a,b)}function bP(a){return"boolean"==typeof a?BigInt(+!!a):"string"==typeof a?BigInt(a):("bigint"!=typeof a&&z(`Invalid bigint: ${a}`),a)}function bQ(a,b){return bM(m(a,b),b)}function bR(a,b){let c;return"string"==typeof a?((c=Object.create(null))[b]=a,c):q(a)}let bS="smallestUnit",bT=[Math.floor,a=>_(a)?Math.floor(a):Math.round(a),Math.ceil,a=>_(a)?Math.ceil(a):Math.round(a),Math.trunc,a=>_(a)?Math.trunc(a)||0:Math.round(a),a=>a<0?Math.floor(a):Math.ceil(a),a=>Math.sign(a)*Math.round(Math.abs(a))||0,a=>_(a)?(a=Math.trunc(a)||0)+a%2:Math.round(a)];function bU(a){let b=a.roundingIncrement;return void 0===b?1:n(b,"roundingIncrement")}function bV(a){let b=a.fractionalSecondDigits;if(void 0!==b){if("number"!=typeof b){if("auto"===bN(b))return;y(k("fractionalSecondDigits",b))}b=B("fractionalSecondDigits",Math.floor(b),0,9,1)}return b}function bW(a,b,c=0,d){let e=b[a];if(void 0===e)return d?c:void 0;if("auto"===(e=bN(e)))return d?c:null;let f=ai[e];return void 0===f&&(f=bH[e]),void 0===f&&y(s(a,e,ai)),f}function bX(a,b,c,d=0){let e=c[a];if(void 0===e)return d;let f=bN(e),g=b[f];return void 0===g&&y(s(a,f,b)),g}let bY=K(bW,bS),bZ=K(bW,"largestUnit"),b$=K(bW,"unit"),b_=K(bX,"overflow",{constrain:0,reject:1}),b0=K(bX,"disambiguation",{compatible:0,reject:1,earlier:2,later:3}),b1=K(bX,"offset",{reject:0,use:1,prefer:2,ignore:3}),b2=K(bX,"calendarName",{auto:0,never:1,critical:2,always:3}),b3=K(bX,"timeZoneName",{auto:0,never:1,critical:2}),b4=K(bX,"offset",{auto:0,never:1}),b5=K(bX,"roundingMode",{floor:0,halfFloor:1,ceil:2,halfCeil:3,trunc:4,halfTrunc:5,expand:6,halfExpand:7,halfEven:8}),b6=K(bX,"direction",{previous:-1,next:1});function b7(a,b,c,d){let e=d?864e11:ak[b+1];if(e){let c=ak[b];e%((a=B("roundingIncrement",a,1,e/c-!d,1))*c)&&y(k("roundingIncrement",a))}else a=B("roundingIncrement",a,1,c?1e9:1,1);return a}function b8(a,b,c,d){return null!=b&&B(a,b,c,d,1,aj),b}function b9(a,b){b>a&&y("smallestUnit > largestUnit")}function ca(a,b,c,d=9,e=0,f=4){let g,h=bZ(b=l(b),e),i=bU(b),j=b5(b,f),k=bY(b,e,1);return h=b8("largestUnit",h,e,d),k=b8(bS,k,e,d),null==h?h=Math.max(c,k):b9(h,k),i=b7(i,k,1),a&&(j=(g=j)<4?(g+2)%4:g),[h,k,i,j]}function cb(a,b=6,c){var d;let e=bU(a=bR(a,bS)),f=b5(a,7),g=bY(a);return(d=g)??y(r(bS)),e=b7(e,g=b8(bS,g=d,0,b),void 0,c),[g,e,f]}function cc(a,b){return I(aw,a,I(as,b))}function cd(a){return void 0===a?0:b_(q(a))}function ce(a,b=0){let c=b0(a=l(a)),d=b1(a,b);return[b_(a),d,c]}let cf=BigInt(1e8)*aq,cg=BigInt(-1e8)*aq,ch=cg-aq;function ci(a){let b=12*a.year+a.month;return(b<-3261848||b>3309129)&&y("Out-of-bounds date"),a}function cj(a,b=1){return cl(a5(a),b),a}function ck(a){let b=a5(a);return cl(b),b!==ch||aY(a)||y("Out-of-bounds date"),a}function cl(a,b=1){(a<(b?ch:cg)||a>cf)&&y("Out-of-bounds date")}function cm(a){return(a<cg||a>cf)&&y("Out-of-bounds date"),a}function cn(a,b){return cm(a5(a)+BigInt(aY(a)-b))}function co(a){return{epochNanoseconds:a}}function cp(a,b,c){return{calendar:c,timeZone:b,epochNanoseconds:a}}function cq(a,b){return I(as,a,cr(a,b))}function cr(a,b){return I(aw,a,{calendar:b})}function cs(a){return I(bB,a,{sign:dh(a)})}function ct(a){return Number(W(a.epochNanoseconds,am))}function cu(a){return a.epochNanoseconds}function cv(a,b,c,d,e){let f,g,h=bB[b],i=a,j=0,k=cw(i,h,c,d);return!e||(f=k.ae,g=k.de,Math.sign(c)>0?0>=V(f,e)&&0>=V(e,g):0>=V(g,e)&&0>=V(e,f))||(i={...a,[h]:a[h]+c},j=1,k=cw(i,h,c,d)),{...k,ye:i,He:j}}function cw(a,b,c,d){let e={...a,[b]:a[b]+c};return{ae:c9(d,a),de:c9(d,e),Ae:e}}function cx(a,b,c){let d=c-b,e=a-b;if(!e)return 0;let f=e<0n?-e:e,g=d<0n?-d:d,h=V(e,0n)===V(d,0n)?1:-1;return 0>=V(f,g)?f===g?h:$(V(2n*f,g),h):Number(e)/Number(d)}function cy(a,b,c){let[d,e]=cz(a,b,c),f=cc(cR(a,e),d);return ck(f),f}function cz(a,b,c){var d,e;return a0((d=aY(a),function(a,b){return bT[b](a)}(d/(e=b),c)*e))}function cA(a){return 6e10*function(a,b){return bT[b](a)}(a/6e10,7)}function cB(a,b){return BigInt(ak[a])*BigInt(b)}function cC(a,b,c,d,e,f,g){if(0===d&&1===e)return a;let h=dh(a)||1,[i,j,k]=(dd(d,g.i)?da(g.i)&&d<6&&c>=6?function(a,b,c,d,e,f,g,h){let i=Number(dl(b)),j=ak[e]*f,k=function(a,b){return bT[b](a)}(i/j,g)*j,l=cv({...b,...bJ},6,a,h,c),m=l.ae,n=l.de,o=k-Number(n-m),p=0;o&&Math.sign(o)!==a?c=m+BigInt(k):(p+=a,c=n+BigInt(k=function(a,b){return bT[b](a)}(o/j,g)*j));let q=dp(k);return[{...b,...q,days:b.days+p},c,!!p]}:function(a,b,c,d,e,f,g){let h=dk(b),i=cD(h,cB(e,f),g),j=i-h,k=Math.sign(Number(i/aq)-Number(h/aq))===a,l=dn(i,Math.min(d,6));return[{...b,...l},c+j,k]}:function(a,b,c,d,e,f,g,h){let i=bB[e],j=bK(e,b);7===e&&(b={...b,weeks:b.weeks+Math.trunc(b.days/7)}),j[i]=Z(b[i],f)*f;let k=cv(j,e,f*a,h,c),l=k.ae,m=k.de,n=cx(c,l,m),o=k.ye[i],p=k.Ae[i],q=function(a,b){return bT[b](a)}((o+n*a*f)/f,g)*f,r=q===p;return j[i]=q,[j,r?m:l,k.He||r]})(h,a,b,c,d,e,f,g);return k&&7!==d&&(i=((a,b,c,d,e,f)=>{for(let g=d+1;g<=c;g++){if(7===g&&7!==c)continue;let d=bK(g,a);d[bB[g]]+=e;let h=V(b,c9(f,d));if(h&&h!==e)break;a=d}return a})(i,j,c,Math.max(6,d),h,g)),i}function cD(a,b,c){return cF(a,b,c,a/b%2n)}function cE(a,b,c){let[d,e]=X(a,aq),f=d*aq;return f+cF(e,b,c,(f/b+e/b)%2n)}function cF(a,b,c,d){let e=a/b,f=a%b,g=0;f&&(g=$(V(2n*(f<0n?-f:f),b),Math.sign(Number(f))));let h=function(a,b){return bT[b](a)}(Number(d)+g,c);return(e-d+BigInt(h))*b}let cG=C(function(a){let{epochNanoseconds:b,timeZone:c}=a,d=c.C(b);return{...a9(b+BigInt(d)),offsetNanoseconds:d}},WeakMap);function cH(a,b,c,d=0,e=0,f,g){if(void 0!==c&&1===d&&(1===d||g))return cn(b,c);2!==d&&0!==d||cj(b,0);let h=a.R(b);if(void 0!==c&&3!==d){let a=((a,b,c,d)=>{let e=a4(b);for(let b of(d&&(c=cA(c)),a)){let a=Number(e-b);if(d&&(a=cA(a)),a===c)return b}})(h,b,c,f);if(void 0!==a)return a;0===d&&y("Invalid TimeZone offset")}return g?a4(b):cI(a,b,e,h)}function cI(a,b,c=0,d=a.R(b)){let e,f;if(1===d.length)return d[0];if(1===c&&y("Ambiguous offset"),d.length)return d[+(3===c)];let g=a4(b),h=(e=a.C(g-aq),(f=a.C(g+aq)-e)>864e11&&y("Out-of-bounds TimeZone gap"),f),i=a9(g+BigInt(h*(2===c?-1:1)));return(d=a.R(i))[2===c?0:d.length-1]}function cJ(a,b){let c=a.R(b);if(c.length)return c[0];let d=a4(b)-aq;return a.U(d,1)}function cK(a,b,c,d,e){let f=cd(e);return d.sign&&8>dq(d)&&y("Cannot use small units"),cP(b,cS(b,cj(cP(b,c)),a?dg(d):d,f))}function cL(a,b){return cm(a+(dh(b,bF)&&y("Cannot use large units"),dl(b)))}function cM(a,b,c){let{calendar:d,epochNanoseconds:e,timeZone:f}=a,g=dl(b),h=e;if(!dh(b,bF))h+=g,cd(c);else{let e=cG(a);h=cI(f,cc(cO(d,e,{...b,...bJ},c),e))+g}return{...a,epochNanoseconds:cm(h)}}function cN(a,b,c,d){let[e,f]=cQ(b,c),g=cc(cO(a,b,{...c,...bJ,days:c.days+f},d),e);return ck(g),g}function cO(a,b,c,d){if(c.years||c.months||c.weeks)return cS(a,b,c,cd(d));cd(d);let e=c.days+Number(dl(c)/aq);return e?cj(cR(b,e)):b}function cP(a,b){return cR(b,1-bq(a,b).day)}function cQ(a,b){let c=dl(b),d=Number(c/aq),e=Number(c%aq),[f,g]=a0(aY(a)+e);return[f,d+g]}function cR(a,b){return b?ba(a7(a)+b):a}function cS(a,b,c,d){let{years:e,months:f,weeks:g,days:h}=c,i;if(h+=Number(dl(c)/aq),e||f)i=cT(a,b,e,f,d);else{if(!g&&!h)return b;i=b}return(g||h)&&(i=cR(i,7*g+h)),cj(i)}function cT(a,b,c,d,e){let{year:f,month:g,day:h}=bq(a,b);if(c){let[b,d]=br(a,f,g);f+=c,g=B("month",g=cU(a,b,d,a?a.q(f):void 0,e),1,bu(a,f),e)}if(d){let b=a?a.N(f,g,d):bh(f,g,d);({year:f,month:g}=b)}return h=B("day",h,1,bv(a,f,g),e),bt(a,f,g,h)}function cU(a,b,c,d,e){if(c){let c=a?a.m:void 0;return void 0!==d&&(c<0||d===b+1)?d:(1===e&&y(u),c<0?-c:b)}return ag(b,0,d)}function cV(a,b){return ac(a)!==ac(b)&&y("Mismatching Calendars"),a}function cW(a,b,c,d){let[e,f,g,h]=ca(a,d,3,5),i=c6(b.epochNanoseconds,c.epochNanoseconds,e,f,g,h);return cs(a?dg(i):i)}function cX(a,b,c,d,e){var f,g;let[h,i,j,k]=ca(a,e,5),l=c.epochNanoseconds,m=d.epochNanoseconds,n;return n=V(m,l)?h<6?c6(l,m,h,i,j,k):cC(n=c1((f=c.timeZone,g=d.timeZone,f.o!==g.o&&y("Mismatching TimeZones"),f),b,c,d,h),m,h,i,j,k,c7(c,cu,cM)):bI,cs(a?dg(n):n)}function cY(a,b,c,d,e){let[f,g,h,i]=ca(a,e,6),j=a4(c),k=a4(d),l=V(k,j),m;return m=l?f<=6?c6(j,k,f,g,h,i):cC(m=c3(b,c,d,l,f),k,f,g,h,i,c7(c,a4,K(cN,b))):bI,cs(a?dg(m):m)}function cZ(a,b,c,d,e){let[f,g,h,i]=ca(a,e,6,9,6);return c_(a,b,c,d,f,g,h,i)}function c$(a,b,c,d,e){let[f,g,h,i]=ca(a,e,9,9,8),j=cP(b,c),k=cP(b,d);return c5(j,k)?c_(a,b,cj(j),cj(k),f,g,h,i,8):cs(bI)}function c_(a,b,c,d,e,f,g,h,i=6){let j=a5(c),k=a5(d),l;return V(k,j)?6===e?l=c6(j,k,e,f,g,h):(l=c4(b,c,d,e),f===i&&1===g||(l=cC(l,k,e,f,g,h,c7(c,a5,K(cO,b))))):l=bI,cs(a?dg(l):l)}function c0(a,b,c,d){var e,f,g;let[h,i,j,k]=ca(a,d,5,5),l=(e=aY(c)-aY(b),g=e/(f=ak[i]*j),bT[k](g)*f),m={...bI,...dp(l,h)};return cs(a?dg(m):m)}function c1(a,b,c,d,e){var f;let g=V(d.epochNanoseconds,c.epochNanoseconds);if(!g)return bI;if(e<6)return{...bI,...dn(d.epochNanoseconds-c.epochNanoseconds,e)};if(!c5(cG(c),cG(d)))return{...bI,...dn(d.epochNanoseconds-c.epochNanoseconds,5)};let[h,i,j]=function(a,b,c,d){let e=cG(b),f=cG(c),g=c.epochNanoseconds,h=0;Math.sign(aY(f)-aY(e))===-d&&h++;let i=h+ +(d>0);for(;h<=i;h++){let b=cR(f,-(h*d)),c=cI(a,cc(b,e));if(V(g,c)!==-d)return[e,b,Number(g-c)]}}(a,c,d,g);return{...6===e?{...bI,days:(f=h,a7(i)-a7(f))}:c4(b,h,i,e),...dp(j)}}function c2(a,b,c,d){let e=a4(b),f=a4(c),g=V(f,e);return g?d<=6?{...bI,...dn(f-e,d)}:c3(a,b,c,g,d):bI}function c3(a,b,c,d,e){let f=c,g=aY(c)-aY(b);return Math.sign(g)===-d&&(f=cR(c,-d),g+=864e11*d),{...c4(a,b,f,e),...dp(g)}}function c4(a,b,c,d){var e,f,g;if(d<=7){let a=(e=b,a7(c)-a7(e));return 7===d?{...bI,weeks:Z(a,7),days:a%7||0}:{...bI,days:a}}let h=bq(a,b),i=bq(a,c);if(8===d){let{year:d,month:e,day:j}=h,{year:k,month:l,day:m}=i,n=Math.sign(U(k,d)||U(l,e)||(f=b,a7(c)-a7(f))),o=0,p=0;if(n){o=a?a.ne(d,e,k,l):12*(k-d)+l-e;let f=cT(a,b,0,o,0);n*U(j,m)>0&&(o-=n,f=cT(a,b,0,o,0)),g=f,p=a7(c)-a7(g)}return{...bI,months:o,days:p}}let{year:j,month:k,day:l}=h,{year:m,month:n,day:o}=i,p=m-j,q=n-k,r=o-l;if(p||q){let b=Math.sign(p||q),c=bv(a,m,n),d=0;if(Math.sign(o-l)===-b){let e=c,f=a?a.N(m,n,-b):bh(m,n,-b);({year:m,month:n}=f),p=m-j,q=n-k,c=bv(a,m,n),d=b<0?-e:c}if(r=o-Math.min(l,c)+d,p){let[c,d]=br(a,j,k),[e,f]=br(a,m,n),g=a?a.m:void 0;if(Math.sign(q=void 0!==g&&d&&!f&&(g<0?b>0&&e===-g:b<0&&e===c)?0:e-c||Number(f)-Number(d))===-b){let e=b<0&&-bu(a,m);m-=b,p=m-j,q=n-cU(a,c,d,a?a.q(m):void 0,0)+(e||bu(a,m))}else if(a){let b=cU(a,c,d,a.q(m),0);q=a.ne(m,b,m,n)}}}return{...bI,years:p,months:q,days:r}}function c5(a,b){return U(a.year,b.year)||U(a.month,b.month)||U(a.day,b.day)}function c6(a,b,c,d,e,f){return{...bI,...dn(cD(b-a,cB(d,e),f),c)}}function c7(a,b,c){return{i:a,V:b,G:c}}function c8(a){let{calendar:b}=a;if(da(a)){let{timeZone:c}=a;return{i:a,V:cu,G:cM,re:K(c1,c,b)}}return{i:dc(a),V:a4,G:K(cN,b),re:K(c2,b)}}function c9(a,b){return a.V(a.G(a.i,b))}function da(a){return"timeZone"in a}function db(a,b){da(a.i)||(ck(dc(a.i)),ck(dc(b)))}function dc(a){return cc(a,"hour"in a?a:aU)}function dd(a,b){return a<=6-(b&&da(b)?1:0)}function de(a,b,c){let d={};for(let e=b;e>=0;e--){let b=ak[e];d[c[e]]=Z(a,b),a=a%b||0}return d}function df(a,b,c,d,e){let f=a(l(e).relativeTo),g=Math.max(dq(c),dq(d));if(dd(g,f))return function(a,b,c,d){let e;return cs(di((Number.isFinite(Number((e=dk(b)+dk(c)*BigInt(a?-1:1))/aq))||y("Out-of-bounds date"),{...bI,...dn(e,d)})))}(b,c,d,g);f||y("Missing relativeTo"),b&&(d=dg(d));let h=c8(f),i=h.G(h.i,c),j=h.G(i,d);return cs(h.re(h.i,j,g))}function dg(a){let b={};for(let c of bB)b[c]=-1*a[c]||0;return b}function dh(a,b=bB){let c=0;for(let d of b){let b=Math.sign(a[d]);b&&(c&&c!==b&&y("Cannot mix duration signs"),c=b)}return c}function di(a){for(let b of bG)B(b,a[b],-0xffffffff,0xffffffff,1);return dj(Number(dk(a)/an)),a}function dj(a){Number.isSafeInteger(a)||y("Out-of-bounds duration")}function dk(a){return BigInt(a.days)*aq+dl(a)}function dl(a){return BigInt(a.hours)*ap+BigInt(a.minutes)*ao+dm(a)}function dm(a){return BigInt(a.seconds)*an+BigInt(a.milliseconds)*am+BigInt(a.microseconds)*al+BigInt(a.nanoseconds)}function dn(a,b=6){let c=Number(a/aq),d=Number(a%aq),e=ak[b],f=b<=3?Number(a/BigInt(e)):864e11/e*c+Z(d,e);Number.isFinite(f)||y("Out-of-bounds date"),b<=3&&Math.abs(f)/(1e9/ak[b])>=0x20000000000000&&y("Out-of-bounds date");let g=de(d,b,bB);return g[bB[b]]=f,g}function dp(a,b=5){return de(a,b,bB)}function dq(a){let b=9;for(;b>0&&!a[bB[b]];b--);return b}function dr(a,b){return V(a.epochNanoseconds,b.epochNanoseconds)}function ds(a,b){return V(a.epochNanoseconds,b.epochNanoseconds)}function dt(a,b){return du(a,b)||dv(a,b)}function du(a,b){return U(a7(a),a7(b))}function dv(a,b){return U(aY(a),aY(b))}function dw(a){return 0===a?aa:a?a.l:void 0}function dx(a,b,c=b){return dw(a)?c:b}function dy(a,b){let c=a||void 0,d=dw(a),{era:e,eraYear:f,year:g}=b;if(void 0!==g&&(g=n(g,"year")),void 0!==f&&(f=n(f,"eraYear")),void 0!==e||void 0!==f){void 0!==e&&void 0!==f||z("Mismatching era/eraYear"),d||y("Forbidden era/eraYear");let a=ab(e),b=d[a];void 0===b&&y(`Invalid era: ${e}`);let h=c?.te?c.te(f,a,b):dB(f,b);void 0!==g&&g!==h&&y("Mismatching year/eraYear"),g=h}else void 0===g&&z(t(d));return g}function dz(a,b,c,d,e){let{month:f,monthCode:g}=b;if(void 0!==g){let b=((a,b,c,d,e=ae(b))=>{let f=a?a.q(c):void 0,[g,h]=e,i=ag(g,h,f);if(h){let b=a?a.m:void 0;void 0===b&&y(u),b>0?(i>b&&y(u),f!==i&&(1===d&&y(u),i=ag(g,0,f))):(i!==-b&&y(u),void 0===f&&1===d&&y(u))}return i})(a,g,c,d,e);void 0!==f&&f!==b&&y("Mismatching month/monthCode"),f=b,d=1}else void 0===f&&z("Missing month/monthCode");return B("month",f,1,bu(a,c),d)}function dA(a,b,c,d,e){return A(b,"day",1,bv(a,d,c),e)}function dB(a,b){return(b+a)*(Math.sign(b)||1)||0}function dC(a,b){return aX(I(as,{...aU,...a}),b)}let dD=O("([+-])(\\d{2})(?::?(\\d{2})(?::?(\\d{2})(?:[.,](\\d{1,9}))?)?)?");function dE(a){let b=dF(a);return void 0===b&&y(v(a)),b}function dF(a,b){var c,d;let e,f,g,h=dD.exec(a);if(h&&("T"!==(c=h[0].slice(1))[0]&&"t"!==c[0]||(c=c.slice(1)),1===(g=(f=(e=c.search(/[.,]/))<0?c:c.slice(0,e)).split(":")).length?/^(?:\d{2}|\d{4}|\d{6})$/i.test(f):(2===g.length||3===g.length)&&g.every(a=>2===a.length&&/^\d{2}$/i.test(a)))){let a;return a=h[4]||h[5],b&&a&&y(w(a)),Math.abs(d=(36e11*R(h[2])+6e10*R(h[3])+1e9*R(h[4])+P(h[5]||""))*Q(h[1]))>=864e11&&y("Out-of-bounds offset"),d}}let dG={era:bO,month:o,monthCode:(a,b="monthCode")=>((a,b)=>{if("string"==typeof a)return a;if(a&&"object"==typeof a){let c=a.toString;if("function"==typeof c)return bL(c.call(a),b)}return bL(a,b)})(a,b),day:o},dH=G(as,n),dI=G(bB,bQ),dJ=Object.assign({},dG,dH),dK=Object.assign({},dJ,{offset:a=>dE(bO(a))});function dL(a,b,c,d,e=!d){let f={},g=0;for(let e of b){let b=a[e];if(void 0!==b){g=1;let a=c[e];a&&(b=a(b,e)),f[e]=b}else d&&d.includes(e)&&z(r(e))}return e&&!g&&z("No valid fields: "+b.join()),f}function dM(a,b=aU,c){let d=cc(a,b);return ck(d),cq(d,c)}function dN(a,b,c){return dP(a,b,dR(a,b),cd(c))}function dO(a,b,c){let d=dR(a,b),e=c();return[dP(a,b,d,e[0]),...e]}function dP(a,b,c,d){let e=c[1],f=dz(a,b,e,d,c[0]);return cr(cj(bt(a,e,f,dA(a,b,f,e,d))),a)}function dQ(a){if(void 0!==a.monthCode)return ae(a.monthCode)}function dR(a,b){let c=dw(a);return void 0!==b.year||void 0!==b.era&&void 0!==b.eraYear||z(t(c)),void 0===b.monthCode&&void 0===b.month&&z("Missing month/monthCode"),void 0===b.day&&z(r("day")),[dQ(b),dy(a,b)]}function dS(a,b,c){let d=dw(a);void 0!==b.year||void 0!==b.era&&void 0!==b.eraYear||z(t(d)),void 0===b.monthCode&&void 0===b.month&&z("Missing month/monthCode");let e=dQ(b),f=dy(a,b);return cr(ci(bt(a,f,dz(a,b,f,cd(c),e),1)),a)}function dT(a,b,c){let d=void 0===a,e=dw(a);void 0===b.day&&z(r("day")),d||void 0===b.month||void 0!==b.year||void 0!==b.era&&void 0!==b.eraYear||z(t(e));let f=dQ(b),g=void 0!==b.eraYear||void 0!==b.year?dy(a,b):void 0,h=cd(c),i,j,k;if(void 0===g&&d&&(g=1972),void 0!==g){d||cj(bt(a,g,1,1));let c=dz(a,b,g,h,f);i=dA(a,b,c,g,h),[j,k]=br(a,g,c)}else{void 0===b.monthCode&&z("Missing month/monthCode"),[j,k]=f;let c=a?a.ge:1972;if(void 0!==c)i=dA(a,b,dz(a,b,c,h,f),c,h);else{let c=0===h&&a?a.ke?.(j,k,b.day):void 0;i=void 0===c?b.day:c}}k&&((a&&a.Z?.[j])??1/0)<b.day&&(1===h&&y(u),k=0,i=x(b.day,1,(a&&a.X)??1/0));let l=a?a.v(j,!!k,i):bc(j,!!k);for(;!l&&0===h&&i>1;)i--,l=a?a.v(j,!!k,i):bc(j,!!k);l||y("Cannot guess year");let{year:m,month:n}=l;return cr(cj(bt(a,m,n,i)),a)}let dU=Intl.DateTimeFormat;function dV(a,b){b<-864e13&&y("Out-of-bounds date");let c=a.formatToParts(b),d={};for(let a of c)d[a.type]=a.value;return d}let dW={El_Aaiun:17,Tucuman:12,Tirane:11,Riga:10,Simferopol:9,Vienna:9,Tunis:8,Boa_Vista:6,Fortaleza:6,Maceio:6,Noronha:6,Recife:6,Gaza:6,Hebron:6,DeNoronha:6};function dX(a,b=4){let c=bV(a);return[b5(a,4),...dY(b8(bS,bY(a),0,b),c)]}function dY(a,b){return null==a?[void 0===b?1:10**(9-b),b]:[ak[a],a<4?9-3*a:-1]}function dZ(a,b,c){var d,e,f;let g,h,i,j,[k,m,n,o]=(g=bV(d=l(d=c)),h=b5(d,4),i=bY(d),[d.timeZone,h,...dY(b8(bS,i,0,4),g)]),p=void 0!==k;return e=en(p?a(k):"UTC"),f=b.epochNanoseconds,f=cE(f,BigInt(n),m),j=e.C(f),d8(a9(f+BigInt(j)),o)+(p?ed(cA(j)):"Z")}function d$(a,b){var c;let d,e,f,g,h,i=(d=b2(c=l(c=b)),e=bV(c),f=b4(c),g=b5(c,4),h=bY(c),[d,b3(c),f,g,...dY(b8(bS,h,0,4),e)]);return((a,b,c,d,e,f,g,h,i,j)=>{var k,l;d=cE(d,BigInt(i),h);let m=c.C(d);return d8(a9(d+BigInt(m)),j)+ed(cA(m),g)+(k=b,1===(l=f)?"":"["+(2===l?"!":"")+k+"]")+ee(a,e)})(a.calendar,a.timeZone.id,a.timeZone,a.epochNanoseconds,...i)}function d_(a,b){let c,d=[b2(c=l(c=b)),...dX(c)];return((a,b,c,d,e,f)=>d8(cy(b,e,d),f)+ee(a,c))(a.calendar,a,...d)}function d0(a,b){var c,d;return c=a.calendar,d=b2(l(b)),d9(a)+ee(c,d)}function d1(a,b){return d3(a.calendar,ea,a,b2(l(b)))}function d2(a,b){return d3(a.calendar,eb,a,b2(l(b)))}function d3(a,b,c,d){return 1===d?void 0===a?b(c):d9(c):d>1||0===d&&void 0!==a?d9(c)+ef(ac(a),2===d):b(c)}function d4(a,b){return((a,b,c,d)=>ec(cz(a,c,b)[0],d))(a,...dX(l(b),void 0))}function d5(a,b){var c;let d,[e,f,g]=dX(l(b),3);return f>1&&di(a={...a,...(d=Math.min(dq(c=a),6),dn(cD(dk(c),BigInt(f),e),d))}),function(a,b){let{sign:c}=a,d=-1===c?dg(a):a,{hours:e,minutes:f}=d,g=dm(d),h=Number(g/an),i=Number(g%an);dj(h);let j=eh(i,b),k=b>=0||!c||j;return(c<0?"-":"")+"P"+d6({Y:d7(d.years),M:d7(d.months),W:d7(d.weeks),D:d7(d.days)})+(e||f||h||k?"T"+d6({H:d7(e),M:d7(f),S:d7(h,k)+j}):"")}(a,g)}function d6(a){let b=[];for(let c in a){let d=a[c];d&&b.push(d,c)}return b.join("")}function d7(a,b){if(!a&&!b)return"";let c=Object.create(null);return c.useGrouping=0,a.toLocaleString("fullwide",c)}function d8(a,b){return d9(a)+"T"+ec(a,b)}function d9(a){return ea(a)+"-"+T(a.day)}function ea(a){let{year:b}=a;return(b<0||b>9999?(b<0?"-":"+")+S(6,Math.abs(b)):S(4,b))+"-"+T(a.month)}function eb(a){return T(a.month)+"-"+T(a.day)}function ec(a,b){let c,d,e=[T(a.hour),T(a.minute)];return -1!==b&&e.push(T(a.second)+(c=a.millisecond,d=a.microsecond,eh(1e6*c+1e3*d+a.nanosecond,b))),e.join(":")}function ed(a,b=0){if(1===b)return"";let[c,d]=Y(Math.abs(a),36e11),[e,f]=Y(d,6e10),[g,h]=Y(f,1e9);return(a<0?"-":"+")+T(c)+":"+T(e)+(g||h?":"+T(g)+eh(h):"")}function ee(a,b){return b>1||0===b&&void 0!==a?ef(ac(a),2===b):""}function ef(a,b){return"["+(b?"!":"")+"u-ca="+a+"]"}let eg=/0+$/;function eh(a,b){let c=S(9,a);return(c=void 0===b?c.replace(eg,""):c.slice(0,b))?"."+c:""}let ei=/^(AC|AE|AG|AR|AS|BE|BS|CA|CN|CS|CT|EA|EC|IE|IS|JS|MI|NE|NS|PL|PN|PR|PS|SS|VS)T$/,ej=/[^\w\/:+-]+/;function ek(a){let b=a.toUpperCase(),c=(a=>{let b=dF(a,1);if(void 0!==b)return{id:ed(b),_:b,o:b}})(b);return c?{kind:"fixed",...c}:el("UTC"===b?"UTC":(ej.test(a)&&y(k("TimeZone",a)),ei.test(a)&&y("Forbidden ICU TimeZone"),a.toLowerCase().split("/").map((a,b)=>(a.length<=3||/\d/.test(a))&&!/etc|yap/.test(a)?a.toUpperCase():a.replace(/baja|dumont|[a-z]+/g,(a,c)=>a.length<=2&&!b||"in"===a||"chat"===a?a.toUpperCase():a.length>2||!c?M(a).replace(/island|noronha|murdo|rivadavia|urville/,M):a)).join("/")))}let el=C(a=>{if("UTC"===a)return{kind:"utc",id:a,o:a};let b=em(a.toUpperCase());return{kind:"named",id:a,format:b,o:b.resolvedOptions().timeZone}}),em=C(a=>new dU("en-u-hc-h23",{calendar:"iso8601",timeZone:a,era:"short",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}));function en(a){let b=ek(a);return eo(b.id,b)}let eo=C((a,b)=>"named"===b.kind?new eq(a,b.o,b.format):new ep(a,b.o,"fixed"===b.kind?b._:0));var ep=class{constructor(a,b,c){this.id=a,this.o=b,this._=c}C(){return this._}R(a){return[cn(a,this._)]}U(){}},eq=class{constructor(a,b,c){this.id=a,this.o=b,this.qe=((a,b)=>{let c=C(a),d=C(es),e=86400*b;function f(a){let[b,f]=et(a,e),h=eu(b),i=eu(f),j=c(h),k=c(i);return j===k?j:g(d(h,i),j,k,a)}function g(b,c,d,e){let f,g;for(;(void 0===e||void 0===(f=e<b[0]?c:e>=b[1]?d:void 0))&&(g=b[1]-b[0]);){let c=b[0]+Math.floor(g/2);a(c)===d?b[1]=c:b[0]=c+1}return f}return{Ee(a){let b=f(a-86400),c=f(a+86400),d=a-b,e=a-c;if(b===c)return[d];let g=f(d);return g===f(e)?[a-g]:b>c?[d,e]:[]},De:f,U:function a(b,f){if(f>0&&b>=864e10)return;if(f<0){if(b<=-388152e4)return;let c=er()+0x5a78f00;if(b>c)return a(c,-1)}let[h,i]=et(f>0?Math.max(b,-388152e4):b,e),j=e*f,k=f>0?Math.max(b,er())+0x5a78f00:-388152e4,l=()=>f<0?i>k:h<k;for(;l();){let a=eu(h),e=eu(i),k=c(a),l=c(e);if(k!==l){let c=d(a,e);g(c,k,l);let h=c[0];if((U(h,b)||1)===f)return h}h+=j,i+=j}}}})(a=>{let b=dV(c,1e3*a);return 86400*a8((a=>{let b=a.relatedYear;if(void 0!==b)return parseInt(b);let c=parseInt(a.year);return void 0!==a.era&&"bce"===ab(a.era)?1-c:c})(b),parseInt(b.month),parseInt(b.day))+3600*parseInt(b.hour)+60*parseInt(b.minute)+parseInt(b.second)-a},dW[a.split("/").pop()]||60)}C(a){return 1e9*this.qe.De(a3(a)[0])}R(a){let b=86400*a7(a)+a$(a),c=a_(a);return this.qe.Ee(b).map(a=>cm(BigInt(a)*an+BigInt(c)))}U(a,b){let[c,d]=a3(a),e=this.qe.U(c+(b>0||d?1:0),b);if(void 0!==e)return BigInt(e)*an}};function er(){return Math.floor(Date.now()/1e3)}function es(a,b){return[a,b]}function et(a,b){let c=Math.floor(a/b)*b;return[c,c+b]}function eu(a){return x(a,-1e10,864e10)}function ev(a){y(v(a))}function ew(a){"iso8601"!==a.calendarId&&y(w(a.calendarId))}function ex(a){let b=eN(a);return b&&!b.F||ev(a),b}function ey(a,b,c){return b&&"iso8601"===a.calendarId?(bo(a),a.fe&&aV(a),eD(b(a),c)):a.fe?eC(a,c):eD(a,c)}function ez(a){let b=12*a.year+a.month===-3261848?20:1;return{...a,day:b}}function eA(a){return{...a,year:1972}}function eB(a,b,c){let d=en(ek(a.timeZoneId).id),e;if(bn(a),a.fe){let b=a.offset?dE(a.offset):void 0,[,f,g]=ce(c);e=cH(d,a,b,f,g,!(d._||void 0===a.offset||a.offset.replace(/\D/g,"").length>4),a.F)}else ce(c),e=cJ(d,a);return cm(e),cp(e,d,b(a.calendarId))}function eC(a,b){return bn(a),ck(a),{...cc(a,a),calendar:b(a.calendarId)}}function eD(a,b){return bo(a),cj(a),{calendar:b(a.calendarId),year:a.year,month:a.month,day:a.day}}function eE(a){return`(\\d{2})(?:(:?)(\\d{2})(?:\\${a}(\\d{2})(?:[.,](\\d{1,9}))?)?)?`}function eF(a){return"([+-])"+eE(a)}let eG="(?:(?:([+-])(\\d{6}))|(\\d{4}))(-?)(\\d{2})\\4(\\d{2})(?:[T ]"+eE(8)+"(Z|"+eF(15)+")?)?",eH=O("(?:(?:([+-])(\\d{6}))|(\\d{4}))-?(\\d{2})((?:\\[(!?)([^\\]]*)\\]){0,9})"),eI=O("(?:--)?(\\d{2})-?(\\d{2})((?:\\[(!?)([^\\]]*)\\]){0,9})"),eJ=O(eG+"((?:\\[(!?)([^\\]]*)\\]){0,9})"),eK=O("T?"+eE(2)+`(${eF(9)})?((?:\\[(!?)([^\\]]*)\\]){0,9})`),eL=RegExp("\\[(!?)([^\\]]*)\\]","g"),eM=O("([+-])?P(\\d+Y)?(\\d+M)?(\\d+W)?(\\d+D)?(?:T(?:(\\d+)(?:[.,](\\d{1,9}))?H)?(?:(\\d+)(?:[.,](\\d{1,9}))?M)?(?:(\\d+)(?:[.,](\\d{1,9}))?S)?)?");function eN(a){let b,c,d=eJ.exec(a);return d?(c="Z"===((b=d[12])||"").toUpperCase(),{year:eS(d),month:parseInt(d[5]),day:parseInt(d[6]),...eR(d,7),...eT(d[19]),fe:!!d[7],F:c,offset:c?void 0:b}):void 0}function eO(a){let b=eH.exec(a);if(b)return{year:eS(b),month:parseInt(b[4]),day:1,...eT(b[5])}}function eP(a){let b=eI.exec(a);return b?{year:1972,month:parseInt(b[1]),day:parseInt(b[2]),...eT(b[3])}:void 0}function eQ(a){let b=eK.exec(a);if(b)return b[6]&&dE(b[6]),b}function eR(a,b){let c=R(a[b+3]);return{...a0(P(a[b+4]||""))[0],hour:R(a[b]),minute:R(a[b+2]),second:60===c?59:c}}function eS(a){let b=Q(a[1]),c=parseInt(a[2]||a[3]);return b<0&&!c&&y(w(-0)),b*c}function eT(a){let b,c,d=[];return a.replace(eL,(a,e,f)=>{let g=!!e,[h,i]=f.split("=").reverse();return i?"u-ca"===i?(d.push(h.toLowerCase()),b||=g):(g||/[A-Z]/.test(i))&&y(w(a)):(c&&y(w(a)),c=h),""}),d.length>1&&b&&y(w(a)),{timeZoneId:c,calendarId:d[0]||"iso8601"}}function eU(a,b,c){let d=Object.assign(Object.create(null),b);return eV(d,c,aB),dw(a)&&(eV(d,c,aA),a&&a.le&&eV(d,c,aC,az)),d}function eV(a,b,c,d){let e=0,f=[];for(let a of c)void 0===b[a]?f.push(a):e=1;if(Object.assign(a,b),e)for(let b of d||f)delete a[b]}function eW(a,b,c){let[d,e]=br(a,b,c);return af(d,e)}function eX(a){return cq(cG(a),a.calendar)}function eY(a){return cr(cG(a),a.calendar)}function eZ(a,b,c){let d=dx(a,aS,aT),e=eU(a,b,c);return dN(a,e=dL(e,d,dG,[]))}function e$(a){return a.timeZone="UTC",["full","long"].includes(a.timeStyle)&&(a.timeStyle="medium"),a}function e_(a,b,c){let d=a.resolvedOptions().calendar;(c||void 0!==b.calendar)&&ac(b.calendar)!==d&&y("Mismatching Calendars")}function e0(a,b,c,d,e){let f=new Set(a),g=new Set(b),h=new Set(c);return(a,b)=>{let c=((a,b,c,d)=>{let e={dateStyle:void 0,timeStyle:void 0,me:{},pe:{},xe:{},oe:0,ue:0};for(let f of Object.keys(a)){let g=a[f];void 0===g||d.has(f)||(b.has(f)?"dateStyle"===f?e.dateStyle=g:"timeStyle"===f?e.timeStyle=g:e.me[f]=g:"era"===f?e.pe[f]=g:c.has(f)?"dateStyle"===f||"timeStyle"===f?e.ue=1:e.oe=1:e.xe[f]=g)}return e})(a,f,g,h),i=void 0!==c.dateStyle,j=void 0!==c.timeStyle,k=i||j,l=Object.keys(c.me).length>0,m=c.oe||c.ue,n=l||i||j,o=Object.keys(c.pe).length>0,p=l||o||c.oe;(!b&&m||b&&m&&!n||k&&p)&&z("Invalid formatting options");let q={};return k||n||Object.assign(q,d),Object.assign(q,c.me,c.pe,c.xe),i&&(e?Object.assign(q,e[c.dateStyle]):q.dateStyle=c.dateStyle),j&&(q.timeStyle=c.timeStyle),q}}let e1={year:"numeric",month:"numeric",day:"numeric"},e2={hour:"numeric",minute:"numeric",second:"numeric"},e3=Object.assign({},e1,e2),e4=Object.assign({},e3,{timeZoneName:"short"}),e5=["weekday","year","month","day","dateStyle"],e6=["dayPeriod","hour","minute","second","fractionalSecondDigits","timeStyle"],e7=e5.concat(e6),e8=["weekday","day"].concat(e6),e9=["weekday","year"].concat(e6),fa=e0(e7,[],[],e3),fb=e0(e7,[],[],e4),fc=e0(e7,[],["timeZoneName"],e3),fd=e0(e5,e6,["timeZoneName"],e1),fe=e0(e6,e5,["timeZoneName","era"],e2),ff=e0(["year","month","dateStyle"],e8,["timeZoneName"],{year:"numeric",month:"numeric"},{full:{year:"numeric",month:"long"},long:{year:"numeric",month:"long"},medium:{year:"numeric",month:"short"},short:{year:"2-digit",month:"numeric"}}),fg=e0(["month","day","dateStyle"],e9,["timeZoneName","era"],{month:"numeric",day:"numeric"},{full:{month:"long",day:"numeric"},long:{month:"long",day:"numeric"},medium:{month:"short",day:"numeric"},short:{month:"numeric",day:"numeric"}});function fh(a){let b=fi(),c=a.C(b);return a9(b+BigInt(c))}function fi(){return BigInt(Date.now())*am}function fj(){return new dU().resolvedOptions().timeZone}let fk="PlainYearMonth",fl="PlainMonthDay",fm="PlainDate",fn="PlainDateTime",fo="PlainTime",fp="ZonedDateTime",fq="Instant",fr="Duration";function fs(a,b,c,...d){for(let e of(Object.defineProperties(b,D({name:a},1)),Object.defineProperties(b.prototype,E("Temporal."+a)),d))!function(a,b,c){Object.defineProperties(a,F(a=>({get(){return a(b(this))},configurable:1}),c))}(b.prototype,c,e);return b}let ft="noop"===L.name?a=>{Object.defineProperty(a,"_str_",{value:a.toJSON()})}:L;function fu(){z("Invalid calling context")}function fv(){z("Cannot use valueOf")}let fw={era:a=>bs(a.calendar,a).era,eraYear:a=>bs(a.calendar,a).eraYear,year:a=>bq(a.calendar,a).year,month:a=>bq(a.calendar,a).month,monthCode:a=>bw(a.calendar,a),day:a=>bq(a.calendar,a).day},fx={daysInMonth:a=>bz(a.calendar,a),daysInYear:a=>bA(a.calendar,a),monthsInYear:a=>by(a.calendar,a),inLeapYear:a=>bx(a.calendar,a)},fy={dayOfWeek:a=>bi(a),dayOfYear:a=>(function(a,b){if(!a)return bj(b);let{year:c}=bq(a,b),d=bt(a,c,1,1);return a7(b)-a7(d)+1})(a.calendar,a),weekOfYear:a=>{var b;return b=a.calendar,void 0===b?bk(a).weekOfYear:void 0},yearOfWeek:a=>{var b;return b=a.calendar,void 0===b?bk(a).yearOfWeek:void 0},daysInWeek:()=>7,daysInMonth:a=>bz(a.calendar,a),daysInYear:a=>bA(a.calendar,a),monthsInYear:a=>by(a.calendar,a),inLeapYear:a=>bx(a.calendar,a)};function fz(a){return H(Object.keys(a))}function fA(a){let b=a.ve||0;return{l:a.l,ge:1972+b,le:a.le,ie:a=>({...a,year:a.year+b}),je:(a,c,d)=>bd(a-b,c,d),se:(a,c,d)=>864e5*a8(a-b,c,d),O:(a,b)=>[b,0],v(a,c){let d=bc(a,c);return d&&{year:d.year+b,month:d.month}},u:a=>bg(a-b),k:()=>12,p:(a,c)=>be(a-b,c),j:a=>bf(a-b),q(){},h:c=>a.h?.(c,c.year+b)||{},N(a,c,d){let e=bh(a-b,c,d);return{year:e.year+b,month:e.month}},ne:(a,c,d,e)=>{var f;return f=a-b,12*(d-b-f)+e-c}}}function fB(a){let b,c=new dU("en-u-hc-h23",{calendar:a,timeZone:"UTC",era:"short",year:"numeric",month:"short",day:"numeric"});function d(a){var b,d;return{...{era:void 0,eraYear:void 0,year:parseInt((d=b=dV(c,a)).relatedYear||d.year)},month:0,Fe:b.month,day:parseInt(b.day)}}let e=(b=d(0).year-1970,C(function(a){let c=864e5*a8(a-b),e,f=0,g=[],h=[];do c+=3456e7;while((e=d(c)).year<=a)do c+=(1-e.day)*864e5,e.year===a&&(g.push(c),h.push(e.Fe)),c-=864e5,(++f>500||c<-864e13)&&y();while((e=d(c)).year>=a)return{$:g.reverse(),we:h.reverse()}}));return{he:C(a=>{let b=a6(a),c=d(b);return{...c,month:function(a,b,c){let{$:d}=a(b);for(let a=d.length-1;a>=0;a--)if(c>=d[a])return a+1;y()}(e,c.year,b)}},WeakMap),K:e}}function fC(a,b,c,d){return function(a,b=0,c=0){let[d,e]=Y(a,864e5);return{...ba(d),...a2(e,b,c)}}(fD(a,b,c,d))}function fD(a,b,c=1,d=1){return a.K(b).$[c-1]+(d-1)*864e5}function fE(a,b,c,d){let e=fF(a,b,c);return[ah(d,e),e===d]}function fF(a,b,c){if(void 0===b)return;let d=a.K(c).we;if(d.length<=12)return;if(b<0)return-b;for(let a=1;a<d.length;a++)if(d[a]===d[a-1])return a+1;for(let a=0;a<d.length;a++)if(/bis$/i.test(d[a]))return a+1;let e=a.K(c-1).we;for(let a=0;a<d.length;a++)if(d[a]!==e[a])return a+1}function fG(a,b,c){if(void 0!==b)return fJ(a,c)>12;let d=fH(a,c);return d>fH(a,c-1)||d>fH(a,c+1)}function fH(a,b){return bb(fD(a,b),fD(a,b+1))}function fI(a,b,c){let{$:d}=a.K(b),e=c+1,f=d;return e>d.length&&(e=1,f=a.K(b+1).$),bb(d[c-1],f[e-1])}function fJ(a,b){return a.K(b).$.length}function fK(a,b){let c=a.he(b);return{era:c.era,eraYear:c.eraYear}}function fL(a,b,c,d,e,f){let g=c?.(d,e,f)||1972,{year:h,month:i,day:j}=a.he({year:g,month:12,day:31}),k=fF(a,b,h),l=ah(i,k),m=i===k;1===(U(d,l)||U(Number(e),Number(m))||U(f,j))&&h--;for(let c=0;c<100;c++){let g=h-c,i=fF(a,b,g),j=ag(d,e,i);if(e===(j===i)&&f<=fI(a,g,j))return{year:g,month:j}}}function fM(a,b,c,d){if(d)if(Number.isSafeInteger(c+=d)||y("Out-of-bounds date"),d<0)for(;c<1;)c+=fJ(a,--b);else{let d;for(;c>(d=fJ(a,b));)c-=d,b++}return{year:b,month:c}}function fN(a){let b=a.J(2441683),c=C(b=>a.J(a7(b)+2440588),WeakMap);function d(b,c){let d=a.q?.(b);return[ah(c,d),c===d]}return{l:a.l,m:a.m,Z:a.Z,X:a.X,ge:a.ge,te:a.te,ke:a.ke,ie:c,je:(b,c,d)=>ba(a.L(b,c,d)-2440588),se:(b,c=1,d=1)=>(a.L(b,c,d)-2440588)*864e5,O:(b,c)=>(a.O||d)(b,c),v:(c,e,f)=>a.v?.(c,e,f)||((c,e,f)=>{e=!!e;let g=a.ge||b.year,[h,i]=d(b.year,b.month);1===(U(c,h)||U(Number(e),Number(i))||U(f,b.day))&&g--;for(let b=0;b<100;b++)for(let d of[g-b,g+b]){let b=a.q?.(d),g=ag(c,e,b);if(g<=a.k(d)&&e===(g===b)&&f<=a.p(d,g))return{year:d,month:g}}})(c,e,f),u:a.u,k:a.k,p:a.p,j:a.j,q:a.q||L,h(b){let d=c(b);return a.h?a.h(d):{era:d.era,eraYear:d.eraYear}},N:(b,c,d)=>((a,b,c,d)=>{if(d)if(Number.isSafeInteger(c+=d)||y("Out-of-bounds date"),d<0)for(;c<1;)c+=a(--b);else{let d;for(;c>(d=a(b));)c-=d,b++}return{year:b,month:c}})(a.k,b,c,d),ne:(b,c,d,e)=>(function a(b,c,d,e,f){let g=U(c,e)||U(d,f);if(!g)return 0;if(c===e)return f-d;if(g<0){let a=b(c)-d+f;for(let d=c+1;d<e;d++)a+=b(d);return a}return-a(b,e,f,c,d)})(a.k,b,c,d,e)}}fz(fx),fz(fy);let fO={be:0},fP={m:13,Z:{1:0,2:29,8:29,9:29,10:29,11:29,12:0},X:30,Ce(a,b,c){if(b)switch(a){case 1:return 1651;case 2:return c<30?1947:1765;case 3:return c<30?1966:1955;case 4:return c<30?1963:1944;case 5:return c<30?1971:1952;case 6:return c<30?1960:1941;case 7:return c<30?1968:1938;case 8:return c<30?1957:1718;case 9:return 2014;case 10:return 1984;case 11:return c<29?2033:2034;case 12:return 1890}return 1972}};function fQ(a){let b;return b=fB(a),{m:fP.m,Z:fP.Z,X:fP.X,ie:b.he,je:K(fC,b),se:K(fD,b),O:K(fE,b,fP.m),v:K(fL,b,fP.m,fP.Ce),u:K(fG,b,fP.m),k:K(fJ,b),p:K(fI,b),j:K(fH,b),q:K(fF,b,fP.m),h:K(fK,b),N:K(fM,b),ne:K(function a(b,c,d,e,f){let g=U(c,e)||U(d,f);if(!g)return 0;if(c===e)return f-d;if(g<0){let a=fJ(b,c)-d+f;for(let d=c+1;d<e;d++)a+=fJ(b,d);return a}return-a(b,e,f,c,d)},b)}}let fR={am:0},fS={am:0,aa:0},fT={aa:0};function fU(a,b,c=0,d=0){return fN({l:b,te:(a,b,c)=>"aa"===b&&d?a-5500:dB(a,c),ke:(a,b,c)=>x(c,1,b||13!==a?30:6),J(b){let d,e,[f,g,h]=(d=Math.floor((4*(b-a)+3)/1461),e=1+Math.floor((b-fV(a,d,1,1))/30),[d,e,b+1-fV(a,d,e,1)]);return{year:f+c,month:g,day:h}},L:(b,d,e)=>fV(a,b-c,d,e),p:(a,b)=>{let d;return d=a-c,b%13==0?fW(d)+5:30},j:a=>365+fW(a-c),k:()=>13,u(a){return this.j(a)>365},h:({year:a})=>c?{era:"aa",eraYear:a}:d&&a<=0?{era:"aa",eraYear:a+5500}:{era:"am",eraYear:a}})}function fV(a,b,c,d){return a+365*b+Math.floor(b/4)+30*(c-1)+d-1}function fW(a){return Math.floor((a%4+4)%4/3)}let fX={am:0};function fY(a){return 7>((7*a+1)%19+19)%19}function fZ(a){let b=Math.floor((235*a-234)/19),c=29*b+Math.floor((12084+13753*b)/25920);return 3>(3*(c+1)%7+7)%7&&(c+=1),c}function f$(a){let b,c;return fZ(a)+(b=fZ(a-1),c=fZ(a),fZ(a+1)-c==356?2:+(c-b==382))}function f_(a){return f$(a+1)-f$(a)}function f0(a,b){let c,d=b>=6&&!fY(a)?b+1:b;if(4===d||7===d||9===d||11===d||13===d)return 29;let e=((c=f_(a))>380&&(c-=30),353===c?0:354===c?1:2);return 2===d?2===e?30:29:3===d?0===e?29:30:6===d?30*!!fY(a):30}let f1={shaka:0},f2=[1392,1390,1391,1392,1391,1392,1389,1392,1392,1390,1391,1390];function f3(a,b,c){return fN({l:{bh:-1,ah:0},J:a,L:b,p:(a,b)=>c&&f7(a)?fI(c,a,b):29+b%2+(12===b&&f6(a)?1:0),j:a=>c&&f7(a)?fH(c,a):f6(a)?355:354,k:()=>12,u(a){return this.j(a)>354},v(a,b,d){let e=c&&!b&&30===d&&f2[a-1];return c&&e?{year:e,month:a}:void 0},h:({year:a})=>a<1?{era:"bh",eraYear:1-a}:{era:"ah",eraYear:a}})}function f4(a,b,c,d){return d+Math.ceil(29.5*(c-1))+354*(b-1)+Math.floor((3+11*b)/30)+a-1}function f5(a,b){let c=Math.floor((30*(b-a)+10646)/10631),d=Math.min(12,Math.ceil((b-(29+f4(a,c,1,1)))/29.5)+1);return{year:c,month:d,day:b-f4(a,c,d,1)+1}}function f6(a){return 11>((14+11*a)%30+30)%30}function f7(a){return a>=1300&&a<=1600}function f8(a,b){let c=b-1948440;if(c<460322||c>=566987)return f5(1948440,b);let{year:d,month:e,day:f}=a.he(ba(b-2440588));return{year:d,month:e,day:f}}function f9(a,b,c,d){return f7(b)?fD(a,b,c,d)/864e5+2440588:f4(1948440,b,c,d)}let ga=Object.assign({},aa,{meiji:1867,taisho:1911,showa:1925,heisei:1988,reiwa:2018});function gb(a){let b=a7(a),c=b>=18017?"reiwa":b>=6947?"heisei":b>=-15713?"showa":b>=-20974?"taisho":b>=-35428?"meiji":void 0;return c?{era:c,eraYear:a.year-ga[c]}:bm(a)}let gc={ap:0},gd=[0,31,62,93,124,155,186,216,246,276,306,336];function ge(a){return 8>((25*a+11)%33+33)%33}let gf={broc:-1,roc:0},gg=new Map([["buddhist",()=>fA({ve:543,l:fO,h:(a,b)=>({era:"be",eraYear:b})})],["chinese",fQ],["coptic",()=>fU(1824665,fR)],["dangi",fQ],["ethiopic",()=>fU(1723856,fS,0,1)],["ethioaa",()=>fU(1723856,fT,5500)],["hebrew",()=>fN({l:fX,m:-6,J(a){let b=a-347997,c=Math.floor((25920*b/765433*19+234)/235)+1,d=f$(c),e=Math.floor(b-d);for(;e<1;)e=Math.floor(b-(d=f$(--c)));let f=1,g=0;for(;g<e;)g+=f0(c,f),f++;return g-=f0(c,--f),{year:c,month:f,day:e-g}},L(a,b,c){let d=f$(a);for(let c=1;c<b;c++)d+=f0(a,c);return d+c+347997},p:f0,j:f_,k:a=>fY(a)?13:12,u:fY,q:a=>fY(a)?6:void 0,O:(a,b)=>fY(a)&&6===b?[5,1]:[b-(fY(a)&&b>6?1:0),0],v:(a,b,c)=>b&&5===a&&c<=30?{year:5730,month:6}:void 0,h:({year:a})=>({era:"am",eraYear:a})})],["indian",function(){return fN({l:f1,J(a){let b=ba(a-2440588),c=b.year-78,d=a-(a8(b.year,1,1)+2440588),e;if(d<80?(c--,d+=(e=bg(b.year-1)?31:30)+155+90+10):(e=bg(b.year)?31:30,d-=80),d<e)return{year:c,month:1,day:d+1};let f=d-e;return f<155?{year:c,month:Math.floor(f/31)+2,day:f%31+1}:{year:c,month:Math.floor((f-=155)/30)+7,day:f%30+1}},L(a,b,c){let d=a+78,e,f;return bg(d)?(e=31,f=a8(d,3,21)+2440588):(e=30,f=a8(d,3,22)+2440588),1===b||(f+=e+31*Math.min(b-2,5),b>=8&&(f+=30*(b-7))),f+c-1},p:(a,b)=>1===b&&bg(a+78)||b>=2&&b<=6?31:30,j:a=>bg(a+78)?366:365,k:()=>12,u(a){return this.j(a)>365},h:({year:a})=>({era:"shaka",eraYear:a})})}],["japanese",()=>fA({l:ga,le:1,h:gb})],["islamic-civil",()=>f3(K(f5,1948440),K(f4,1948440))],["islamic-tbla",()=>f3(K(f5,1948439),K(f4,1948439))],["islamic-umalqura",a=>{let b=fB(a);return f3(K(f8,b),K(f9,b),b)}],["persian",()=>fN({l:gc,J(a){let b=a-1948320,c=1+Math.floor((33*b+3)/12053),d=b-(365*(c-1)+Math.floor((8*c+21)/33)),e=Math.floor(d<216?d/31:(d-6)/30);return{year:c,month:e+1,day:d-gd[e]+1}},L:(a,b,c)=>1948319+365*(a-1)+Math.floor((8*a+21)/33)+gd[b-1]+c,p:(a,b)=>b<=6?31:b<=11||ge(a)?30:29,j:a=>ge(a)?366:365,k:()=>12,u:ge,h:({year:a})=>({era:"ap",eraYear:a})})],["roc",()=>fA({ve:-1911,l:gf,h:(a,b)=>b<1?{era:"broc",eraYear:1-b}:{era:"roc",eraYear:b}})]]),gh={islamic:1,"islamic-rgsa":1},gi={"ethiopic-amete-alem":"ethioaa",islamicc:"islamic-civil"},gj=C((a,b)=>{let c=b(a);return c.id=a,c});function gk(a){var b,c;let d,e,f,g=bL(a).toLowerCase();return"iso8601"===g?void 0:"gregory"===g?0:((f=(gh[c=b=g]&&y(k("Calendar",c)),d=gi[c]||c,(e=gg.get(d))&&[d,e]))||y(k("Calendar",b)),gj(...f))}function gl(a="iso8601"){return gk(a)}let gm=new WeakMap,gn=fs(fp,class{constructor(a,b,c){gs(this,cp(cm(bP(a)),en(ek(bL(b)).id),gl(c)))}static from(a,b){return go(gr(a,b))}static compare(a,b){return ds(gr(a),gr(b))}get calendarId(){return ac(gp(this).calendar)}get timeZoneId(){return gp(this).timeZone.id}get epochMilliseconds(){return ct(gp(this))}get epochNanoseconds(){return cu(gp(this))}get offset(){return ed(cG(gp(this)).offsetNanoseconds)}get offsetNanoseconds(){return cG(gp(this)).offsetNanoseconds}get hoursInDay(){return function(a){let{timeZone:b}=a,c=cc(cG(a),aU),d=cc(cR(c,1),aU),e=cJ(b,c);return ar(cJ(b,d)-e,36e11)}(gp(this))}with(a,b){return go(function(a,b,c){let{calendar:d,timeZone:e}=a,f=dx(d,aO,aP),g=cG(a),{year:h,month:i,day:j}=bq(d,g),k={year:h,monthCode:eW(d,h,i),day:j,hour:g.hour,minute:g.minute,second:g.second,millisecond:g.millisecond,microsecond:g.microsecond,nanosecond:g.nanosecond,offset:g.offsetNanoseconds},l=dL(b,f,dK),m=eU(d,k,l),n={...k,...l},[o,p,q,r]=dO(d,m,()=>ce(c,2));return cp(cH(e,cc(o,aX(n,p)),n.offset,q,r),e,d)}(gp(this),gP(a),b))}withCalendar(a){return go({...gp(this),calendar:hb(a)})}withTimeZone(a){return go({...gp(this),timeZone:en(gt(a))})}withPlainTime(a){return go(function(a,b){let{timeZone:c}=a,d=cG(a),{offsetNanoseconds:e}=d,f=b||aU;return cp(b?cH(c,cc(d,f),e,2):cJ(c,cc(d,f)),c,a.calendar)}(gp(this),gV(a)))}add(a,b){return go(cM(gp(this),hg(a),b))}subtract(a,b){return go(cM(gp(this),dg(hg(a)),b))}until(a,b){let c=gp(this),d=gr(a);return he(cs(cX(0,cV(c.calendar,d.calendar),c,d,b)))}since(a,b){let c=gp(this),d=gr(a);return he(cs(cX(1,cV(c.calendar,d.calendar),c,d,b)))}round(a){let b=gp(this),[c,d,e]=cb(a);return go(function(a,b,c,d){var e,f,g;let{epochNanoseconds:h}=a,{timeZone:i,calendar:j}=a;if(0===b&&1===c)return{epochNanoseconds:h,timeZone:i,calendar:j};if(6===b){let b=cc(cG(a),aU),c=cc(cR(b,1),aU),f=cJ(i,b),g=cJ(i,c);e=cx(h,f,g),h=bT[d](e)?g:f}else{let e=cG(a),j=e.offsetNanoseconds;h=cH(i,cy(e,(f=b,g=c,ak[f]*g),d),j,2,0,1)}return{epochNanoseconds:h,timeZone:i,calendar:j}}(b,c,d,e))}startOfDay(){return go(function(a){let{timeZone:b,calendar:c}=a;return cp(cJ(b,cc(cG(a),aU)),b,c)}(gp(this)))}equals(a){var b,c;return!ds(b=gp(this),c=gr(a))&&b.timeZone.o===c.timeZone.o&&b.calendar===c.calendar}toInstant(){return gw(co(gp(this).epochNanoseconds))}toPlainDateTime(){return gZ(eX(gp(this)))}toPlainDate(){return g4(eY(gp(this)))}toPlainTime(){return gS(I(as,cG(gp(this))))}toLocaleString(a,b={}){var c,d;let e=gp(this),f=new dU(a,(c=fb(b),d=e.timeZone.id,void 0!==c.timeZone&&z("Cannot specify TimeZone"),c.timeZone=d,c));return e_(f,e),f.format(ct(e))}toString(a){return d$(gp(this),a)}toJSON(){return d$(gp(this))}getTimeZoneTransition(a){var b,c;let d,e=gp(this),f=(b=e,c=a,b.timeZone.U(b.epochNanoseconds,((d=b6(bR(c,"direction"),0))||y(k("direction",d)),d)));return f?go({...e,epochNanoseconds:f}):null}valueOf(){return fv()}},function(a){let b=gp(a);return{...cG(b),calendar:b.calendar}},fw,fy,at);function go(a){return gs(Object.create(gn.prototype),a)}function gp(a){return gq(a)||fu()}function gq(a){return gm.get(a)}function gr(a,b){let c;if(p(a)){let c=gq(a);return c?(ce(b),c):function(a,b,c,d){let e=dL(c,dx(b,aQ,aR),dK,ay,0),f=a(e.timeZone),[g,h,i,j]=dO(b,e,()=>ce(d)),k=dC(e,h),l=en(f);return cp(cH(l,cc(g,k),e.offset,i,j),l,b)}(gt,g9(a),a,b)}return(c=eN(bL(a)))&&c.timeZoneId||ev(a),eB(c,gk,b)}function gs(a,b){return gm.set(a,b),ft(a),a}function gt(a){var b;let c;if(p(a)){let b=gq(a);return b||z(k("TimeZone",a)),b.timeZone.id}return ek((c=eN(b=bL(a)))&&(c.timeZoneId||c.F&&"UTC"||c.offset)||b).id}let gu=new WeakMap,gv=fs(fq,class{constructor(a){gA(this,co(cm(bP(a))))}static from(a){return gw(gy(a))}static fromEpochMilliseconds(a){return gw(co(cm(BigInt(bQ(a))*am)))}static fromEpochNanoseconds(a){return gw(co(cm(bP(a))))}static compare(a,b){return dr(gy(a),gy(b))}get epochMilliseconds(){return ct(gx(this))}get epochNanoseconds(){return cu(gx(this))}add(a){return gw(co(cL(gx(this).epochNanoseconds,hg(a))))}subtract(a){return gw(co(cL(gx(this).epochNanoseconds,dg(hg(a)))))}until(a,b){return he(cW(0,gx(this),gy(a),b))}since(a,b){return he(cW(1,gx(this),gy(a),b))}round(a){let b=gx(this),[c,d,e]=cb(a,5,1);return gw(co(cE(b.epochNanoseconds,cB(c,d),e)))}equals(a){return!dr(gx(this),gy(a))}toZonedDateTimeISO(a){var b,c;return go((b=gx(this),c=en(gt(a)),cp(b.epochNanoseconds,c,void 0)))}toLocaleString(a,b={}){let c=gx(this);return new dU(a,fa(b)).format(ct(c))}toString(a){return dZ(gt,gx(this),a)}toJSON(){return dZ(gt,gx(this))}valueOf(){return fv()}});function gw(a){return gA(Object.create(gv.prototype),a)}function gx(a){var b;return b=a,gu.get(b)||fu()}function gy(a){var b;let c,d;if(p(a)){let b=gu.get(a);if(b)return b;let c=gq(a);if(c)return co(c.epochNanoseconds)}return(c=eN(b=bO(b=a)))||ev(b),c.F?d=0:c.offset?d=dE(c.offset):ev(b),c.timeZoneId&&dF(c.timeZoneId,1),bn(c),co(cn(c,d))}let{toTemporalInstant:gz}={toTemporalInstant(){return gw(co(BigInt(bM(Date.prototype.valueOf.call(this)))*am))}};function gA(a,b){return gu.set(a,b),ft(a),a}let gB=new WeakMap,gC=fs(fl,class{constructor(a,b,c,d){let e=n(a),f=n(b),g=gl(c);gH(this,cr(cj(bo({year:n(d??1972),month:e,day:f})),g))}static from(a,b){return gD(gG(a,b))}get calendarId(){return ac(gE(this).calendar)}with(a,b){return gD(function(a,b,c){let{calendar:d}=a,e=dx(d,aK,aL),{year:f,month:g,day:h}=bq(d,a);return dT(d,eU(d,{monthCode:eW(d,f,g),day:h},dL(b,e,dG)),c)}(gE(this),gP(a),b))}equals(a){var b,c;return!du(b=gE(this),c=gG(a))&&b.calendar===c.calendar}toPlainDate(a){var b;let c;return g4((b=gE(this).calendar,c=dx(b,au,aE),eZ(b,I(aJ,this),dL(q(a),c,dG,[]))))}toLocaleString(a,b={}){let c=gE(this),d=new dU(a,e$(fg(b)));return e_(d,c,1),d.format(a6(c))}toString(a){return d2(gE(this),a)}toJSON(){return d2(gE(this))}valueOf(){return fv()}},gE,{monthCode:a=>bw(a.calendar,a),day:a=>bq(a.calendar,a).day});function gD(a){return gH(Object.create(gC.prototype),a)}function gE(a){return gF(a)||fu()}function gF(a){return gB.get(a)}function gG(a,b){if(p(a)){var c,d;let e,f=gF(a);if(f)return cd(b),f;let g=ha(a);return c=void 0===g?void 0:g,d=void 0===g,e=dL(a,dx(c,aK,aL),dG,av,0),d&&void 0!==e.month&&void 0===e.monthCode&&void 0===e.year&&(e.year=1972),dT(c,e,b)}let e=function(a,b){let c,d=eP(bL(a));if(d)return ew(d),cr(bo(d),b(d.calendarId));let e=ey(ex(a),eA,b),{calendar:f}=e,{year:g,month:h,day:i}=bq(f,e),[j,k]=br(f,g,h),{year:l,month:m}=((c=f?f.v(j,k,i):bc(j,k))||y("Cannot guess year"),c);return cr(cj(bt(f,l,m,i)),f)}(a,gk);return cd(b),e}function gH(a,b){return gB.set(a,b),ft(a),a}let gI=new WeakMap,gJ=fs(fk,class{constructor(a,b,c,d){let e=n(a),f=n(b),g=gl(c);gO(this,cr(ci(bo({year:e,month:f,day:n(d??1)})),g))}static from(a,b){return gK(gN(a,b))}static compare(a,b){return du(gN(a),gN(b))}get calendarId(){return ac(gL(this).calendar)}with(a,b){return gK(function(a,b,c){let{calendar:d}=a,e=dx(d,aF,aG),{year:f,month:g}=bq(d,a);return dS(d,eU(d,{year:f,monthCode:eW(d,f,g)},dL(b,e,dG)),c)}(gL(this),gP(a),b))}add(a,b){let c=gL(this);return gK(cr(cK(0,c.calendar,c,hg(a),b),c.calendar))}subtract(a,b){let c=gL(this);return gK(cr(cK(1,c.calendar,c,hg(a),b),c.calendar))}until(a,b){let c=gL(this),d=gN(a);return he(c$(0,cV(c.calendar,d.calendar),c,d,b))}since(a,b){let c=gL(this),d=gN(a);return he(c$(1,cV(c.calendar,d.calendar),c,d,b))}equals(a){var b,c;return!du(b=gL(this),c=gN(a))&&b.calendar===c.calendar}toPlainDate(a){var b;return g4((b=gL(this).calendar,eZ(b,I(dx(b,aH,aI),this),dL(q(a),av,dG,[]))))}toLocaleString(a,b={}){let c=gL(this),d=new dU(a,e$(ff(b)));return e_(d,c,1),d.format(a6(c))}toString(a){return d1(gL(this),a)}toJSON(){return d1(gL(this))}valueOf(){return fv()}},gL,{era:a=>bs(a.calendar,a).era,eraYear:a=>bs(a.calendar,a).eraYear,year:a=>bq(a.calendar,a).year,month:a=>bq(a.calendar,a).month,monthCode:a=>bw(a.calendar,a)},fx);function gK(a){return gO(Object.create(gJ.prototype),a)}function gL(a){return gM(a)||fu()}function gM(a){return gI.get(a)}function gN(a,b){if(p(a)){var c;let d=gM(a);return d?(cd(b),d):(c=g9(a),dS(c,dL(a,dx(c,aF,aG),dG,void 0),b))}let d=function(a,b){let c=eO(bL(a));if(c)return ew(c),cr(ci(bo(c)),b(c.calendarId));let d=ey(ex(a),ez,b),{calendar:e}=d;return cr(cP(e,d),e)}(a,gk);return cd(b),d}function gO(a,b){return gI.set(a,b),ft(a),a}function gP(a){return(function(a){var b,c;if(!p(a))return;let d=gu.get(a);return d?[fq,d]:(d=gq(a))?[fp,d]:(d=g_(a))?[fn,d]:(d=g6(a))?[fm,d]:(b=a,d=gQ.get(b))?[fo,d]:(d=gM(a))?[fk,d]:(d=gF(a))?[fl,d]:(c=a,d=hc.get(c))?[fr,d]:void 0}(a)||void 0!==a.calendar||void 0!==a.timeZone)&&z("Invalid bag"),a}let gQ=new WeakMap,gR=fs(fo,class{constructor(a=0,b=0,c=0,d=0,e=0,f=0){gW(this,aV(F(n,{hour:a,minute:b,second:c,millisecond:d,microsecond:e,nanosecond:f})))}static from(a,b){return gS(gU(a,b))}static compare(a,b){return dv(gU(a),gU(b))}with(a,b){var c,d;return gS((c=gT(this),d=gP(a),dC({...I(aD,c),...dL(d,aD,dH)},cd(b))))}add(a){return gS(cQ(gT(this),hg(a))[0])}subtract(a){return gS(cQ(gT(this),dg(hg(a)))[0])}until(a,b){return he(c0(0,gT(this),gU(a),b))}since(a,b){return he(c0(1,gT(this),gU(a),b))}round(a){let b=gT(this),[c,d,e]=cb(a,5);return gS(cz(b,ak[c]*d,e)[0])}equals(a){return!dv(gT(this),gU(a))}toLocaleString(a,b={}){let c=gT(this);return new dU(a,e$(fe(b))).format(aZ(c))}toString(a){return d4(gT(this),a)}toJSON(){return d4(gT(this))}valueOf(){return fv()}},gT,at);function gS(a){return gW(Object.create(gR.prototype),a)}function gT(a){var b;return b=a,gQ.get(b)||fu()}function gU(a,b){var c,d,e;let f,g,h;if(p(a)){let c=gQ.get(a);if(c)return cd(b),c;let d=g_(a);if(d)return cd(b),I(as,d);let e=gq(a);return e?(cd(b),I(as,cG(e))):dC(dL(a,aD,dH,[],1),cd(b))}let i=((g=(f=eQ(c=bL(c=a)))?(eT(f[13]),eR(f,1)):void 0)||((g=eN(c))?(g.fe||ev(c),g.F&&y(w("Z")),ew(g)):ev(c)),(h=eO(c))&&J(aw,d=h,bp(d))&&ev(c),(h=eP(c))&&J(aw,e=h,bp(e))&&ev(c),I(as,aV(g)));return cd(b),i}function gV(a){return void 0===a?void 0:gU(a)}function gW(a,b){return gQ.set(a,b),ft(a),a}let gX=new WeakMap,gY=fs(fn,class{constructor(a,b,c,d=0,e=0,f=0,g=0,h=0,i=0,j){g1(this,cq(ck(bn(F(n,{year:a,month:b,day:c,hour:d,minute:e,second:f,millisecond:g,microsecond:h,nanosecond:i}))),gl(j)))}static from(a,b){return gZ(g0(a,b))}static compare(a,b){return dt(g0(a),g0(b))}get calendarId(){return ac(g$(this).calendar)}with(a,b){return gZ(function(a,b,c){let{calendar:d}=a,e=dx(d,aM,aN),{year:f,month:g,day:h}=bq(d,a),i={year:f,monthCode:eW(d,f,g),day:h,hour:a.hour,minute:a.minute,second:a.second,millisecond:a.millisecond,microsecond:a.microsecond,nanosecond:a.nanosecond},j=dL(b,e,dJ),k=eU(d,i,j),l={...i,...j},[m,n]=dO(d,k,()=>[cd(c)]);return dM(m,aX(l,n),d)}(g$(this),gP(a),b))}withCalendar(a){return gZ(cq(g$(this),hb(a)))}withPlainTime(a){let b=g$(this);return gZ(dM(b,gV(a),b.calendar))}add(a,b){let c=g$(this);return gZ(cq(cN(c.calendar,c,hg(a),b),c.calendar))}subtract(a,b){let c=g$(this);return gZ(cq(cN(c.calendar,c,dg(hg(a)),b),c.calendar))}until(a,b){let c=g$(this),d=g0(a);return he(cY(0,cV(c.calendar,d.calendar),c,d,b))}since(a,b){let c=g$(this),d=g0(a);return he(cY(1,cV(c.calendar,d.calendar),c,d,b))}round(a){let b=g$(this),[c,d,e]=cb(a);return gZ(cq(cy(b,ak[c]*d,e),b.calendar))}equals(a){var b,c;return!dt(b=g$(this),c=g0(a))&&b.calendar===c.calendar}toZonedDateTime(a,b){var c,d;return go((c=g$(this),d=en(gt(a)),cp(cm(cI(d,c,b0(l(b)))),d,c.calendar)))}toPlainDate(){let a=g$(this);return g4(cr(a,a.calendar))}toPlainTime(){return gS(I(as,g$(this)))}toLocaleString(a,b={}){let c=g$(this),d=new dU(a,e$(fc(b)));return e_(d,c),d.format(a6(c)+aZ(c))}toString(a){return d_(g$(this),a)}toJSON(){return d_(g$(this))}valueOf(){return fv()}},g$,fw,fy,at);function gZ(a){return g1(Object.create(gY.prototype),a)}function g$(a){return g_(a)||fu()}function g_(a){return gX.get(a)}function g0(a,b){let c;if(p(a)){let c=g_(a);if(c)return cd(b),c;let d=g6(a);if(d)return cd(b),cq(cc(d,aU),d.calendar);let e=gq(a);return e?(cd(b),eX(e)):function(a,b,c){let d=dL(b,dx(a,aM,aN),dJ,[],0),[e,f]=dO(a,d,()=>[cd(c)]);return dM(e,dC(d,f),a)}(g9(a),a,b)}let d=((c=eN(bL(a)))&&!c.F||ev(a),eC(c,gk));return cd(b),d}function g1(a,b){return gX.set(a,b),ft(a),a}let g2=new WeakMap,g3=fs(fm,class{constructor(a,b,c,d){g8(this,cr(cj(bo(F(n,{year:a,month:b,day:c}))),gl(d)))}static from(a,b){return g4(g7(a,b))}static compare(a,b){return du(g7(a),g7(b))}get calendarId(){return ac(g5(this).calendar)}with(a,b){return g4(function(a,b,c){let{calendar:d}=a,e=dx(d,aK,aL),{year:f,month:g,day:h}=bq(d,a);return dN(d,eU(d,{year:f,monthCode:eW(d,f,g),day:h},dL(b,e,dG)),c)}(g5(this),gP(a),b))}withCalendar(a){return g4(cr(g5(this),hb(a)))}add(a,b){let c=g5(this);return g4(cr(cO(c.calendar,c,hg(a),b),c.calendar))}subtract(a,b){let c=g5(this);return g4(cr(cO(c.calendar,c,dg(hg(a)),b),c.calendar))}until(a,b){let c=g5(this),d=g7(a);return he(cZ(0,cV(c.calendar,d.calendar),c,d,b))}since(a,b){let c=g5(this),d=g7(a);return he(cZ(1,cV(c.calendar,d.calendar),c,d,b))}equals(a){var b,c;return!du(b=g5(this),c=g7(a))&&b.calendar===c.calendar}toZonedDateTime(a){var b,c,d;let e,f,g,h,i=p(a)?{timeZone:a.timeZone,plainTime:a.plainTime}:{timeZone:a};return go((b=gt,c=gU,d=g5(this),e=b(i.timeZone),g=void 0===(f=i.plainTime)?void 0:c(f),h=en(e),cp(g?cI(h,cc(d,g)):cJ(h,cc(d,aU)),h,d.calendar)))}toPlainDateTime(a){let b=g5(this);return gZ(dM(b,gV(a),b.calendar))}toPlainYearMonth(){var a;return gK((a=g5(this).calendar,dS(a,dL(this,dx(a,aH,aI),dG),void 0)))}toPlainMonthDay(){var a;return gD((a=g5(this).calendar,dT(a,dL(this,aJ,dG))))}toLocaleString(a,b={}){let c=g5(this),d=new dU(a,e$(fd(b)));return e_(d,c),d.format(a6(c))}toString(a){return d0(g5(this),a)}toJSON(){return d0(g5(this))}valueOf(){return fv()}},g5,fw,fy);function g4(a){return g8(Object.create(g3.prototype),a)}function g5(a){return g6(a)||fu()}function g6(a){return g2.get(a)}function g7(a,b){let c;if(p(a)){let c=g6(a);if(c)return cd(b),c;let d=g_(a);if(d)return cd(b),cr(d,d.calendar);let e=gq(a);return e?(cd(b),eY(e)):function(a,b,c,d=[]){return dN(a,dL(b,dx(a,aK,aL),dG,d),c)}(g9(a),a,b)}let d=cr(c=ey(ex(bL(a)),void 0,gk),c.calendar);return cd(b),d}function g8(a,b){return g2.set(a,b),ft(a),a}function g9(a){let b=ha(a);return void 0===b?void 0:b}function ha(a){let{calendar:b}=a;if(void 0!==b)return hb(b)}function hb(a){if(p(a)){let b=g6(a)||g_(a)||gq(a)||gF(a)||gM(a);return b||z(k("Calendar",a)),b.calendar}return gk(function(a){let b=eN(a)||eO(a)||eP(a);if(b)return b.calendarId;let c=eQ(a);return c?eT(c[13]).calendarId:a}(bL(a)))}let hc=new WeakMap,hd=fs(fr,class{constructor(a=0,b=0,c=0,d=0,e=0,f=0,g=0,h=0,i=0,j=0){hi(this,cs(di(F(bQ,{years:a,months:b,weeks:c,days:d,hours:e,minutes:f,seconds:g,milliseconds:h,microseconds:i,nanoseconds:j}))))}static from(a){return he(hg(a))}static compare(a,b,c){return function(a,b,c,d){let e=a(l(d).relativeTo),f=Math.max(dq(b),dq(c));if(J(bB,b,c))return 0;if(dd(f,e))return V(dk(b),dk(c));e||y("Missing relativeTo");let g=c8(e);return V(c9(g,b),c9(g,c))}(hh,hg(a),hg(b),c)}get sign(){return hf(this).sign}get blank(){return!hf(this).sign}with(a){var b,c;return he((b=hf(this),c=a,cs(di({...b,...dL(c,bD,dI)}))))}negated(){return he(cs(dg(hf(this))))}abs(){var a;return he(-1===(a=hf(this)).sign?cs(dg(a)):a)}add(a,b){return he(df(hh,0,hf(this),hg(a),b))}subtract(a,b){return he(df(hh,1,hf(this),hg(a),b))}round(a){return he(function(a,b,c){var d;let e,f,g,h,i,j=dq(b),[k,l,m,n,o]=(e=bZ(d=bR(d=c,bS)),f=a(d.relativeTo),g=bU(d),h=b5(d,7),i=bY(d),void 0===e&&void 0===i&&y("Required smallestUnit or largestUnit"),i??=0,b9(e??=Math.max(i,j),i),(g=b7(g,i,1))>1&&i>5&&e!==i&&y("For calendar units with roundingIncrement > 1, use largestUnit = smallestUnit"),[e,i,g,h,f]);if(!o&&6>=Math.max(j,k)){let a;return cs(di((a=cD(dk(b),cB(l,m),n),{...bI,...dn(a,k)})))}let p=o&&da(o)&&k>=6&&l<6;if(!b.sign&&!p)return b;o||y("Missing relativeTo");let q=c8(o),r=q.G(q.i,b);db(q,r);let s=q.re(q.i,r,k);return cs(s=cC(s,q.V(r),k,l,m,n,q))}(hh,hf(this),a))}total(a){return function(a,b,c){var d,e,f,g,h,i,j,k,l,m;let n,o,p,q,s,t,u,v=dq(b),[w,x]=(t=a((d=bR(d=c,"unit")).relativeTo),u=b$(d),(e=u)??y(r("unit")),[u=e,t]);if(!x&&dd(Math.max(w,v),x)){return f=b,g=w,ar(dk(f),ak[g])}if(x||y("Missing relativeTo"),!b.sign&&dd(w,x))return 0;let z=c8(x),A=z.G(z.i,b);db(z,A);let B=z.re(z.i,A,w);return dd(w,x)?(h=B,i=w,ar(dk(h),ak[i])):(j=B,k=z.V(A),l=w,m=z,n=dh(j)||1,p=(o=cv(bK(l,j),l,n,m,k)).ae,q=Number(o.de-p),s=Number(k-p),o.ye[bB[l]]+s/q*n)}(hh,hf(this),a)}toLocaleString(a,b){let c=hf(this);return Intl.DurationFormat?new Intl.DurationFormat(a,b).format(c):d5(c,b)}toString(a){return d5(hf(this),a)}toJSON(){return d5(hf(this))}valueOf(){return fv()}},hf,bC);function he(a){return hi(Object.create(hd.prototype),a)}function hf(a){var b;return b=a,hc.get(b)||fu()}function hg(a){var b;let c,d,e;return p(a)?hc.get(a)||(c=dL(a,bD,dI),cs(di({...bI,...c}))):(b=bL(a),(e=(d=eM.exec(b))?(a=>{let b=0,c=0,d=0,e={years:f(a[2]),months:f(a[3]),weeks:f(a[4]),days:f(a[5]),hours:f(a[6],a[7],5),minutes:f(a[8],a[9],4),seconds:f(a[10],a[11],3),...de(d,2,bB)};return b||y("No valid fields: "+bB.join()),0>Q(a[1])&&(e=dg(e)),e;function f(a,e,f){let g,h=0,i=0;return f&&([h,d]=Y(d,ak[f])),void 0!==a&&(c&&y(w(a)),Number.isFinite(g=parseInt(a))||y(w(a)),i=g,b=1,e&&(d=P(e)*(ak[f]/1e9),c=1)),h+i}})(d):void 0)||ev(a),cs(di(e)))}function hh(a){if(void 0!==a){let b;if(p(a)){let b=gq(a);if(b)return b;let c=g6(a);if(c)return c;let d=g_(a);return d?cr(d,d.calendar):function(a,b,c){let d=dL(c,dx(b,aQ,aR),dK,[],0);if(void 0!==d.timeZone){let c=dN(b,d),e=dC(d),f=en(a(d.timeZone));return{epochNanoseconds:cH(f,cc(c,e),d.offset),timeZone:f,calendar:b}}return dN(b,d)}(gt,g9(a),a)}return(b=eN(bL(a)))||ev(a),b.timeZoneId?eB(b,gk,void 0):(b.F&&ev(a),eD(b,gk))}}function hi(a,b){return hc.set(a,b),ft(a),a}let hj=Object.defineProperties({},{...E("Temporal.Now"),...D({timeZoneId:()=>fj(),instant:()=>gw(co(fi())),zonedDateTimeISO(a=fj()){let b=en(gt(a));return go(cp(fi(),b))},plainDateTimeISO:(a=fj())=>gZ(cq(fh(en(gt(a))))),plainDateISO:(a=fj())=>g4(cr(fh(en(gt(a))))),plainTimeISO:(a=fj())=>gS(I(as,fh(en(gt(a)))))})}),hk=Object.defineProperties({},{...E("Temporal"),...D({PlainYearMonth:gJ,PlainMonthDay:gC,PlainDate:g3,PlainTime:gR,PlainDateTime:gY,ZonedDateTime:gn,Instant:gv,Duration:hd,Now:hj})}),hl=globalThis.Temporal??hk,hm=hl!==hk;var hn=class{constructor(a){this.tzid=a,this.transitions=[],this.offsets=[],this.coverStart=0,this.coverEnd=0,this.covered=!1,this.cacheEpochStart=1,this.cacheEpochEnd=0,this.cacheEpochOffsetMs=0,this.cacheWallStart=1,this.cacheWallEnd=0,this.cacheWallOffsetMs=0,this.previousWallStart=1,this.previousWallEnd=0,this.previousWallOffsetMs=0,this.fixedOffsetMs=function(a){if("UTC"===a||"Etc/UTC"===a||"Etc/GMT"===a)return 0;let b=/^([+-])(\d{2}):?(\d{2})(?::?(\d{2}))?$/.exec(a);return b?("-"===b[1]?-1:1)*((60*Number(b[2])+Number(b[3]))*60+Number(b[4]??0))*1e3:null}(a)}invalidateCaches(){this.cacheEpochStart=1,this.cacheEpochEnd=0,this.cacheWallStart=1,this.cacheWallEnd=0}zonedAt(a){return new hl.ZonedDateTime(1000000n*BigInt(a),this.tzid)}ensureCoverage(a,b){if(null!==this.fixedOffsetMs||this.covered&&a>=this.coverStart&&b<=this.coverEnd)return;let c=!this.covered||a>this.coverEnd+3456e7||b<this.coverStart-3456e7,d=c||a<this.coverStart?a-3456e7:this.coverStart,e=c||b>this.coverEnd?b+3456e7:this.coverEnd;if(d=Math.max(d,Math.min(a,-864e13)),e=Math.min(e,Math.max(b,864e13)),d=1e3*Math.floor(d/1e3),e=1e3*Math.ceil(e/1e3),c){let a=this.scan(d,e);this.cacheWallStart<this.cacheWallEnd&&(this.previousWallStart=this.cacheWallStart,this.previousWallEnd=this.cacheWallEnd,this.previousWallOffsetMs=this.cacheWallOffsetMs),this.transitions=a.transitions,this.offsets=a.offsets}else{if(d<this.coverStart){let a=this.scan(d,this.coverStart);this.transitions=a.transitions.concat(this.transitions),this.offsets=a.offsets.concat(this.offsets.slice(1))}if(e>this.coverEnd){let a=this.scan(this.coverEnd,e);for(let b=0;b<a.transitions.length;b++)this.transitions.push(a.transitions[b]);for(let b=1;b<a.offsets.length;b++)this.offsets.push(a.offsets[b])}}this.coverStart=d,this.coverEnd=e,this.covered=!0,this.invalidateCaches()}scan(a,b){let c=this.zonedAt(a),d=[],e=[c.offsetNanoseconds/1e6];for(;;){let a=c.getTimeZoneTransition("next");if(a){if(a.epochMilliseconds>b)break;d.push(a.epochMilliseconds),e.push(a.offsetNanoseconds/1e6),c=a;continue}if(hm)break;let f=1e3*Math.ceil((Math.max(c.epochMilliseconds,Date.now())+15552e6)/1e3);if(f>=b||f>864e13)break;let g=this.zonedAt(f),h=e[e.length-1];if(g.offsetNanoseconds/1e6!==h){let a=c.epochMilliseconds,b=f;for(;b-a>1e3;){let c=a+1e3*Math.floor((b-a)/2/1e3);c<=a&&(c=a+1e3),this.zonedAt(c).offsetNanoseconds/1e6===h?a=c:b=c}d.push(b),e.push(this.zonedAt(b).offsetNanoseconds/1e6)}c=g}return{transitions:d,offsets:e}}upperBoundTransition(a){let b=this.transitions,c=0,d=b.length;for(;c<d;){let e=c+d>>1;b[e]<=a?c=e+1:d=e}return c}updateEpochCache(a){let b=this.transitions,c=a>0?b[a-1]:this.coverStart,d=a<b.length?b[a]:this.coverEnd;c<d&&(this.cacheEpochStart=c,this.cacheEpochEnd=d,this.cacheEpochOffsetMs=this.offsets[a])}offsetMsAtCovered(a){if(a>=this.cacheEpochStart&&a<this.cacheEpochEnd)return this.cacheEpochOffsetMs;let b=this.upperBoundTransition(a);return this.updateEpochCache(b),this.offsets[b]}updateWallCache(a){let b,c=this.transitions,d=this.offsets,e=c.length,f=d[a],g;if(0===a)g=this.coverStart+108e6;else{let b=c[a-1],h=1===a?b-this.coverStart:b-c[a-2],i=a===e?this.coverEnd-b:c[a]-b;if(h<=216e6||i<=216e6)return;let j=d[a-1];g=Math.max(this.coverStart+108e6,b+(j>f?j:f))}if(a===e)b=this.coverEnd-108e6;else{let d=c[a],g=0===a?d-this.coverStart:d-c[a-1],h=a+1===e?this.coverEnd-d:c[a+1]-d;if(g<=216e6||h<=216e6)return;b=Math.min(this.coverEnd-108e6,d+f)}g<b&&(this.cacheWallStart=g,this.cacheWallEnd=b,this.cacheWallOffsetMs=f)}offsetMsAt(a){if(null!==this.fixedOffsetMs)return this.fixedOffsetMs;if(a>=this.cacheEpochStart&&a<this.cacheEpochEnd)return this.cacheEpochOffsetMs;this.ensureCoverage(a,a);let b=this.upperBoundTransition(a);return this.updateEpochCache(b),this.offsets[b]}nextTransitionAfter(a,b){if(null!==this.fixedOffsetMs||a>=this.cacheEpochStart&&b<this.cacheEpochEnd)return;this.ensureCoverage(a,b);let c=this.upperBoundTransition(a);this.updateEpochCache(c);let d=this.transitions[c];return void 0!==d&&d<=b?d:void 0}resolveWallEpochMs(a){return null===this.fixedOffsetMs?a>=this.cacheWallStart&&a<this.cacheWallEnd?a-this.cacheWallOffsetMs:a>=this.previousWallStart&&a<this.previousWallEnd?a-this.previousWallOffsetMs:this.resolveWallUsingTable(a):a-this.fixedOffsetMs}resolveWallUsingTable(a){this.ensureCoverage(a-108e6,a+108e6);let b=this.offsetMsAtCovered(a-108e6),c=a-b,d=this.upperBoundTransition(c);if(this.offsets[d]===b)return this.updateWallCache(d),c;let e=this.offsetMsAtCovered(a+108e6),f=a-e,g=this.upperBoundTransition(f);return this.offsets[g]===e?(this.updateWallCache(g),f):0/0}wallSpanConstantOffsetMs(a,b){return null!==this.fixedOffsetMs?this.fixedOffsetMs:a>=this.cacheWallStart&&b<this.cacheWallEnd?this.cacheWallOffsetMs:a>=this.previousWallStart&&b<this.previousWallEnd?this.previousWallOffsetMs:!Number.isNaN(this.resolveWallUsingTable(a))&&a>=this.cacheWallStart&&b<this.cacheWallEnd?this.cacheWallOffsetMs:0/0}epochMsForWall(a){if(null!==this.fixedOffsetMs)return{epochMs:a-this.fixedOffsetMs,pushed:!1};if(a>=this.cacheWallStart&&a<this.cacheWallEnd)return{epochMs:a-this.cacheWallOffsetMs,pushed:!1};if(a>=this.previousWallStart&&a<this.previousWallEnd)return{epochMs:a-this.previousWallOffsetMs,pushed:!1};this.ensureCoverage(a-108e6,a+108e6);let b=this.offsetMsAtCovered(a-108e6),c=a-b,d=this.upperBoundTransition(c);if(this.offsets[d]===b)return this.updateWallCache(d),{epochMs:c,pushed:!1};let e=this.offsetMsAtCovered(a+108e6),f=a-e,g=this.upperBoundTransition(f);return this.offsets[g]===e?(this.updateWallCache(g),{epochMs:f,pushed:!1}):{epochMs:c,pushed:!0}}timeOfDayMayHitGap(a,b,c){if(null!==this.fixedOffsetMs||b>this.cacheEpochStart&&c<this.cacheEpochEnd)return!1;this.ensureCoverage(b,c);let d=this.transitions,e=0,f=d.length;for(;e<f;){let a=e+f>>1;d[a]<b?e=a+1:f=a}for(let b=e;b<d.length&&d[b]<=c;b++){let c=d[b],e=this.offsets[b],f=this.offsets[b+1]-e;if(f<=0)continue;let g=((c+e)%864e5+864e5)%864e5;if(("number"==typeof a?a<g?a+864e5:a:a.firstAtOrAfter(g))<g+f)return!0}return!1}};let ho=new Map;function hp(a){let b=ho.get(a);return b||(b=new hn(a),ho.set(a,b)),b}let hq=["MO","TU","WE","TH","FR","SA","SU"],hr={MO:1,TU:2,WE:3,TH:4,FR:5,SA:6,SU:7},hs=new Set(["YEARLY","MONTHLY","WEEKLY","DAILY","HOURLY","MINUTELY","SECONDLY"]),ht=new Set(hq),hu=RegExp(`^([+-]?\\d{1,2})?(${hq.join("|")})$`),hv=RegExp(`(${hq.join("|")})$`),hw=[31,28,31,30,31,30,31,31,30,31,30,31],hx=[0,31,59,90,120,151,181,212,243,273,304,334,365],hy=[0,31,60,91,121,152,182,213,244,274,305,335,366],hz=[0,3,2,5,0,3,5,1,4,6,2,4],hA=BigInt(1e6),hB=BigInt(1e9),hC=BigInt(60)*hB,hD=BigInt(60)*hC,hE=BigInt(24)*hD,hF=BigInt(7)*hE,hG=316224e5,hH=new Map,hI=0/0,hJ;function hK(a){if(a===hI&&void 0!==hJ)return hJ;let b=hH.get(a);if(void 0===b){if(b=new hl.Duration(0,0,0,0,0,0,0,a),hH.size>=256){let a=hH.keys().next().value;void 0!==a&&hH.delete(a)}hH.set(a,b)}return hI=a,hJ=b,b}let hL={dayOffsets:[],candidates:0,count:0};var hM=class{constructor(a,b,c,d){let e=b.length*c.length;if(this.length=a.length*e,this.first=36e5*a[0]+6e4*b[0]+1e3*c[0]+d,1===this.length)return;let f=f=>36e5*a[Math.floor(f/e)]+6e4*b[Math.floor(f%e/c.length)]+1e3*c[f%c.length]+d;this.length<=32?this.smallOffsets=Array.from({length:this.length},(a,b)=>f(b)):this.denseOffsetAt=f}at(a){return this.smallOffsets?this.smallOffsets[a]:this.denseOffsetAt?this.denseOffsetAt(a):this.first}lowerBound(a){if(a<=this.first)return 0;if(a>=864e5)return this.length;let b=1,c=this.length;for(;b<c;){let d=b+Math.floor((c-b)/2);this.at(d)<a?b=d+1:c=d}return b}firstAtOrAfter(a){let b=this.lowerBound(a);return b===this.length?864e5+this.first:this.at(b)}wallsForDays(a,b,c){if(c)return hN(b.length*this.length,c).map(c=>(a+b[Math.floor(c/this.length)])*864e5+this.at(c%this.length));let d=[];for(let c of b){let b=(a+c)*864e5;for(let a=0;a<this.length;a++)d.push(b+this.at(a))}return d}};function hN(a,b){if(1===b.length){let c=b[0],d=c>0?c-1:a+c;return d>=0&&d<a?[d]:[]}let c=[];for(let d of b){let b=d>0?d-1:a+d;b>=0&&b<a&&c.push(b)}if(c.length>1){c.sort((a,b)=>a-b);let a=1;for(let b=1;b<c.length;b++)c[b]!==c[a-1]&&(c[a++]=c[b]);c.length=a}return c}function hO(a,b){let c=Math.abs(a),d=Math.abs(b);for(;0!==d;){let a=c%d;c=d,d=a}return c}function hP(a){let b=0;for(let c of a??[])b|=1<<c-1;return b}function hQ(a,b){return 0===a||(a&1<<b-1)!=0}function hR(a,b,c){for(let d=0;d<b.length;d++){let e=b[d];if(a===(e>0?e:c+e+1))return!0}return!1}function hS(a,b){let c=a?hy:hx,d=Math.min(12,Math.floor((b-1)/30)+1);for(;d<12&&b>c[d];)d++;for(;d>1&&b<=c[d-1];)d--;return{month:d,day:b-c[d-1],daysInMonth:c[d]-c[d-1]}}function hT(a){let b=a+719468,c=Math.floor(b/146097),d=b-146097*c,e=Math.floor((d-Math.floor(d/1460)+Math.floor(d/36524)-Math.floor(d/146096))/365),f=d-(365*e+Math.floor(e/4)-Math.floor(e/100)),g=Math.floor((5*f+2)/153),h=f-Math.floor((153*g+2)/5)+1,i=g+(g<10?3:-9),j=e+400*c+ +(i<=2),k=j%4==0&&(j%100!=0||j%400==0);return{year:j,month:i,day:h,dayOfYear:(k?hy:hx)[i-1]+h,daysInMonth:2===i&&k?29:hw[i-1],daysInYear:k?366:365}}function hU(a,b){return 3-(a+3-b+7)%7}function hV(a){let b=a+(4-h1(a)),{year:c}=h0(b),d=h_(c,1,1),e=h1(d),f=c%4==0&&(c%100!=0||c%400==0);return{week:Math.floor((b-(d+(4-e+7)%7))/7)+1,lastWeek:4===e||f&&3===e?53:52}}function hW(a,b){let c=a/b;return a%b<0n?c-1n:c}function hX(a,b){return-hW(-a,b)}function hY(a,b){return Number(b?hW(a,hA)+1n:hX(a,hA))}function hZ(a,b){return Number(b?hX(a,hA)-1n:hW(a,hA))}function h$(a){return Number.isSafeInteger(a)&&a>=-864e13&&a<=864e13}function h_(a,b,c){let d=a-(b<=2),e=Math.floor(d/400),f=d-400*e;return 146097*e+(365*f+Math.floor(f/4)-Math.floor(f/100)+(Math.floor((153*(b+(b>2?-3:9))+2)/5)+c-1))-719468}function h0(a){let b=a+719468,c=Math.floor(b/146097),d=b-146097*c,e=Math.floor((d-Math.floor(d/1460)+Math.floor(d/36524)-Math.floor(d/146096))/365),f=Math.floor((5*(d-(365*e+Math.floor(e/4)-Math.floor(e/100)))+2)/153),g=f+(f<10?3:-9);return{year:e+400*c+ +(g<=2),month:g}}function h1(a){return((a+3)%7+7)%7+1}function h2(a,b){return(a-1+b%7+7)%7+1}function h3(a){let b=a.toUpperCase().match(hv)?.[1];return b&&ht.has(b)?b:null}function h4(a){let b=a.toUpperCase().match(hu);if(!b)return null;let c=b[1]?parseInt(b[1],10):0,d=b[2];return d&&ht.has(d)?{ord:c,weekday:d}:null}function h5(a){return"object"==typeof a&&!!a&&"string"==typeof a.timeZoneId&&"function"==typeof a.toString}function h6(a){let b=a.epochNanoseconds;return"bigint"==typeof b?b:void 0}function h7(a,b){if(!h5(a))throw Error(`${b} must be a ZonedDateTime`);if(a instanceof hl.ZonedDateTime)return a;try{let b=h6(a);if(void 0!==b){let c=a.calendarId;return new hl.ZonedDateTime(b,a.timeZoneId,"string"==typeof c?c:"iso8601")}return hl.ZonedDateTime.from(a.toString())}catch{throw Error(`${b} must be a ZonedDateTime`)}}function h8(a,b){if(a instanceof Date){let b=a.getTime();return Number.isFinite(b)||a.toISOString(),BigInt(b)*hA}if(!h5(a))throw Error(`${b} must be a ZonedDateTime`);return h6(a)??h7(a,b).epochNanoseconds}function h9(a,b){if(a?.length)return a.map(a=>h7(a,b))}function ia(a){let b,c;for(let d=0;d<a.length;d++){let e=a[d],f=e.epochNanoseconds;if(void 0!==b&&f<b){let b=new Map;for(let c of a){let a=c.epochNanoseconds;b.has(a)||b.set(a,c)}return[...b.keys()].sort((a,b)=>a<b?-1:+(a>b)).map(a=>b.get(a))}f===b?c??=a.slice(0,d):c?.push(e),b=f}return c??a}function ib(a,b){let c=[...a??[],...h9(b,"Manual date")??[]];return c.length>0?c:void 0}function ic(a,b,c){let d="DATE"===c||!a.includes("T"),e=`${a.slice(0,4)}-${a.slice(4,6)}-${a.slice(6,8)}`;if(d)return hl.PlainDate.from(e).toZonedDateTime({timeZone:b});if(a.endsWith("Z")){let c=`${e}T${a.slice(9,15)}Z`;return hl.Instant.from(c).toZonedDateTimeISO(b||"UTC")}{let c=`${e}T${a.slice(9)}`;return hl.PlainDateTime.from(c).toZonedDateTime(b)}}function id(a,b,c,d){let e=[];for(let f of a){let a=ie(f,b);if(!a)continue;let g=a.tzid||c;for(let b of a.value.split(",")){let c=ic(b,g,a.valueType);"DATE"!==a.valueType&&b.includes("T")&&d.add(c.epochNanoseconds),e.push(c)}}return e}function ie(a,b){let c,d,e=a.indexOf(":");if(-1===e)return null;let f=a.slice(0,e),g=a.slice(e+1),[h,...i]=f.split(";");if(h?.toUpperCase()!==b)return null;for(let a of i){let b=a.indexOf("=");if(-1===b)continue;let e=a.slice(0,b).toUpperCase(),f=a.slice(b+1),g=f.startsWith('"')&&f.endsWith('"')?f.slice(1,-1):f;"VALUE"===e?c=g.toUpperCase():"TZID"===e&&(d=g)}return{valueType:c,tzid:d,value:g}}function ig(a,b,c){let d=a.trim();if(c&&!/^[+-]?\d+$/.test(d))throw Error(`Invalid ${b} value: ${a}`);return parseInt(d,10)}function ih(a,b=!1,c=!1,d="number"){let e=a.split(",").map(a=>ig(a,d,c));return b?e.sort((a,b)=>a-b):e}var ii=class a{static{this.rscaleCalendarSupport={}}static normalizeToPolyfill(a){return h7(a,"Date")}toPublicDate(a){if(!a)return null;let b=this.outputTemporal?.ZonedDateTime;return b&&b!==hl.ZonedDateTime?this.constructPublicDate(a.epochNanoseconds,a.timeZoneId,a.calendarId,a):a}constructPublicDate(a,b,c,d){let e=this.outputTemporal.ZonedDateTime;if(!1!==this.outputConstructorFastPathAvailable)try{let d=new e(a,b,c);return this.outputConstructorFastPathAvailable=!0,d}catch{this.outputConstructorFastPathAvailable=!1}return e.from((d??new hl.ZonedDateTime(a,b,c)).toString())}toPublicDates(a){let b=this.outputTemporal?.ZonedDateTime;return b&&b!==hl.ZonedDateTime?a.map(a=>this.toPublicDate(a)):a}constructor(b){let c;if(this.outputTemporal=b.temporal,"string"==typeof b.rruleString){let{opts:d,dtstartIsDate:e,dateTimes:f}=function(a,b,c,d=!1){let e=a.replace(/\r?\n[ \t]/g,"").trim(),f,g=b,h="DATE-TIME",i=!1,j=!1,k,l=[],m=[],n=new Set;if(/^DTSTART/im.test(e)){let a=e.split(/\s+/),c=a.find(a=>a.match(/^DTSTART/i)),d=a.find(a=>a.match(/^RRULE:/i)),o=a.filter(a=>a.match(/^EXDATE/i)),p=a.filter(a=>a.match(/^RDATE/i)),q=ie(c,"DTSTART");if(!q)throw Error("Invalid DTSTART in ICS snippet");let{valueType:r,tzid:s,value:t}=q;h="DATE"===(r||(t?.includes("T")?"DATE-TIME":"DATE")).toUpperCase()?"DATE":"DATE-TIME",i=!!s,j=!!t?.endsWith("Z"),f=ic(t,s??b??g??"UTC",h),g=s??f.timeZoneId??b??g??"UTC",k=d,l=id(o,"EXDATE",g??"UTC",n),m=id(p,"RDATE",g??"UTC",n)}else f=c?h7(c,"dtstart"):void 0,k=e,f&&(g=f.timeZoneId,h="DATE-TIME",i=!0,j="UTC"===f.timeZoneId);let o=k?k.replace(/^RRULE:/i,"").split(";"):[],p={dtstart:f,tzid:g,exDate:l.length>0?l:void 0,rDate:m.length>0?m:void 0},q;for(let a of o){let[b,c]=a.split("=");if(b)switch(b.toUpperCase()){case"RSCALE":c&&(p.rscale=c.toUpperCase(),q&&!p.skip&&(p.skip=q,q=void 0));break;case"SKIP":{let a=(c||"").toUpperCase();if(!["OMIT","BACKWARD","FORWARD"].includes(a))throw Error(`Invalid SKIP value: ${c}`);p.rscale?p.skip=a:q=a;break}case"FREQ":p.freq=c.toUpperCase();break;case"INTERVAL":p.interval=ig(c,"INTERVAL",d);break;case"COUNT":if(!d&&/^\+?infinity$/i.test(c.trim()))break;p.count=ig(c,"COUNT",d);break;case"UNTIL":{let a=c.includes("T");if("DATE"===h){if(a)throw Error("UNTIL rule part MUST have the same value type as DTSTART");p.until=ic(c,g||"UTC","DATE");break}if(!a){if(d)throw Error("UNTIL rule part MUST have the same value type as DTSTART");let a=ic(c,g||"UTC","DATE").with({hour:23,minute:59,second:59,millisecond:0,microsecond:0,nanosecond:0});p.until=i||j?a.withTimeZone("UTC"):a;break}if((i||j)&&!c.endsWith("Z"))throw Error("UNTIL rule part MUST always be specified as a date with UTC time");p.until=ic(c,g||"UTC","DATE-TIME");break}case"BYHOUR":p.byHour=ih(c,!0,d,"BYHOUR");break;case"BYMINUTE":p.byMinute=ih(c,!0,d,"BYMINUTE");break;case"BYSECOND":p.bySecond=ih(c,!0,d,"BYSECOND");break;case"BYDAY":p.byDay=c.split(",").map(a=>a.toUpperCase());break;case"BYMONTH":p.byMonth=function(a,b=!1){return a.split(",").map(a=>{let c=a.trim();if(/^\d+L$/i.test(c))return c.toUpperCase();let d=ig(c,"BYMONTH",b);return/^M\d{2}L?$/i.test(c)?c:d})}(c,d);break;case"BYMONTHDAY":p.byMonthDay=ih(c,!1,d,"BYMONTHDAY");break;case"BYYEARDAY":p.byYearDay=ih(c,!1,d,"BYYEARDAY");break;case"BYWEEKNO":p.byWeekNo=ih(c,!1,d,"BYWEEKNO");break;case"BYSETPOS":p.bySetPos=ih(c,!1,d,"BYSETPOS");break;case"WKST":p.wkst=c?.toUpperCase()}}if(q&&!p.rscale)throw Error("SKIP MUST NOT be present unless RSCALE is present");return q&&p.rscale&&!p.skip&&(p.skip=q),{opts:p,dtstartIsDate:"DATE"===h,dateTimes:n}}(b.rruleString,b.tzid,b.dtstart,b.strict??!1);e&&f.size>0&&(this.readDateTimes=f);let g=b.allDay??(!!e||void 0);if(!d.dtstart)throw Error("dtstart is required - provide it either in rruleString or as a separate parameter");let h=a.normalizeToPolyfill(d.dtstart);this.tzid=d.tzid??b.tzid??"UTC",this.originalDtstart=h,c={...d,dtstart:h,rDate:ib(d.rDate,b.rDate),exDate:ib(d.exDate,b.exDate),count:b.count??d.count,until:b.until?a.normalizeToPolyfill(b.until):d.until,strict:b.strict,maxIterations:b.maxIterations,maxCandidateEvaluations:b.maxCandidateEvaluations,includeDtstart:b.includeDtstart,cache:b.cache,temporal:b.temporal,tzid:this.tzid,...void 0===g?{}:{allDay:g}}}else{let a=h7(b.dtstart,"Manual dtstart");(c={...b,dtstart:a,until:b.until?h7(b.until,"Manual until"):void 0,rDate:h9(b.rDate,"Manual rDate"),exDate:h9(b.exDate,"Manual exDate")}).tzid=c.tzid||a.timeZoneId,this.tzid=c.tzid,this.originalDtstart=a}let d=this.originalDtstart.calendarId;if(this.epochCalendarId="iso8601"===d?void 0:d,!c.freq)throw Error("RRULE must include FREQ");if(c.interval=c.interval??1,!(c.interval>0))throw Error("Cannot create RRule: interval must be greater than 0");if(!Number.isInteger(Number(c.interval)))throw Error("Cannot create RRule: interval must be an integer");if(null===c.count&&(c.count=void 0),void 0!==c.count&&Number.isNaN(Number(c.count)))throw Error("Cannot create RRule: count must be a number");if(this.opts=this.sanitizeOpts(c),this.maxIterations=c.maxIterations??1e4,this.maxCandidateEvaluations=c.maxCandidateEvaluations??1e6,!Number.isSafeInteger(this.maxCandidateEvaluations)||this.maxCandidateEvaluations<=0)throw Error("maxCandidateEvaluations must be a positive safe integer");this.includeDtstart=c.includeDtstart??!1,this.opts.byDay?.length?(this.parsedByDayTokens=this.buildParsedByDayTokens(this.opts.byDay),this.simpleByDayIsoDays=this.buildByDayIsoDays(this.parsedByDayTokens,!1),this.allByDayIsoDays=this.buildByDayIsoDays(this.parsedByDayTokens,!0),this.simpleByDayMask=hP(this.simpleByDayIsoDays),this.allByDayMask=hP(this.allByDayIsoDays),this.hasOrdinalByDay=this.parsedByDayTokens?.some(a=>0!==a.ord)??!1):(this.simpleByDayMask=0,this.allByDayMask=0,this.hasOrdinalByDay=!1),this.canUseEpochMillisecondsPrecisionFlag=0===this.originalDtstart.microsecond&&0===this.originalDtstart.nanosecond&&(!this.opts.until||0===this.opts.until.microsecond&&0===this.opts.until.nanosecond),this.opts.byMonth?.length?(this.numericByMonths=this.opts.byMonth.filter(a=>"number"==typeof a),this.numericByMonthMask=function(a){let b=0;for(let c of a??[])b|=1<<c;return b}(this.numericByMonths)):this.numericByMonthMask=0}buildParsedByDayTokens(a){if(!a?.length)return;let b=a.map(a=>{let b=h4(a);return b?{ord:b.ord,weekday:b.weekday,isoDay:hr[b.weekday]}:null}).filter(a=>null!==a);return b.length>0?b:void 0}buildByDayIsoDays(a,b){if(!a?.length)return;let c=a.filter(a=>b||0===a.ord).map(a=>a.isoDay);if(c.length)return[...new Set(c)].sort((a,b)=>a-b)}sanitizeNumericArray(a,b,c,d=!1,e=!1){if(!a)return;let f=[],g=new Set;for(let e of a)Number.isInteger(e)&&e>=b&&e<=c&&(d||0!==e)&&!g.has(e)&&(g.add(e),f.push(e));if(0!==f.length)return e?f.sort((a,b)=>a-b):f}sanitizeByDay(a){let b=[],c=new Set;for(let d of a??[]){if(!d||"string"!=typeof d)continue;let a=d.toUpperCase(),e=h4(a);if(!e||0===e.ord&&/^[+-]?\d/.test(a))throw Error(`Invalid BYDAY value: ${d}`);c.has(a)||(c.add(a),b.push(a))}return b.length>0?b:void 0}enforceStrictRfc(a){if(!a.strict)return;let b=a.freq;if(void 0!==a.count&&void 0!==a.until)throw Error("COUNT and UNTIL MUST NOT occur in the same recurrence rule");if(a.byWeekNo&&"YEARLY"!==b)throw Error("BYWEEKNO MUST NOT be used unless FREQ=YEARLY");if(a.byYearDay&&["DAILY","WEEKLY","MONTHLY"].includes(b))throw Error("BYYEARDAY MUST NOT be used when FREQ is DAILY, WEEKLY, or MONTHLY");if(a.byMonthDay&&"WEEKLY"===b)throw Error("BYMONTHDAY MUST NOT be used when FREQ is WEEKLY");let c=(a.byDay??[]).some(a=>/^[+-]?\d/.test(a));if(c&&!["MONTHLY","YEARLY"].includes(b))throw Error("BYDAY with numeric value MUST NOT be used unless FREQ is MONTHLY or YEARLY");if(c&&"YEARLY"===b&&a.byWeekNo)throw Error("BYDAY with numeric value MUST NOT be used with FREQ=YEARLY when BYWEEKNO is present");let d=!!(a.byDay||a.byMonth||a.byMonthDay||a.byYearDay||a.byWeekNo||a.byHour||a.byMinute||a.bySecond);if(a.bySetPos&&!d)throw Error("BYSETPOS MUST be used with another BYxxx rule part")}sanitizeOpts(a){if(!hs.has(a.freq))throw Error(`Invalid FREQ value: ${a.freq}`);if(a.byDay=this.sanitizeByDay(a.byDay),a.wkst){let b=a.wkst.toUpperCase();if(!ht.has(b))throw Error(`Invalid WKST value: ${a.wkst}`);a.wkst=b}if(a.byMonth){let b=a.byMonth.filter(a=>"number"==typeof a),c=a.byMonth.filter(a=>"string"==typeof a).map(a=>a.toUpperCase()),d=[...new Set([...this.sanitizeNumericArray(b,1,12,!1,!1)??[],...c])];a.byMonth=d.length>0?d:void 0}if(a.rscale&&!a.skip&&(a.skip="OMIT"),a.byMonthDay=this.sanitizeNumericArray(a.byMonthDay,-31,31,!1,!1),a.byYearDay=this.sanitizeNumericArray(a.byYearDay,-366,366,!1,!1),a.byWeekNo=this.sanitizeNumericArray(a.byWeekNo,-53,53,!1,!1),a.byHour=this.sanitizeNumericArray(a.byHour,0,23,!0,!0),a.byMinute=this.sanitizeNumericArray(a.byMinute,0,59,!0,!0),a.bySecond=this.sanitizeNumericArray(a.bySecond,0,59,!0,!0),a.bySetPos){if(a.bySetPos.some(a=>0===a))throw Error("bySetPos may not contain 0");a.bySetPos=this.sanitizeNumericArray(a.bySetPos,-1/0,1/0,!1,!1)}return this.enforceStrictRfc(a),a}rawAdvance(a){let{freq:b,interval:c}=this.opts;switch(b){case"DAILY":return a.add({days:c});case"WEEKLY":return a.add({weeks:c});case"MONTHLY":return a.add({months:c});case"YEARLY":return a.add({years:c});case"HOURLY":{let b=a.hour,d=a.add({hours:c});return d.hour===b&&1===c&&(d=d.add({hours:c})),d}case"MINUTELY":return a.add({minutes:c});case"SECONDLY":return a.add({seconds:c});default:throw Error(`Unsupported FREQ: ${b}`)}}expandByTime(a){if(!this.opts.byHour&&!this.opts.byMinute&&!this.opts.bySecond)return[a];let b=this.opts.byHour??[a.hour],c=this.opts.byMinute??[a.minute],d=this.opts.bySecond??[a.second];if(1===b.length&&1===c.length&&1===d.length){let e=b[0],f=c[0],g=d[0];if(e===a.hour&&f===a.minute&&g===a.second)return[a];let h=this.resolveGeneratedTime(a.toPlainDateTime().with({hour:e,minute:f,second:g}));return h?[h]:[]}let e=[];for(let f of b)for(let b of c)for(let c of d){let d=this.resolveGeneratedTime(a.toPlainDateTime().with({hour:f,minute:b,second:c}));d&&e.push(d)}return e.sort((a,b)=>hl.ZonedDateTime.compare(a,b))}localDateKey(a){return`${a.calendarId}:${a.year}:${a.month}:${a.day}`}sortedUniqueDateCandidates(a){let b=new Map;for(let c of a){let a=this.localDateKey(c);b.has(a)||b.set(a,c)}return[...b.values()].sort((a,b)=>hl.PlainDate.compare(a,b))}resolveGeneratedTime(a){let b=this.originalDtstart,c=this.originalPlainDtstart??=b.toPlainDateTime();if(b.timeZoneId===this.generationTimeZone&&a.equals(c))return b;let d=b.timeZoneId===this.generationTimeZone?b:b.withTimeZone(this.generationTimeZone);d.calendarId!==a.calendarId&&(d=d.withCalendar(a.calendarId));let e=d.with({year:a.year,month:a.month,day:a.day,hour:a.hour,minute:a.minute,second:a.second,millisecond:a.millisecond,microsecond:a.microsecond,nanosecond:a.nanosecond},{offset:"ignore",overflow:"reject"});return e.toPlainDateTime().equals(a)?e:null}get generationTimeZone(){return this.opts.rscale&&["CHINESE","HEBREW","INDIAN"].includes(this.opts.rscale)?this.tzid:this.originalDtstart.timeZoneId}timeOfDayNanoseconds(a){return((60*a.hour*60+60*a.minute+a.second)*1e3+a.millisecond)*1e6+1e3*a.microsecond+a.nanosecond}timeSlotNanoseconds(a,b,c,d){return((60*b*60+60*c+d)*1e3+a.millisecond)*1e6+1e3*a.microsecond+a.nanosecond}needsSortedTimeFallback(a){try{let b=a.startOfDay();return b.add({days:1}).startOfDay().epochNanoseconds-b.epochNanoseconds!==BigInt(864e11)}catch{return!0}}createCandidateWorkBudget(){return{evaluated:0,seenOccurrences:new Set}}recordCandidateEvaluation(a,b=1){a.evaluated+=b,this.assertCandidateBudget(a.evaluated)}assertFastPathBudget(a){this.assertCandidateBudget(a[0]===this.originalDtstart?a.length-1:a.length)}assertCandidateBudget(a){if(a>this.maxCandidateEvaluations)throw Error(`Maximum candidate evaluations (${this.maxCandidateEvaluations}) exceeded in all()`)}visitTimeSlots(a,b,c,d,e,f=this.createCandidateWorkBudget()){let g=this.opts.byHour??[this.originalDtstart.hour],h=this.opts.byMinute??[this.originalDtstart.minute],i=this.opts.bySecond??[this.originalDtstart.second],j=a.toPlainDateTime(this.originalDtstart.toPlainTime()),k=(a,b,c)=>this.resolveGeneratedTime(j.with({hour:a,minute:b,second:c}));if(1===g.length&&1===h.length&&1===i.length){this.recordCandidateEvaluation(f);let a=k(g[0],h[0],i[0]);return!!(!a||d&&0>hl.ZonedDateTime.compare(a,d)||e&&hl.ZonedDateTime.compare(a,e)>0)||c(a)}if(this.needsSortedTimeFallback(j.toZonedDateTime(this.generationTimeZone))){let a=[];for(let b of g)for(let c of h)for(let g of i){this.recordCandidateEvaluation(f);let h=k(b,c,g);h&&(d&&0>hl.ZonedDateTime.compare(h,d)||e&&hl.ZonedDateTime.compare(h,e)>0||a.push(h))}a.sort((a,b)=>hl.ZonedDateTime.compare(a,b));let j,l=1===b?0:a.length-1,m=1===b?a.length:-1;for(let d=l;d!==m;d+=b){let b=a[d];if(b.epochNanoseconds!==j&&(j=b.epochNanoseconds,!c(b)))return!1}return!0}let l=d?this.timeOfDayNanoseconds(d):void 0,m=e?this.timeOfDayNanoseconds(e):void 0,n=1===b?0:g.length-1,o=1===b?g.length:-1;for(let a=n;a!==o;a+=b){let d=g[a],e=1===b?0:h.length-1,j=1===b?h.length:-1;for(let a=e;a!==j;a+=b){let e=h[a],g=1===b?0:i.length-1,j=1===b?i.length:-1;for(let a=g;a!==j;a+=b){let b=i[a],g=this.timeSlotNanoseconds(this.originalDtstart,d,e,b);if(void 0!==l&&g<l||void 0!==m&&g>m)continue;this.recordCandidateEvaluation(f);let h=k(d,e,b);if(h&&!c(h))return!1}}}return!0}visitDateTimeCandidates(a,b,c,d,e,f=this.createCandidateWorkBudget()){let g=this.sortedUniqueDateCandidates(a);if(!g.length)return!0;let h=g[0],i=d?.withTimeZone(this.generationTimeZone).withCalendar(h.calendarId),j=e?.withTimeZone(this.generationTimeZone).withCalendar(h.calendarId),k=i?.toPlainDate(),l=j?.toPlainDate(),m=1===b?0:g.length-1,n=1===b?g.length:-1,o;for(let a=m;a!==n;a+=b){let d=g[a];if(k&&0>hl.PlainDate.compare(d,k)||l&&hl.PlainDate.compare(d,l)>0)continue;let e=k&&0===hl.PlainDate.compare(d,k),h=l&&0===hl.PlainDate.compare(d,l);if(!this.visitTimeSlots(d,b,a=>a.epochNanoseconds===o||(o=a.epochNanoseconds,c(a)),e?i:void 0,h?j:void 0,f))return!1}return!0}visitPeriodCandidates(a,b,c,d,e=this.createCandidateWorkBudget()){let f=this.opts.bySetPos;if(!f?.length)return this.visitDateTimeCandidates(a,1,b,c,d,e);let g=new Set(f.filter(a=>a>0)),h=new Set(f.filter(a=>a<0).map(a=>-a)),i=new Map;if(g.size>0){let b=0;for(let a of g)b=Math.max(b,a);let c=0;this.visitDateTimeCandidates(a,1,a=>(c+=1,g.has(c)&&i.set(a.epochNanoseconds,a),c<b),void 0,void 0,e)}if(h.size>0){let b=0;for(let a of h)b=Math.max(b,a);let c=0;this.visitDateTimeCandidates(a,-1,a=>(c+=1,h.has(c)&&i.set(a.epochNanoseconds,a),c<b),void 0,void 0,e)}for(let a of[...i.values()].sort((a,b)=>hl.ZonedDateTime.compare(a,b)))if(!(c&&0>hl.ZonedDateTime.compare(a,c))&&!(d&&hl.ZonedDateTime.compare(a,d)>0)&&!b(a))return!1;return!0}visitUtcPeriodCandidates(a,b,c,d,e){let f,g=this.timeSlots;if("UTC"!==this.tzid||"UTC"!==this.originalDtstart.timeZoneId||!["iso8601","gregory"].includes(a.calendarId)||void 0!==this.opts.rscale||this.opts.byYearDay||this.opts.byWeekNo||this.opts.byMonth?.some(a=>"number"!=typeof a)||!g?.length||!Number.isSafeInteger(this.opts.interval)||a.year<=-271821||a.year>=275760||!(this.opts.byDay||this.opts.byMonthDay))return null;if("MONTHLY"===this.opts.freq){let b=h_(a.year,a.month,1);f=this.generateMonthlyOccurrenceDaysUtc(a.year,a.month).map(a=>b+a-1)}else{if("YEARLY"!==this.opts.freq||this.hasOrdinalByDay&&!this.numericByMonths?.length&&(this.opts.byMonthDay||this.parsedByDayTokens?.some(a=>0===a.ord||Math.abs(a.ord)>52)))return null;f=this.generateYearlyOccurrenceDaysUtc(a.year)}let h=f.length*g.length,i=a=>864e5*f[Math.floor(a/g.length)]+g.at(a%g.length),j=a=>{let b=0,c=h;for(;b<c;){let d=b+Math.floor((c-b)/2);i(d)<a?b=d+1:c=d}return b},k=c?j(Number(hX(c.epochNanoseconds,hA))):0,l=d?j(Number(hW(d.epochNanoseconds,hA))+1):h,m=c=>b(new hl.ZonedDateTime(BigInt(i(c))*hA,"UTC",a.calendarId)),n=this.opts.bySetPos;if(n?.length){let a=0,b=0,c=new Set;for(let d of n){d>0?a=Math.max(a,d):b=Math.max(b,-d);let e=d>0?d-1:h+d;e>=0&&e<h&&c.add(e)}for(let d of(this.recordCandidateEvaluation(e,Math.min(h,a)+Math.min(h,b)),[...c].sort((a,b)=>a-b)))if(d>=k&&d<l&&!m(d))return!1}else for(let a=k;a<l;a++)if(this.recordCandidateEvaluation(e),!m(a))return!1;return!0}nextCandidateSameDate(a){let{freq:b,interval:c=1,byHour:d,byMinute:e,bySecond:f}=this.opts;if(d?.length&&!d.includes(a.hour)){let c=d.find(b=>b>a.hour);return(void 0===c?a.add({days:1}):a).with({hour:c??d[0],minute:e?.[0]??("HOURLY"===b?this.originalDtstart.minute:0),second:f?.[0]??("SECONDLY"===b?0:this.originalDtstart.second)})}if("HOURLY"===b&&d&&1===d.length)return this.applyTimeOverride(a.add({days:c}));if("MINUTELY"===b&&e&&1===e.length){let b=a.add({hours:c});return d?.length&&!d.includes(b.hour)?this.nextCandidateSameDate(b):b.with({minute:e[0],second:f?.[0]??b.second})}if(f&&f.length>1){let b=f.indexOf(a.second);if(-1!==b&&b<f.length-1)return a.with({second:f[b+1]})}if("MINUTELY"===b&&d&&d.length>1&&!e){let b=a.add({minutes:c});if(d.includes(b.hour))return b.with({second:f?f[0]:a.second});let e=d.find(b=>b>a.hour)||d[0];return e&&e>a.hour?a.with({hour:e,minute:0,second:f?f[0]:a.second}):this.applyTimeOverride(a.add({days:1}))}if("SECONDLY"===b){let b=a;if(f&&f.length>0){let a=f.find(a=>a>b.second);if(void 0!==a)return b.with({second:a});b=b.with({second:f[0]}).add({minutes:1})}else b=b.add({seconds:c});if(e&&e.length>0&&(!e.includes(b.minute)||b.minute===a.minute&&b.second<a.second)){let a=e.find(a=>a>b.minute);if(void 0!==a)return b.with({minute:a,second:f?f[0]:0});b=b.with({minute:e[0],second:f?f[0]:0}).add({hours:1})}if(d&&d.length>0&&(!d.includes(b.hour)||b.hour===a.hour&&b.minute<a.minute)){let a=d.find(a=>a>b.hour);if(void 0!==a)return b.with({hour:a,minute:e?e[0]:0,second:f?f[0]:0});b=b.with({hour:d[0],minute:e?e[0]:0,second:f?f[0]:0}).add({days:1})}return b}if(e&&e.length>1){let g=e.indexOf(a.minute);if(-1!==g&&g<e.length-1)return a.with({minute:e[g+1],second:f?f[0]:a.second});if("MINUTELY"===b&&g===e.length-1){if(d&&d.length>0){let b=d.indexOf(a.hour);return -1!==b&&b<d.length-1?a.with({hour:d[b+1],minute:e[0],second:f?f[0]:a.second}):this.applyTimeOverride(a.add({days:1}))}return a.add({hours:c}).with({minute:e[0],second:f?f[0]:a.second})}}if(d&&d.length>1){let b=d.find(b=>b>a.hour);if(void 0!==b)return a.with({hour:b,minute:e?e[0]:a.minute,second:f?f[0]:a.second})}return"HOURLY"===b&&d&&d.length>1?this.applyTimeOverride(a.add({days:1})):this.applyTimeOverride(this.rawAdvance(a))}applyTimeOverride(a){let{freq:b,byHour:c,byMinute:d,bySecond:e}=this.opts,f="DAILY"===b||"WEEKLY"===b||"MONTHLY"===b||"YEARLY"===b;if(!c&&!d&&!e&&!f)return a;let g={};return c?g.hour=c[0]:f&&(g.hour=this.originalDtstart.hour),d?g.minute=d[0]:f&&(g.minute=this.originalDtstart.minute),e?g.second=e[0]:f&&(g.second=this.originalDtstart.second),f&&g.hour===a.hour&&g.minute===a.minute&&g.second===a.second?a:a.with(g)}computeFirst(){let a=this.originalDtstart;if(this.opts.byWeekNo?.length&&["DAILY","HOURLY","MINUTELY","SECONDLY"].includes(this.opts.freq)){let b=this.opts.byWeekNo[0],c=a.year;for(;c<=a.year+10;){let d=a.with({year:c,month:1,day:1}),e=a.with({year:c,month:12,day:31}),f=!1;if(b>0){let a=52;(4===d.dayOfWeek||4===e.dayOfWeek)&&(a=53),f=b<=a}else{let a=52;(4===d.dayOfWeek||4===e.dayOfWeek)&&(a=53),f=-b<=a}if(f){let c=d.add({days:(4-d.dayOfWeek+7)%7}),f;if(b>0)f=c.subtract({days:3}).add({weeks:b-1});else{let a=4===d.dayOfWeek||4===e.dayOfWeek?53:52;f=c.subtract({days:3}).add({weeks:a+b})}if(this.opts.byDay?.length){let b=this.opts.byDay.map(a=>h3(a)).filter(a=>null!==a).map(a=>hr[a]).filter(Boolean);if(b.length){let c=b.map(a=>{let b=(a-f.dayOfWeek+7)%7;return f.add({days:b})}).sort((a,b)=>hl.ZonedDateTime.compare(a,b))[0];if(c&&hl.ZonedDateTime.compare(c,this.originalDtstart)>=0){a=c;break}}}else if(hl.ZonedDateTime.compare(f,this.originalDtstart)>=0){a=f;break}}c++}}if(this.opts.byDay?.length&&!this.opts.byWeekNo)if(this.opts.byDay.some(a=>/^[+-]?\d/.test(a))&&this.opts.byMonth&&("MINUTELY"===this.opts.freq||"SECONDLY"===this.opts.freq)){let b=this.opts.byMonth.filter(a=>"number"==typeof a).sort((a,b)=>a-b),c=!1;for(let d=a.year;d<=a.year+10&&!c;d++)for(let e of b){if(d===a.year&&e<a.month)continue;let b=a.with({year:d,month:e,day:1});for(let d of this.generateMonthlyOccurrences(b))if(hl.ZonedDateTime.compare(d,a)>=0){a=d.toPlainDate().equals(a.toPlainDate())?d:this.applyTimeOverride(d.with({hour:0,minute:0,second:0})),c=!0;break}if(c)break}}else{let b,c=this.opts.byDay.map(a=>h3(a)).filter(a=>null!==a);if("DAILY"===this.opts.freq&&c.length===this.opts.byDay.length){let d=this.findFirstMatchingDailyStep(a.dayOfWeek,this.opts.interval,c.map(a=>hr[a]));b=null===d?[]:[d*this.opts.interval]}else b=c.map(b=>(hr[b]-a.dayOfWeek+7)%7);b.length&&(a=a.add({days:Math.min(...b)}))}let{byHour:b,byMinute:c,bySecond:d}=this.opts;if("HOURLY"===this.opts.freq&&!b&&hl.ZonedDateTime.compare(a.with({hour:0,minute:0,second:0,microsecond:0,nanosecond:0}),this.originalDtstart)>0&&(a=a.with({hour:0,minute:0,second:0,microsecond:0,nanosecond:0})),"MINUTELY"===this.opts.freq&&!c&&hl.ZonedDateTime.compare(a.with({hour:0,minute:0,second:0,microsecond:0,nanosecond:0}),this.originalDtstart)>0&&(a=a.with({hour:0,minute:0,second:0,microsecond:0,nanosecond:0})),"SECONDLY"===this.opts.freq&&this.opts.byWeekNo?.length&&!d&&hl.ZonedDateTime.compare(a.with({hour:0,minute:0,second:0,microsecond:0,nanosecond:0}),this.originalDtstart)>0&&(a=a.with({hour:0,minute:0,second:0,microsecond:0,nanosecond:0})),b||c||d){for(let b of this.expandByTime(a))if(hl.ZonedDateTime.compare(b,this.originalDtstart)>=0)return b;a=this.applyTimeOverride(this.rawAdvance(a))}return a}matchesByDay(a){let{byDay:b,freq:c}=this.opts;if(!b)return!0;if(!this.hasOrdinalByDay)return this.simpleByDayIsoDays?.includes(a.dayOfWeek)??!1;for(let b of this.parsedByDayTokens??[]){if("DAILY"===c&&a.dayOfWeek===b.isoDay)return!0;if(0===b.ord){if(a.dayOfWeek===b.isoDay)return!0;continue}let d=a.month,e=a.with({day:1}),f=[];for(;e.month===d;)e.dayOfWeek===b.isoDay&&f.push(e.day),e=e.add({days:1});if(f[b.ord>0?b.ord-1:f.length+b.ord]===a.day)return!0}return!1}matchesByMonth(a){let{byMonth:b}=this.opts;if(!b)return!0;let c=b.filter(a=>"number"==typeof a);return 0===c.length||c.includes(a.month)}matchesNumericConstraint(a,b,c){return b.some(b=>a===(b>0?b:c+b+1))}matchesByMonthDay(a){let{byMonthDay:b}=this.opts;if(!b)return!0;let c=a.with({day:1}).add({months:1}).subtract({days:1}).day;return this.matchesNumericConstraint(a.day,b,c)}matchesByHour(a){return!this.opts.byHour||this.opts.byHour.includes(a.hour)}matchesByMinute(a){let{byMinute:b}=this.opts;return!b||b.includes(a.minute)}matchesBySecond(a){let{bySecond:b}=this.opts;return!b||b.includes(a.second)}matchesAll(a){return this.matchesByMonth(a)&&this.matchesByWeekNo(a)&&this.matchesByYearDay(a)&&this.matchesByMonthDay(a)&&this.matchesByDay(a)&&this.matchesByHour(a)&&this.matchesByMinute(a)&&this.matchesBySecond(a)}matchesByYearDay(a){let{byYearDay:b}=this.opts;if(!b)return!0;let c=a.dayOfYear,d=this.lastByYearDay(a);return this.matchesNumericConstraint(c,b,d)}lastByYearDay(a){return a.with({month:12,day:31}).dayOfYear}getIsoWeekInfo(a){let b="toPlainDate"in a?a.toPlainDate():a,c=b.add({days:4-b.dayOfWeek}),d=c.year,e=b.with({year:d,month:1,day:1}),f=e.add({days:(4-e.dayOfWeek+7)%7});return{week:Math.floor(c.since(f).days/7)+1,year:d}}matchesByWeekNo(a){let{byWeekNo:b}=this.opts;if(!b)return!0;let{week:c,year:d}=this.getIsoWeekInfo(a),e=a.with({year:d,month:1,day:1}),f=e.inLeapYear,g=4===e.dayOfWeek||f&&3===e.dayOfWeek?53:52;return b.some(a=>a>0?c===a:c===g+a+1)}hasPossibleYearDayWeekNoCombination(){if(!this.opts.byYearDay||!this.opts.byWeekNo)return!0;if("iso8601"===this.originalDtstart.calendarId||"gregory"===this.originalDtstart.calendarId){if("YEARLY"===this.opts.freq)return!0;let a=this.opts.byYearDay,b=this.opts.byWeekNo;for(let c=2e3;c<2400;c++){let d=this.isGregorianLeapYear(c)?366:365,e=h_(c,1,1);for(let c=0;c<a.length;c++){let f=a[c],g=f>0?f:d+f+1;if(g>=1&&g<=d){let{week:a,lastWeek:c}=hV(e+g-1);if(hR(a,b,c))return!0}}}return!1}if("YEARLY"===this.opts.freq){let a=this.originalDtstart.toPlainDate().with({month:1,day:1});for(let b=0;b<400;b++){if(this.yearlyWeekDates(a,!0).some(a=>this.matchesByYearDay(a)))return!0;a=a.add({years:1})}return!1}let a=this.originalDtstart.with({year:2e3,month:1,day:1,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0});for(let b=0;b<400;b++){let b=a.daysInYear;for(let c of this.opts.byYearDay){let d=c>0?c:b+c+1;if(d>=1&&d<=b&&this.matchesByWeekNo(a.add({days:d-1})))return!0}a=a.add({years:1})}return!1}yearlyDaysNeverMatch(){let{freq:a,byYearDay:b,byWeekNo:c,byDay:d,byMonthDay:e,byMonth:f,bySetPos:g,interval:h=1}=this.opts;if("YEARLY"!==a||!["iso8601","gregory"].includes(this.originalDtstart.calendarId))return!1;if(c){if(!e&&!b&&!f&&1===h&&(!g||g.includes(1)||g.includes(-1)))return!1}else if(!(d||e)||!b&&!(this.hasOrdinalByDay&&!f))return!1;if(void 0===this.yearlyDaysNeverMatchCache){let a=400/hO(h,400),{byHour:b,byMinute:d,bySecond:e}=this.opts,i=(b?.length||1)*(d?.length||1)*(e?.length||1),j=g?.reduce((a,b)=>Math.min(a,Math.abs(b)),1/0)??1,k=!0;if(!this.monthDaysWithSkip&&!(c&&this.hasOrdinalByDay)&&!f?.some(a=>"number"!=typeof a)&&this.timeSlots?.length){let b=this.originalDtstart.year;for(let c=0;k&&c<a;c++){let a=b+c*h;if(!Number.isSafeInteger(a)||a<=-271821||a>=275760){k=!1;break}k=this.getGregorianYearlyPattern(a).candidates<j}}else try{let b=this.originalDtstart.toPlainDate().with({month:1,day:1});for(let c=0;k&&c<a;c++)k=this.generateYearlyDateCandidates(b.add({years:c*h})).length*i<j}catch{k=!1}this.yearlyDaysNeverMatchCache=k}return this.yearlyDaysNeverMatchCache}options(){let{dtstart:a,until:b,rDate:c,exDate:d,temporal:e,...f}=this.cloneOptions();return{...f,...this.outputTemporal?{temporal:this.outputTemporal}:{},dtstart:this.toPublicDate(a),until:b?this.toPublicDate(b):void 0,rDate:c?this.toPublicDates(c):void 0,exDate:d?this.toPublicDates(d):void 0}}cloneOptions(){let{byHour:a,byMinute:b,bySecond:c,byDay:d,byMonth:e,byMonthDay:f,byYearDay:g,byWeekNo:h,bySetPos:i,rDate:j,exDate:k,...l}=this.opts;return{...l,byHour:a?[...a]:void 0,byMinute:b?[...b]:void 0,bySecond:c?[...c]:void 0,byDay:d?[...d]:void 0,byMonth:e?[...e]:void 0,byMonthDay:f?[...f]:void 0,byYearDay:g?[...g]:void 0,byWeekNo:h?[...h]:void 0,bySetPos:i?[...i]:void 0,rDate:j?[...j]:void 0,exDate:k?[...k]:void 0}}cloneUpdateOptions(a){let b={};return Object.prototype.hasOwnProperty.call(a,"byHour")&&(b.byHour=Array.isArray(a.byHour)?[...a.byHour]:a.byHour),Object.prototype.hasOwnProperty.call(a,"byMinute")&&(b.byMinute=Array.isArray(a.byMinute)?[...a.byMinute]:a.byMinute),Object.prototype.hasOwnProperty.call(a,"bySecond")&&(b.bySecond=Array.isArray(a.bySecond)?[...a.bySecond]:a.bySecond),Object.prototype.hasOwnProperty.call(a,"byDay")&&(b.byDay=Array.isArray(a.byDay)?[...a.byDay]:a.byDay),Object.prototype.hasOwnProperty.call(a,"byMonth")&&(b.byMonth=Array.isArray(a.byMonth)?[...a.byMonth]:a.byMonth),Object.prototype.hasOwnProperty.call(a,"byMonthDay")&&(b.byMonthDay=Array.isArray(a.byMonthDay)?[...a.byMonthDay]:a.byMonthDay),Object.prototype.hasOwnProperty.call(a,"byYearDay")&&(b.byYearDay=Array.isArray(a.byYearDay)?[...a.byYearDay]:a.byYearDay),Object.prototype.hasOwnProperty.call(a,"byWeekNo")&&(b.byWeekNo=Array.isArray(a.byWeekNo)?[...a.byWeekNo]:a.byWeekNo),Object.prototype.hasOwnProperty.call(a,"bySetPos")&&(b.bySetPos=Array.isArray(a.bySetPos)?[...a.bySetPos]:a.bySetPos),Object.prototype.hasOwnProperty.call(a,"rDate")&&(b.rDate=Array.isArray(a.rDate)?[...a.rDate]:a.rDate),Object.prototype.hasOwnProperty.call(a,"exDate")&&(b.exDate=Array.isArray(a.exDate)?[...a.exDate]:a.exDate),b}with(b){let c={...this.cloneOptions(),...b,...this.cloneUpdateOptions(b),tzid:b.tzid??this.opts.tzid,dtstart:b.dtstart??this.opts.dtstart},d=new a(c);if(d.opts.allDay&&b.dtstart&&void 0===b.allDay&&!d.hasDateValues()){let{allDay:b,...d}=c;return new a(d)}return d.readDateTimes=this.readDateTimes,d}dtstartIsOccurrence(){if(void 0!==this.dtstartIsOccurrenceCache)return this.dtstartIsOccurrenceCache;let b=this.matchesAll(this.originalDtstart);if(b&&this.opts.bySetPos?.length){let c=new a({...this.opts,temporal:this.outputTemporal,dtstart:this.originalDtstart,includeDtstart:!1,rDate:void 0,exDate:void 0}),d;try{c.allInternal(a=>(d=a.epochNanoseconds,!1))}catch{}b=d===this.originalDtstart.epochNanoseconds}return this.dtstartIsOccurrenceCache=b,b}addDtstartIfNeeded(a,b){if(this.includeDtstart&&!this.dtstartIsOccurrence()){if(b&&this.isExcluded(this.originalDtstart))return!0;if(b&&!b(this.originalDtstart,a.length)||(a.push(this.originalDtstart),this.shouldBreakForCountLimit(a.length)))return!1}return!0}canUseUtcLinearFastPath(){if(!this.canUseUtcCalendarFastPaths()||this.opts.rscale||this.opts.byMonth||this.opts.byMonthDay||this.opts.byYearDay||this.opts.byWeekNo||this.opts.bySetPos)return!1;switch(this.opts.freq){case"DAILY":return!this.hasOrdinalByDay&&(!this.opts.byHour||this.canUseEpochMillisecondsPrecisionFlag)&&(!this.opts.byMinute||this.canUseEpochMillisecondsPrecisionFlag)&&(!this.opts.bySecond||this.canUseEpochMillisecondsPrecisionFlag);case"HOURLY":case"MINUTELY":case"SECONDLY":return!this.opts.byDay&&!this.opts.byHour&&!this.opts.byMinute&&!this.opts.bySecond;default:return!1}}canUseUtcWeeklyFastPath(){return this.canUseUtcCalendarFastPaths()&&"WEEKLY"===this.opts.freq&&!this.opts.rscale&&!this.opts.byMonth&&!this.opts.byMonthDay&&!this.opts.byYearDay&&!this.opts.byWeekNo&&!this.opts.bySetPos&&(!this.opts.byHour||this.canUseEpochMillisecondsPrecisionFlag)&&(!this.opts.byMinute||this.canUseEpochMillisecondsPrecisionFlag)&&(!this.opts.bySecond||this.canUseEpochMillisecondsPrecisionFlag)&&!this.hasOrdinalByDay}canUseUtcMonthlyFastPath(){return this.canUseUtcCalendarFastPaths()&&"MONTHLY"===this.opts.freq&&!this.opts.rscale&&!this.opts.byYearDay&&!this.opts.byWeekNo&&this.canUseEpochMillisecondsPrecisionFlag&&this.hasSingleExpandedTimeSlot()&&!!(this.opts.byDay||this.opts.byMonthDay)}utcZdtFromEpochNanoseconds(a){return new hl.ZonedDateTime(a,"UTC",this.epochCalendarId)}utcZdtFromEpochMilliseconds(a){return this.utcZdtFromEpochNanoseconds(BigInt(a)*hA)}canUseUtcCalendarFastPaths(){return"UTC"===this.tzid&&this.originalDtstart.timeZoneId===this.tzid&&["iso8601","gregory"].includes(this.originalDtstart.calendarId)}canUseUtcEpochMillisecondsPrecision(){return this.canUseEpochMillisecondsPrecisionFlag}get timeSlots(){if(this.canUseEpochMillisecondsPrecisionFlag)return this.timeSlotsCache??=new hM(this.opts.byHour??[this.originalDtstart.hour],this.opts.byMinute??[this.originalDtstart.minute],this.opts.bySecond??[this.originalDtstart.second],this.originalDtstart.millisecond)}createNumericQueryPlan(a,b,c,d,e){let f=c(0),g=c(b-1);if(!f||!g||!h$(f.epochMilliseconds)||!h$(g.epochMilliseconds)||f.epochMilliseconds>g.epochMilliseconds)return null;let h=(a,b,f)=>{if(d)return Math.max(0,Math.min(f,d(a,b)));let g=hY(a,b),h=0,i=f;if(e)for(;h<i;){let a=h+Math.floor((i-h)/2),b=e(a);Number.isNaN(b)||b>=g?i=a:h=a+1}else for(;h<i;){let a=h+Math.floor((i-h)/2),b=c(a);!b||b.epochMilliseconds>=g?i=a:h=a+1}return h},i=this.opts.until?.epochNanoseconds,j=void 0===i?b:h(i,!0,b);return{kind:a,count:j,maximumCount:b,select:a=>!Number.isSafeInteger(a)||a<0||a>=b?null:c(a),epochAt:e?a=>!Number.isSafeInteger(a)||a<0||a>=b?0/0:e(a):void 0,lowerBound:(a,b)=>h(a,b,j)}}buildFixedStepNumericQueryPlan(a){let b;switch(this.opts.freq){case"HOURLY":b=36e5;break;case"MINUTELY":b=6e4;break;case"SECONDLY":b=1e3;break;default:return null}if(!["UTC","Etc/UTC","Etc/GMT"].includes(this.tzid)&&!/^[-+]\d{2}:?\d{2}(?::?\d{2})?$/.test(this.tzid)&&"HOURLY"===this.opts.freq&&1===this.opts.interval)return null;let c=this.originalDtstart.epochMilliseconds,d=b*this.opts.interval;if(!Number.isSafeInteger(d)||d<=0)return null;let e=a=>{let b=c+a*d;return h$(b)?b:0/0},f=BigInt(c)*hA,g=BigInt(d)*hA,h=BigInt(a);return this.createNumericQueryPlan("fixed-step",a,a=>{let b=e(a);return Number.isNaN(b)?null:{epochMilliseconds:b,periodIndex:a,occurrenceIndex:a}},(b,c)=>{let d=b-f,e=c?hW(d,g)+1n:hX(d,g);return e<=0n?0:e>=h?a:Number(e)},e)}resolveNumericWallMilliseconds(a){if(!h$(a))return null;if("UTC"===this.tzid)return a;let b=this.getZoneResolver().resolveWallEpochMs(a);return Number.isNaN(b)||!h$(b)?null:b}resolveNumericWallMsFast(a,b){if(!h$(a))return 0/0;if(!b)return a;let c=b.resolveWallEpochMs(a);return!Number.isNaN(c)&&h$(c)?c:0/0}numericQueryGapHazard(a,b){if("UTC"===this.tzid)return!1;let c=this.originalDtstart.epochMilliseconds;return b-c>632448e7||this.getZoneResolver().timeOfDayMayHitGap(a,c-864e5,b+864e5)}buildDailyNumericQueryPlan(a){let b=this.opts.interval,c=this.originalDtstart.epochMilliseconds,d="UTC"===this.tzid?c:this.wallMsOf(this.originalDtstart),e=Math.floor(d/864e5),f=h1(e),g=hP(this.simpleByDayIsoDays);if(!(this.opts.byHour||this.opts.byMinute||this.opts.bySecond)){let c=d-864e5*e,h=this.simpleByDayIsoDays?.length?this.findFirstMatchingDailyStep(f,b,this.simpleByDayIsoDays):0;if(null===h)return null;let i=7/hO(b,7),j=[];for(let a=0;a<i;a++)hQ(g,h2(f,(h+a)*b))&&j.push(a);if(0===j.length)return null;let k="UTC"===this.tzid,l=k?void 0:this.getZoneResolver(),m=j.length,n=k?a=>{let c=Math.floor(a/m),e=c*i+j[a-c*m],f=(h+e)*b;if(!Number.isSafeInteger(e)||!Number.isSafeInteger(f))return 0/0;let g=d+864e5*f;return h$(g)?g:0/0}:a=>{let c=Math.floor(a/m),e=c*i+j[a-c*m],f=(h+e)*b;return Number.isSafeInteger(e)&&Number.isSafeInteger(f)?this.resolveNumericWallMsFast(d+864e5*f,l):0/0},o=a=>{let c=Math.floor(a/m),e=c*i+j[a-c*m],f=(h+e)*b;if(!Number.isSafeInteger(e)||!Number.isSafeInteger(f))return null;let g=d+864e5*f,n=k?h$(g)?g:0/0:this.resolveNumericWallMsFast(g,l);return Number.isNaN(n)?null:{epochMilliseconds:n,periodIndex:e,occurrenceIndex:a}},p;if(k){let c=n(0),d=n(a-1),e=864e5*b,f=i*e;!Number.isNaN(c)&&!Number.isNaN(d)&&Number.isSafeInteger(f)&&f>0&&Number.isSafeInteger(d-c)&&(p=1===m&&1===i?(b,f)=>{let g=hY(b,f);if(g<=c)return 0;if(g>d)return a;let h=g-c,i=Math.ceil(h/e);return i>0&&(i-1)*e>=h?i--:i*e<h&&i++,i>=a?a:i}:(b,g)=>{let h=hY(b,g);if(h<=c)return 0;if(h>d)return a;let i=h-c,k=Math.floor(i/f),l=i-k*f;l<0?(k--,l+=f):l>=f&&(k++,l-=f);for(let b=0;b<m;b++)if(j[b]*e>=l){let c=k*m+b;return c>=a?a:c}let n=(k+1)*m;return n>=a?a:n})}let q=this.createNumericQueryPlan("daily",a,o,p,n),r=q?.select(a-1);return r&&this.numericQueryGapHazard(c,r.epochMilliseconds)?null:q}let h=this.timeSlots;if(!h?.length)return null;let i=h.length,j=this.simpleByDayIsoDays?.length?this.findFirstMatchingDailyStep(f,b,this.simpleByDayIsoDays):0;if(null===j)return null;let k=j*b,l=e+k,m=h2(f,k),n=7/hO(b,7),o=i;if(hQ(g,m)){let a=this.numericFirstPeriodSkip(i,a=>864e5*l+h.at(a));if(null===a)return null;o=a}let p=i-o,q=[];for(let a=0;a<n;a++)hQ(g,h2(m,(1+a)*b))&&q.push(a);let r=q.length*i;if(0===p&&0===r)return null;let s="UTC"===this.tzid,t=s?void 0:this.getZoneResolver(),u=s?a=>{if(a<p){let b=864e5*l+h.at(o+a);return h$(b)?b:0/0}if(0===r)return 0/0;let c=a-p,d=Math.floor(c/r),f=c-d*r,g=1+d*n+q[Math.floor(f/i)],j=k+g*b;if(!Number.isSafeInteger(g)||!Number.isSafeInteger(j))return 0/0;let m=(e+j)*864e5+h.at(f%i);return h$(m)?m:0/0}:a=>{if(a<p)return this.resolveNumericWallMsFast(864e5*l+h.at(o+a),t);if(0===r)return 0/0;let c=a-p,d=Math.floor(c/r),f=c-d*r,g=1+d*n+q[Math.floor(f/i)],j=k+g*b;return Number.isSafeInteger(g)&&Number.isSafeInteger(j)?this.resolveNumericWallMsFast((e+j)*864e5+h.at(f%i),t):0/0},v=a=>{if(a<p){let b=864e5*l+h.at(o+a),c=s?h$(b)?b:0/0:this.resolveNumericWallMsFast(b,t);return Number.isNaN(c)?null:{epochMilliseconds:c,periodIndex:0,occurrenceIndex:a}}if(0===r)return null;let c=a-p,d=Math.floor(c/r),f=c-d*r,g=1+d*n+q[Math.floor(f/i)],j=k+g*b;if(!Number.isSafeInteger(g)||!Number.isSafeInteger(j))return null;let m=(e+j)*864e5+h.at(f%i),u=s?h$(m)?m:0/0:this.resolveNumericWallMsFast(m,t);return Number.isNaN(u)?null:{epochMilliseconds:u,periodIndex:g,occurrenceIndex:a}},w;if(s){let c=u(0),d=u(a-1),e=864e5*b,f=n*e,g=864e5*l,j=(l+b)*864e5,k=h.at(i-1);if(!Number.isNaN(c)&&!Number.isNaN(d)&&Number.isSafeInteger(f)&&f>0&&Number.isSafeInteger(d-j)){let b=q.length;w=(l,m)=>{let n=hY(l,m);if(n<=c)return 0;if(n>d)return a;if(p>0&&n<=g+k){let b=h.lowerBound(n-g)-o;return b<=0?0:b>=a?a:b}if(0===r||n<=j)return p>=a?a:p;let s=n-j,t=Math.floor(s/f),u=s-t*f;u<0?(t--,u+=f):u>=f&&(t++,u-=f);for(let c=0;c<b;c++){let b=q[c]*e;if(b+k>=u){let d=p+t*r+c*i+h.lowerBound(u-b);return d>=a?a:d}}let v=p+(t+1)*r;return v>=a?a:v}}}let x=this.createNumericQueryPlan("daily",a,v,w,u),y=x?.select(a-1);return y&&this.numericQueryGapHazard(h,y.epochMilliseconds)?null:x}buildWeeklyNumericQueryPlan(a){let b=this.timeSlots;if(!b?.length)return null;let c=b.length,d=this.originalDtstart.epochMilliseconds,e="UTC"===this.tzid,f=Math.floor((e?d:this.wallMsOf(this.originalDtstart))/864e5),g=h1(f),h=hr[h3(this.opts.wkst||"MO")??"MO"]??1,i=(this.opts.byDay?[...this.allByDayIsoDays??[]]:[g]).map(a=>(a-h+7)%7).sort((a,b)=>a-b);if(0===i.length||!function(a){for(let b=1;b<a.length;b++)if(!(a[b]>a[b-1]))return!1;return!0}(i))return null;let j=f-(g-h+7)%7,k=i.length,l=k*c,m=(a,d)=>(a+i[Math.floor(d/c)])*864e5+b.at(d%c),n=this.numericFirstPeriodSkip(l,a=>m(j,a));if(null===n)return null;let o=l-n,p=7*this.opts.interval,q=e?void 0:this.getZoneResolver(),r=e?a=>{if(a<o){let b=m(j,n+a);return h$(b)?b:0/0}let b=a-o,c=1+Math.floor(b/l),d=c*p;if(!Number.isSafeInteger(c)||!Number.isSafeInteger(d))return 0/0;let e=m(j+d,b%l);return h$(e)?e:0/0}:a=>{if(a<o)return this.resolveNumericWallMsFast(m(j,n+a),q);let b=a-o,c=1+Math.floor(b/l),d=c*p;return Number.isSafeInteger(c)&&Number.isSafeInteger(d)?this.resolveNumericWallMsFast(m(j+d,b%l),q):0/0},s=a=>{if(a<o){let b=m(j,n+a),c=e?h$(b)?b:0/0:this.resolveNumericWallMsFast(b,q);return Number.isNaN(c)?null:{epochMilliseconds:c,periodIndex:0,occurrenceIndex:a}}let b=a-o,c=1+Math.floor(b/l),d=c*p;if(!Number.isSafeInteger(c)||!Number.isSafeInteger(d))return null;let f=m(j+d,b%l),g=e?h$(f)?f:0/0:this.resolveNumericWallMsFast(f,q);return Number.isNaN(g)?null:{epochMilliseconds:g,periodIndex:c,occurrenceIndex:a}},t;if(e){let d=r(0),e=r(a-1),f=864e5*p,g=864e5*j,h=(j+p)*864e5,m=b.at(c-1),q=g+864e5*i[k-1]+m;!Number.isNaN(d)&&!Number.isNaN(e)&&Number.isSafeInteger(f)&&f>0&&Number.isSafeInteger(e-h)&&(t=(j,p)=>{let r=hY(j,p);if(r<=d)return 0;if(r>e)return a;if(o>0&&r<=q){let d=r-g;for(let e=0;e<k;e++){let f=864e5*i[e];if(f+m>=d){let g=e*c+b.lowerBound(d-f)-n;return g<=0?0:g>=a?a:g}}}if(r<=h)return o>=a?a:o;let s=r-h,t=Math.floor(s/f),u=s-t*f;u<0?(t--,u+=f):u>=f&&(t++,u-=f);for(let d=0;d<k;d++){let e=864e5*i[d];if(e+m>=u){let f=o+t*l+d*c+b.lowerBound(u-e);return f>=a?a:f}}let v=o+(t+1)*l;return v>=a?a:v})}let u=this.createNumericQueryPlan("weekly",a,s,t,r),v=u?.select(a-1);return v&&this.numericQueryGapHazard(b,v.epochMilliseconds)?null:u}buildMonthlyNumericQueryPlan(a){let b=this.opts.interval;if(!this.timeSlots?.length||this.opts.byMonth?.some(a=>"number"!=typeof a)||this.opts.bySetPos&&new Set(this.opts.bySetPos).size!==this.opts.bySetPos.length)return null;let c=12*this.originalDtstart.year+(this.originalDtstart.month-1);return this.buildCalendarNumericQueryPlan("monthly",a,4800/hO(b,4800),a=>{let d=a*b,e=c+d;if(!Number.isSafeInteger(d)||!Number.isSafeInteger(e))return null;let f=Math.floor(e/12),g=e-12*f+1,h=this.getGregorianMonthlyPattern(f,g);return 0===h.count?h:(f<=-271820||f>=275759)&&!h$(864e5*h_(f,g,1))?hL:h},a=>{let d=c+a*b,e=Math.floor(d/12);return h_(e,d-12*e+1,1)})}numericFirstPeriodSkip(a,b){let c=this.originalDtstart.epochMilliseconds;if(0===a)return 0;if("UTC"===this.tzid||a>32){let d,e=b(0),f=b(a-1);if(!h$(e)||!h$(f))return null;if("UTC"===this.tzid)d=0;else{let a=this.getZoneResolver().wallSpanConstantOffsetMs(e,f);if(Number.isNaN(a)){let a=e-864e5,b=f+864e5;if(h$(a)&&h$(b)){let c=this.getZoneResolver();void 0===c.nextTransitionAfter(a,b)&&(d=c.offsetMsAt(a))}}else d=a}if(void 0!==d){let e=c+d,f=0,g=a;for(;f<g;){let a=f+Math.floor((g-f)/2);b(a)>=e?g=a:f=a+1}return f}}let d=a;for(let e=0;e<a;e++){let f=this.resolveNumericWallMilliseconds(b(e));if(null===f)return null;if(f>=c)d===a&&(d=e);else if(d!==a)return null}return d}buildCalendarNumericQueryPlan(a,b,c,d,e,f=!1){let g=this.timeSlots,h=g.length,i="UTC"===this.tzid?void 0:this.getZoneResolver(),j=(a,b,c)=>{let d=b.selected?b.selected[c]:c;return(a+b.dayOffsets[Math.floor(d/h)])*864e5+g.at(d%h)},k=d(0);if(!k||f&&this.yearlyCandidateEvaluationCount(k.candidates)>this.maxCandidateEvaluations)return null;let l=e(0),m=this.numericFirstPeriodSkip(k.count,a=>j(l,k,a));if(null===m)return null;let n=k.count-m,o=Math.max(0,b-n),p=[0],q=[0];for(let a=0;a<c&&p[a]<o;a++){let b=d(1+a);if(!b)return null;p.push(p[a]+b.count),f&&q.push(q[a]+this.yearlyCandidateEvaluationCount(b.candidates))}let r=p.length-1,s=r===c,t=p[r];if(0===t&&n<b)return null;if(f){let a=this.yearlyCandidateEvaluationCount(k.candidates);if(s&&o>0){let b=Math.floor(o/t),c=o%t;if(a+=b*q[r],c>0){let b=1;for(;p[b]<c;)b+=1;a+=q[b]}}else a+=q[r];if(a>this.maxCandidateEvaluations)return null}let u=this.createNumericQueryPlan(a,b,a=>{let b=0,f=k,g=l,h=m+a;if(a>=n){if(0===t)return null;let i=a-n,j=s?Math.floor(i/t):0,k=s?i-j*t:i;if(k>=t)return null;let l=1,m=r;for(;l<m;){let a=l+m>>>1;p[a]>k?m=a:l=a+1}let o=l-1;if(!Number.isSafeInteger(b=1+j*c+o))return null;let q=d(b);if(!q||(f=q,g=e(b),(h=k-p[o])>=f.count))return null}let o=this.resolveNumericWallMsFast(j(g,f,h),i);return Number.isNaN(o)?null:{epochMilliseconds:o,periodIndex:b,occurrenceIndex:a}},void 0,a=>{if(a<n)return this.resolveNumericWallMsFast(j(l,k,m+a),i);if(0===t)return 0/0;let b=a-n,f=s?Math.floor(b/t):0,g=s?b-f*t:b;if(g>=t)return 0/0;let h=1,o=r;for(;h<o;){let a=h+o>>>1;p[a]>g?o=a:h=a+1}let q=h-1,u=1+f*c+q;if(!Number.isSafeInteger(u))return 0/0;let v=d(u);if(!v)return 0/0;let w=g-p[q];return w>=v.count?0/0:this.resolveNumericWallMsFast(j(e(u),v,w),i)}),v=u?.select(b-1);return v&&this.numericQueryGapHazard(g,v.epochMilliseconds)?null:u}generateYearlyOccurrenceDaysUtc(a){if(this.hasOrdinalByDay&&!this.numericByMonths?.length){let b=this.isGregorianLeapYear(a)?366:365,c=this.gregorianIsoDayOfWeek(a,1,1),d=h2(c,b-1),e=new Set;for(let a of this.parsedByDayTokens??[]){if(0===a.ord)continue;let f=a.ord>0?1+(a.isoDay-c+7)%7+7*(a.ord-1):b-(d-a.isoDay+7)%7+7*(a.ord+1);f>=1&&f<=b&&e.add(f)}let f=h_(a,1,1);return[...e].sort((a,b)=>a-b).map(a=>f+a-1)}let b=!!(this.opts.byDay||this.opts.byMonthDay),c=this.numericByMonths?.length?[...this.numericByMonths].sort((a,b)=>a-b):b?[1,2,3,4,5,6,7,8,9,10,11,12]:[this.originalDtstart.month],d=[];for(let e of c){let c=h_(a,e,1);if(b)for(let b of this.generateMonthlyOccurrenceDaysUtc(a,e))d.push(c+b-1);else{let b=this.originalDtstart.day;b<=this.daysInGregorianMonth(a,e)&&d.push(c+b-1)}}return d}generateYearlyOccurrenceEpochsUtc(a){let b=this.generateYearlyOccurrenceDaysUtc(a);return b.every(a=>h$(864e5*a))?this.timeSlots.wallsForDays(0,b,this.opts.bySetPos):[]}yearlyCandidateEvaluationCount(a){let b=this.opts.bySetPos;if(!b?.length)return a;let c=0,d=0;for(let a of b)a>0?c=Math.max(c,a):d=Math.max(d,-a);return Math.min(a,c)+Math.min(a,d)}buildYearlyNumericQueryPlan(a){let b=this.opts.interval,c=this.timeSlots;if(!c?.length||this.opts.byMonth?.some(a=>"number"!=typeof a)||this.opts.byYearDay||this.opts.byWeekNo)return null;let d=!!(this.opts.byDay||this.opts.byMonthDay),e=!!this.opts.byMonth&&!d;if(!this.opts.byMonth&&!d&&1!==c.length||e&&(1!==c.length||this.opts.bySetPos)||this.hasOrdinalByDay&&!this.numericByMonths?.length&&(this.opts.byMonthDay||this.parsedByDayTokens?.some(a=>0===a.ord)))return null;let f=this.originalDtstart.year;return this.buildCalendarNumericQueryPlan("yearly",a,400/hO(b,400),a=>{let c=a*b,d=f+c;if(!Number.isSafeInteger(c)||!Number.isSafeInteger(d))return null;let e=d<=-271820||d>=275759,g=this.getGregorianYearlyPattern(d,e);if(0===g.count)return g;if(e){let a=h_(d,1,1),b=a+g.dayOffsets[0],c=a+g.dayOffsets[g.dayOffsets.length-1];if(!h$(864e5*b)||!h$(864e5*c))return hL}return g},a=>h_(f+a*b,1,1),d)}buildNumericQueryPlan(){let a=this.opts.count,b=this.opts.interval;if(void 0===a||!Number.isSafeInteger(a)||a<=0||!Number.isSafeInteger(b)||b<=0||!Number.isSafeInteger(this.maxIterations)||this.maxIterations<=0||1e6!==this.maxCandidateEvaluations||this.includeDtstart||void 0!==this.opts.rscale||!this.canUseEpochMillisecondsPrecisionFlag||this.originalDtstart.timeZoneId!==this.tzid||!["iso8601","gregory"].includes(this.originalDtstart.calendarId))return null;let c=!!(this.opts.byMonth||this.opts.byMonthDay||this.opts.byYearDay||this.opts.byWeekNo||this.opts.bySetPos);switch(this.opts.freq){case"HOURLY":case"MINUTELY":case"SECONDLY":return c||this.opts.byDay||this.opts.byHour||this.opts.byMinute||this.opts.bySecond?null:this.buildFixedStepNumericQueryPlan(a);case"DAILY":return c||this.hasOrdinalByDay?null:this.buildDailyNumericQueryPlan(a);case"WEEKLY":return c||this.hasOrdinalByDay?null:this.buildWeeklyNumericQueryPlan(a);case"MONTHLY":return this.opts.byYearDay||this.opts.byWeekNo||!(this.opts.byDay||this.opts.byMonthDay)?null:this.buildMonthlyNumericQueryPlan(a);case"YEARLY":return this.buildYearlyNumericQueryPlan(a);default:return null}}getNumericQueryPlan(){if(void 0!==this.numericQueryPlanCache)return this.numericQueryPlanCache;try{this.numericQueryPlanCache=this.buildNumericQueryPlan(),this.numericQueryPlanCache&&"UTC"!==this.tzid&&this.resolveNumericWallMilliseconds(this.wallMsOf(this.originalDtstart))!==this.originalDtstart.epochMilliseconds&&(this.numericQueryPlanCache=null)}catch{this.numericQueryPlanCache=null}return this.numericQueryPlanCache}buildPeriodQueryPlan(){let a=this.opts.interval;if(void 0!==this.opts.count||!Number.isSafeInteger(a)||a<=0||!Number.isSafeInteger(this.maxIterations)||this.maxIterations<=32||1e6!==this.maxCandidateEvaluations||this.includeDtstart||void 0!==this.opts.rscale||!this.canUseEpochMillisecondsPrecisionFlag||this.originalDtstart.timeZoneId!==this.tzid||!["iso8601","gregory"].includes(this.originalDtstart.calendarId))return null;let{freq:b,byDay:c,byMonth:d,byMonthDay:e,byYearDay:f,byWeekNo:g,bySetPos:h}=this.opts,i=!!(d||e||f||g||h),j=!!(this.opts.byHour||this.opts.byMinute||this.opts.bySecond);if("HOURLY"===b||"MINUTELY"===b||"SECONDLY"===b){if(i||c||j||!["UTC","Etc/UTC","Etc/GMT"].includes(this.tzid)&&!/^[-+]\d{2}:?\d{2}(?::?\d{2})?$/.test(this.tzid)&&"HOURLY"===b&&1===a)return null;let d=("HOURLY"===b?36e5:"MINUTELY"===b?6e4:1e3)*a;return Number.isSafeInteger(d)?{stepMilliseconds:d,candidatesPerPeriod:1,periodOfWall:()=>0}:null}let k=Math.floor(("UTC"===this.tzid?this.originalDtstart.epochMilliseconds:this.wallMsOf(this.originalDtstart))/864e5),l=this.timeSlots;switch(b){case"DAILY":{if(f||g||this.hasOrdinalByDay||!l?.length||d?.some(a=>"number"!=typeof a))return null;let b=this.simpleByDayIsoDays;if(b?.length&&null===this.findFirstMatchingDailyStep(h1(k),a,b))return null;let c=this.simpleByDayMask,i=this.numericByMonthMask,j=!!(0!==i||e?.length),m=h?.length?hN(l.length,h):void 0,n={dayOffsets:[0],candidates:l.length,count:m?m.length:l.length,selected:m};return{candidatesPerPeriod:h?.length?2*l.length:l.length,periodOfWall:b=>Math.floor((Math.floor(b/864e5)-k)/a),patternForPeriod:b=>{let d=k+b*a;if(!Number.isSafeInteger(d))return null;if(0!==c&&!(c&1<<h1(d)-1))return hL;if(j){let a=hT(d);if(0!==i&&!(i&1<<a.month)||e&&!hR(a.day,e,a.daysInMonth))return hL}return n},baseDayForPeriod:b=>k+b*a,rankedPeriodWallSpan:h?.length?b=>{let c=k+b*a;if(!Number.isSafeInteger(c))return null;let d=864e5*c;return[d,d+864e5]}:void 0}}case"WEEKLY":{if(i||this.hasOrdinalByDay||!l?.length)return null;let b=h1(k),d=hr[h3(this.opts.wkst||"MO")??"MO"]??1,e=(c?[...this.allByDayIsoDays??[]]:[b]).map(a=>(a-d+7)%7).sort((a,b)=>a-b);if(0===e.length)return null;let f=k-(b-d+7)%7,g=7*a,h={dayOffsets:e,candidates:e.length*l.length,count:e.length*l.length};return{candidatesPerPeriod:e.length*l.length,periodOfWall:a=>Math.floor((Math.floor(a/864e5)-f)/g),patternForPeriod:a=>Number.isSafeInteger(f+a*g)?h:null,baseDayForPeriod:a=>f+a*g}}case"MONTHLY":{if(f||g||!l?.length||d?.some(a=>"number"!=typeof a))return null;let b=12*this.originalDtstart.year+(this.originalDtstart.month-1);return{candidatesPerPeriod:62*l.length,periodOfWall:c=>{let{year:d,month:e}=h0(Math.floor(c/864e5));return Math.floor((12*d+e-1-b)/a)},patternForPeriod:c=>{let d=b+c*a;if(!Number.isSafeInteger(d))return null;let e=Math.floor(d/12),f=d-12*e+1;return(e<=-271820||e>=275759)&&!h$(864e5*h_(e,f,1))?null:this.getGregorianMonthlyPattern(e,f)},baseDayForPeriod:c=>{let d=b+c*a,e=Math.floor(d/12);return h_(e,d-12*e+1,1)},rankedPeriodWallSpan:h?c=>{let d=b+c*a;if(!Number.isSafeInteger(d))return null;let e=Math.floor(d/12),f=d-12*e+1,g=864e5*h_(e,f,1);return h$(g)?[g,g+864e5*this.daysInGregorianMonth(e,f)]:null}:void 0}}case"YEARLY":{if(f||g||!l?.length||d?.some(a=>"number"!=typeof a)||!(c||e)&&(1!==l.length||d&&h)||this.hasOrdinalByDay&&!this.numericByMonths?.length&&(e||this.parsedByDayTokens?.some(a=>0===a.ord||Math.abs(a.ord)>52)))return null;let b=this.originalDtstart.year,i=c=>{let d=b+c*a;return Number.isSafeInteger(d)&&d>-271821&&d<275760?d:null};return{candidatesPerPeriod:732*l.length,periodOfWall:c=>Math.floor((h0(Math.floor(c/864e5)).year-b)/a),patternForPeriod:a=>{let b=i(a);return null===b?null:this.getGregorianYearlyPattern(b)},baseDayForPeriod:c=>h_(b+c*a,1,1),rankedPeriodWallSpan:h?a=>{let b=i(a);return null===b?null:[864e5*h_(b,1,1),864e5*h_(b+1,1,1)]}:void 0}}}return null}getPeriodQueryPlan(){if(void 0!==this.periodQueryPlanCache)return this.periodQueryPlanCache;try{this.periodQueryPlanCache=this.buildPeriodQueryPlan(),this.periodQueryPlanCache&&"UTC"!==this.tzid&&this.resolveNumericWallMilliseconds(this.wallMsOf(this.originalDtstart))!==this.originalDtstart.epochMilliseconds&&(this.periodQueryPlanCache=null)}catch{this.periodQueryPlanCache=null}return this.periodQueryPlanCache}findFirstMatchingDailyStep(a,b,c){let d=a;for(let a=0;a<7;a++){if(c.includes(d))return a;d=h2(d,b)}return null}firstExpandedEpochMs(a){let b=this.originalDtstart.epochMilliseconds;return a?Math.max(b,a.epochMilliseconds):b}allUtcFastPath(a,b,c){if(this.canUseUtcLinearFastPath())switch(this.opts.freq){case"DAILY":return this.opts.byHour||this.opts.byMinute||this.opts.bySecond?this._allUtcDailyExpanded(b,a):this._allUtcDailySimple(a);case"HOURLY":return this._allUtcFixedStepSimple(hD*BigInt(this.opts.interval),a);case"MINUTELY":return this._allUtcFixedStepSimple(hC*BigInt(this.opts.interval),a);case"SECONDLY":return this._allUtcFixedStepSimple(hB*BigInt(this.opts.interval),a)}return this.canUseUtcMonthlyFastPath()?this._allUtcMonthlyByDayOrMonthDay(a,b):this.canUseUtcWeeklyFastPath()?this.opts.byHour||this.opts.byMinute||this.opts.bySecond?this._allUtcWeeklyExpanded(b,a):this._allUtcWeeklySimple(a):this.canUseUtcCalendarFastPaths()&&!this.opts.rscale&&this.canUseEpochMillisecondsPrecisionFlag?this._allGregorianCalendarFastPath(!0,a,b,c):null}_allUtcFixedStepSimple(a,b){let c=[];if(!this.addDtstartIfNeeded(c,b))return c;let d=this.maxIterations,e=this.opts.count,f=0;if(this.canUseUtcEpochMillisecondsPrecision()){let g=this.getOriginalDtstartEpochMs(),h=Number(a/hA),i=this.opts.until?.epochMilliseconds;for(;;){if(++f>d)throw Error(`Maximum iterations (${d}) exceeded in all()`);if(void 0!==i&&g>i)break;let a=this.utcZdtFromEpochMilliseconds(g);if(b&&!b(a,c.length)||(c.push(a),void 0!==e&&c.length>=e))break;g+=h}return c}let g=this.originalDtstart.epochNanoseconds,h=this.opts.until?.epochNanoseconds;for(;;){if(++f>d)throw Error(`Maximum iterations (${d}) exceeded in all()`);if(void 0!==h&&g>h)break;let i=this.utcZdtFromEpochNanoseconds(g);if(b&&!b(i,c.length)||(c.push(i),void 0!==e&&c.length>=e))break;g+=a}return c}_allUtcDailySimple(a){let b=[];if(!this.addDtstartIfNeeded(b,a))return b;let c=this.opts.interval,d=this.simpleByDayIsoDays,e=this.simpleByDayMask,f=this.maxIterations,g=this.opts.count,h=this.maxCandidateEvaluations+ +(b.length>0),i=0;if(this.canUseUtcEpochMillisecondsPrecision()){let j=864e5*c,k=this.opts.until?.epochMilliseconds,l=this.getOriginalDtstartEpochMs(),m=this.originalDtstart.dayOfWeek;if(d?.length){let a=this.findFirstMatchingDailyStep(m,c,d);if(null===a)return b;l+=a*j,m=h2(m,a*c)}for(;;){if(++i>f)throw Error(`Maximum iterations (${f}) exceeded in all()`);if(void 0!==k&&l>k)break;if(0===e||e&1<<m-1){if(a){b.length+1>h&&this.assertCandidateBudget(this.maxCandidateEvaluations+1);let c=this.utcZdtFromEpochMilliseconds(l);if(!a(c,b.length))break;b.push(c)}else b.push(this.utcZdtFromEpochMilliseconds(l)),b.length>h&&this.assertCandidateBudget(this.maxCandidateEvaluations+1);if(void 0!==g&&b.length>=g)break}l+=j,m=h2(m,c)}return b}let j=BigInt(c)*hE,k=this.opts.until?.epochNanoseconds,l=this.originalDtstart.epochNanoseconds,m=this.originalDtstart.dayOfWeek;if(d?.length){let a=this.findFirstMatchingDailyStep(m,c,d);if(null===a)return b;l+=BigInt(a)*j,m=h2(m,a*c)}for(;;){if(++i>f)throw Error(`Maximum iterations (${f}) exceeded in all()`);if(void 0!==k&&l>k)break;if(0===e||e&1<<m-1){if(a){b.length+1>h&&this.assertCandidateBudget(this.maxCandidateEvaluations+1);let c=this.utcZdtFromEpochNanoseconds(l);if(!a(c,b.length))break;b.push(c)}else b.push(this.utcZdtFromEpochNanoseconds(l)),b.length>h&&this.assertCandidateBudget(this.maxCandidateEvaluations+1);if(void 0!==g&&b.length>=g)break}l+=j,m=h2(m,c)}return b}_allUtcDailyExpanded(a,b){let c=[];if(!this.addDtstartIfNeeded(c,b))return c;let d=this.timeSlots,e=d.length,f=this.getOriginalDtstartEpochMs(),g=this.firstExpandedEpochMs(a),h=this.opts.until?.epochMilliseconds,i=void 0===h?void 0:Math.floor(h/864e5),j=this.opts.interval,k=this.simpleByDayIsoDays,l=this.simpleByDayMask,m=this.maxIterations,n=this.opts.count,o=this.maxCandidateEvaluations+ +(c.length>0),p=Math.floor(f/864e5),q=this.originalDtstart.dayOfWeek;if(k?.length){let a=this.findFirstMatchingDailyStep(q,j,k);if(null===a)return c;let b=a*j;p+=b,q=h2(q,b)}let r=0;for(;;){if(void 0!==i&&p>i)return c;if(++r>m)throw Error(`Maximum iterations (${m}) exceeded in all()`);if(0===l||l&1<<q-1){let a=864e5*p,f=d.lowerBound(g-a);for(let g=f;g<e;g++){let e=a+d.at(g);if(void 0!==h&&e>h)return c;if(b){c.length+1>o&&this.assertCandidateBudget(this.maxCandidateEvaluations+1);let a=this.utcZdtFromEpochMilliseconds(e);if(!b(a,c.length))return c;c.push(a)}else c.push(this.utcZdtFromEpochMilliseconds(e)),c.length>o&&this.assertCandidateBudget(this.maxCandidateEvaluations+1);if(void 0!==n&&c.length>=n)return c}}p+=j,q=h2(q,j)}}_allUtcWeeklySimple(a){let b=[];if(!this.addDtstartIfNeeded(b,a))return b;let c=this.originalDtstart,d=hr[h3(this.opts.wkst||"MO")??"MO"]??1,e=(this.opts.byDay?[...this.allByDayIsoDays??[]]:[c.dayOfWeek]).map(a=>(a-d+7)%7).sort((a,b)=>a-b),f=(c.dayOfWeek-d+7)%7,g=this.maxIterations,h=this.opts.count,i=this.maxCandidateEvaluations+ +(b.length>0),j=0;if(this.canUseUtcEpochMillisecondsPrecision()){let c=this.getOriginalDtstartEpochMs(),d=this.opts.until?.epochMilliseconds,k=6048e5*this.opts.interval,l=c-864e5*f,m=e.length;for(;;){if(++j>g)throw Error(`Maximum iterations (${g}) exceeded in all()`);for(let f=0;f<m;f++){let g=l+864e5*e[f];if(!(g<c)){if(void 0!==d&&g>d)return b;if(a){b.length+1>i&&this.assertCandidateBudget(this.maxCandidateEvaluations+1);let c=this.utcZdtFromEpochMilliseconds(g);if(!a(c,b.length))return b;b.push(c)}else b.push(this.utcZdtFromEpochMilliseconds(g)),b.length>i&&this.assertCandidateBudget(this.maxCandidateEvaluations+1);if(void 0!==h&&b.length>=h)return b}}l+=k}}let k=c.epochNanoseconds,l=this.opts.until?.epochNanoseconds,m=BigInt(this.opts.interval)*hF,n=k-BigInt(f)*hE;for(;;){if(++j>g)throw Error(`Maximum iterations (${g}) exceeded in all()`);for(let c of e){let d=n+BigInt(c)*hE;if(!(d<k)){if(void 0!==l&&d>l)return b;if(a){b.length+1>i&&this.assertCandidateBudget(this.maxCandidateEvaluations+1);let c=this.utcZdtFromEpochNanoseconds(d);if(!a(c,b.length))return b;b.push(c)}else b.push(this.utcZdtFromEpochNanoseconds(d)),b.length>i&&this.assertCandidateBudget(this.maxCandidateEvaluations+1);if(void 0!==h&&b.length>=h)return b}}n+=m}}_allUtcWeeklyExpanded(a,b){let c=[];if(!this.addDtstartIfNeeded(c,b))return c;let d=this.originalDtstart,e=this.getOriginalDtstartEpochMs(),f=this.firstExpandedEpochMs(a),g=Math.floor(e/864e5),h=this.opts.until?.epochMilliseconds,i=void 0===h?void 0:Math.floor(h/864e5),j=this.timeSlots,k=j.length,l=hr[h3(this.opts.wkst||"MO")??"MO"]??1,m=(this.opts.byDay?[...this.allByDayIsoDays??[]]:[d.dayOfWeek]).map(a=>(a-l+7)%7).sort((a,b)=>a-b),n=m.length,o=(d.dayOfWeek-l+7)%7,p=7*this.opts.interval,q=this.maxIterations,r=this.opts.count,s=this.maxCandidateEvaluations+ +(c.length>0),t=g-o,u=0;for(;;){if(void 0!==i&&t>i)return c;if(++u>q)throw Error(`Maximum iterations (${q}) exceeded in all()`);for(let a=0;a<n;a++){let d=(t+m[a])*864e5,e=j.lowerBound(f-d);for(let a=e;a<k;a++){let e=d+j.at(a);if(void 0!==h&&e>h)return c;if(b){c.length+1>s&&this.assertCandidateBudget(this.maxCandidateEvaluations+1);let a=this.utcZdtFromEpochMilliseconds(e);if(!b(a,c.length))return c;c.push(a)}else c.push(this.utcZdtFromEpochMilliseconds(e)),c.length>s&&this.assertCandidateBudget(this.maxCandidateEvaluations+1);if(void 0!==r&&c.length>=r)return c}}t+=p}}hasSingleExpandedTimeSlot(){return(this.opts.byHour?.length??1)===1&&(this.opts.byMinute?.length??1)===1&&(this.opts.bySecond?.length??1)===1}buildMonthlyOccurrenceOnDay(a,b){let c=a.day===b?a:a.with({day:b});return this.applyTimeOverride(c)}applyBySetPosToSortedList(a){let{bySetPos:b}=this.opts;if(!b||!b.length||0===a.length)return a;let c=[],d=a.length;for(let e of b){let b=e>0?e-1:d+e;b>=0&&b<d&&c.push(a[b])}return c}isGregorianLeapYear(a){return a%4==0&&(a%100!=0||a%400==0)}daysInGregorianMonth(a,b){return 2===b&&this.isGregorianLeapYear(a)?29:hw[b-1]}gregorianIsoDayOfWeek(a,b,c){let d=a;b<3&&--d;let e=((d+Math.floor(d/4)-Math.floor(d/100)+Math.floor(d/400)+hz[b-1]+c)%7+7)%7;return 0===e?7:e}monthIndexToYearMonth(a){let b=Math.floor(a/12);return{year:b,month:a-12*b+1}}getGregorianMonthlyPattern(a,b){if(0!==this.numericByMonthMask&&!(this.numericByMonthMask&1<<b))return hL;let c=this.daysInGregorianMonth(a,b),d=this.timeSlots;if(!this.opts.byDay&&!this.opts.byMonthDay){let a=this.originalDtstart.day;if(a>c)return hL;let b=c-28,e=this.gregorianPeriodPatterns??=[],f=e[b];if(!f){let c=[a-1],g=d.length,h=this.opts.bySetPos;if(h?.length){let a=hN(g,h);f={dayOffsets:c,candidates:g,count:a.length,selected:a}}else f={dayOffsets:c,candidates:g,count:g};e[b]=f}return f}let e=this.opts.byDay?this.gregorianIsoDayOfWeek(a,b,1):1,f=(c-28)*7+e-1,g=this.gregorianPeriodPatterns??=[],h=g[f];if(!h){let a=this.expandedMonthDays(c,e);if(0===a.length)h=hL;else{let b=Array(a.length);for(let c=0;c<a.length;c++)b[c]=a[c]-1;let c=b.length*d.length,e=this.opts.bySetPos;if(e?.length){let a=hN(c,e);h={dayOffsets:b,candidates:c,count:a.length,selected:a}}else h={dayOffsets:b,candidates:c,count:c}}g[f]=h}return h}matchesYearlyByDayInteger(a,b,c,d,e){if(!this.opts.byDay)return!0;let f=this.parsedByDayTokens;if(!f?.length)return!1;let g=!!this.opts.byMonth,h=g?b:d,i=g?c:e;for(let b=0;b<f.length;b++){let c=f[b];if(a===c.isoDay&&(0===c.ord||(c.ord>0?Math.ceil(h/7):-Math.ceil((i-h+1)/7))===c.ord))return!0}return!1}yearlyWeekOffsets(a,b,c,d,e){let f=this.opts.byWeekNo,g=hr[this.opts.wkst||"MO"],h=hU(a,g),i=h2(a,b),j=b+hU(i,g),k=(j-h)/7,l=(this.opts.byDay?.length?this.allByDayIsoDays??[]:e?[1,2,3,4,5,6,7]:[this.originalDtstart.dayOfWeek]).map(a=>(a-g+7)%7),m=[],n=a=>{for(let c of l){let d=a+c;d>=0&&d<b&&m.push(d)}};if(h>0){let b=(h-(hU(h2(a,-c),g)-c))/7;hR(b,f,b)&&n(h-7)}for(let a of f){let b=a>0?a-1:k+a;b>=0&&b<k&&n(h+7*b)}return j<b&&hR(1,f,(b+d+hU(h2(i,d),g)-j)/7)&&n(j),m}buildGregorianYearlyDayOffsets(a,b,c){let d=b?366:365,e=b?hy:hx,{byDay:f,byMonth:g,byMonthDay:h,byYearDay:i,byWeekNo:j}=this.opts,k=this.numericByMonthMask,l=!!i&&!j,m=!!j&&!!(h||i),n=[];if(f&&!this.hasOrdinalByDay&&!g&&!h&&!i&&!j){let a=c;for(let b=0;b<d;b++)this.allByDayMask&1<<a-1&&n.push(b),a=7===a?1:a+1;return n}if(!this.hasOrdinalByDay||g||j||l){if(!i&&!j){let a=!!(f||h),b=this.numericByMonths?.length?[...this.numericByMonths].sort((a,b)=>a-b):a?[1,2,3,4,5,6,7,8,9,10,11,12]:[this.originalDtstart.month];for(let d=0;d<b.length;d++){let g=b[d],h=e[g-1],i=e[g]-h;if(a){let a=f?h2(c,h):1,b=(i-28)*7+a-1,d=this.gregorianMonthDayPatterns??=[],e=d[b]??=this.expandedMonthDays(i,a);for(let a=0;a<e.length;a++)n.push(h+e[a]-1)}else{let a=this.originalDtstart.day;a<=i&&n.push(h+a-1)}}}}else{let a=h2(c,d-1),e=this.parsedByDayTokens??[];for(let b=0;b<e.length;b++){let f=e[b];if(0===f.ord){let a=(f.isoDay-c+7)%7;for(;a<d;)n.push(a),a+=7}else{let b=f.ord>0?(f.isoDay-c+7)%7+7*(f.ord-1):d-1-(a-f.isoDay+7)%7+7*(f.ord+1);b>=0&&b<d&&n.push(b)}}if(h?.length){let a=0;for(let c=0;c<n.length;c++){let d=n[c],{day:e,daysInMonth:f}=hS(b,d+1);hR(e,h,f)&&(n[a++]=d)}n.length=a}}if(i&&!m)for(let a=0;a<i.length;a++){let e=i[a],f=e>0?e:d+e+1;if(f<=0||f>d)continue;let{month:g,day:j,daysInMonth:m}=hS(b,f);if(!(0!==k&&!(k&1<<g))){if(l){if(h&&!hR(j,h,m))continue;let a=h2(c,f-1);if(!this.matchesYearlyByDayInteger(a,j,m,f,d))continue}n.push(f-1)}}if(j&&(n=this.yearlyWeekOffsets(c,d,this.isGregorianLeapYear(a-1)?366:365,this.isGregorianLeapYear(a+1)?366:365,m),k||m)){let a=0;for(let c of n)if(!(i&&!hR(c+1,i,d))){if(k||h){let{month:a,day:d,daysInMonth:e}=hS(b,c+1);if(k&&!(k&1<<a)||h&&!hR(d,h,e))continue}n[a++]=c}n.length=a}if(n.length>1){n.sort((a,b)=>a-b);let a=1;for(let b=1;b<n.length;b++)n[b]!==n[a-1]&&(n[a++]=n[b]);n.length=a}return n}getGregorianYearlyPattern(a,b=!1,c){let d=this.isGregorianLeapYear(a),e=this.gregorianIsoDayOfWeek(a,1,1),f=b?void 0:c??(this.gregorianPeriodPatterns??=[]),g=7*!!d+e-1;if(this.opts.byWeekNo&&!d){let b=(e-hr[this.opts.wkst||"MO"]+7)%7+1;6===b&&this.isGregorianLeapYear(a-1)&&(g=14),2===b&&this.isGregorianLeapYear(a+1)&&(g=15)}let h=f?.[g];if(h)return h;let i=this.buildGregorianYearlyDayOffsets(a,d,e),j=this.timeSlots.length,k=i.length*j,l=this.opts.bySetPos,m=hL;if(k&&l?.length){if(!b){let a=0,b=0;for(let c of l)a=Math.max(a,c),b=Math.max(b,-c);let c=Math.ceil(a/j),d=Math.ceil(b/j);c+d<i.length&&(i=i.slice(0,c).concat(i.slice(i.length-d)))}let a=hN(i.length*j,l);m={dayOffsets:i,candidates:k,count:a.length,selected:a}}else k&&(m={dayOffsets:i,candidates:k,count:k});return f&&(f[g]=m),m}generateMonthlyOccurrenceDaysUtc(a,b){if(0!==this.numericByMonthMask&&!(this.numericByMonthMask&1<<b))return[];let c=this.daysInGregorianMonth(a,b);if(!this.opts.byDay&&!this.opts.byMonthDay){let a=this.originalDtstart.day;return a<=c?[a]:[]}let d=this.opts.byDay?this.gregorianIsoDayOfWeek(a,b,1):1,e=(c-28)*7+d-1,f=this.gregorianMonthDayPatterns??=[];return f[e]??=this.expandedMonthDays(c,d)}expandedMonthDays(a,b){let c=this.opts.byMonthDay,d=[];c&&c.length>0&&(d=[...new Set(d=c.map(b=>b>0?b:a+b+1).filter(b=>b>=1&&b<=a))].sort((a,b)=>a-b));let e=this.parsedByDayTokens;if(!e?.length)return d;let f=h2(b,a-1),g=new Set;for(let{ord:c,isoDay:d}of e)if(0===c){let c=1+(d-b+7)%7;for(;c<=a;)g.add(c),c+=7}else{let e;(e=c>0?1+(d-b+7)%7+7*(c-1):a-(f-d+7)%7+7*(c+1))>=1&&e<=a&&g.add(e)}let h=[...g].sort((a,b)=>a-b);if(c&&c.length>0){if(0===d.length)return[];let a=new Set(d);h=h.filter(b=>a.has(b))}return h}generateMonthlyOccurrenceEpochsUtc(a,b){let c=this.generateMonthlyOccurrenceDaysUtc(a,b);if(0===c.length)return[];let d=h_(a,b,1);return h$(864e5*d)?this.timeSlots.wallsForDays(d-1,c,this.opts.bySetPos):[]}_allUtcMonthlyByDayOrMonthDay(a,b){let c=[];if(!this.addDtstartIfNeeded(c,a))return c;let d=this.getOriginalDtstartEpochMs(),e=b?Math.max(d,b.epochMilliseconds):d,f=this.opts.until?.epochMilliseconds,g=void 0===f?void 0:(()=>{let{year:a,month:b}=h0(Math.floor(f/864e5));return 12*a+b-1})(),h=this.timeSlots.at(0),i=this.opts.interval,j=this.maxIterations,k=this.opts.count,l=this.maxCandidateEvaluations,m=this.opts.bySetPos,n=0,o=0;if(m?.length)for(let a=0;a<m.length;a++){let b=m[a];b>0?n=Math.max(n,b):o=Math.max(o,-b)}let p=0,q=0,r=12*this.originalDtstart.year+(this.originalDtstart.month-1);for(;;){if(void 0!==g&&r>g)return c;if(++q>j)throw Error(`Maximum iterations (${j}) exceeded in all()`);let b=Math.floor(r/12),d=r-12*b+1,m=this.getGregorianMonthlyPattern(b,d);if(m.count>0){let g=864e5*h_(b,d,1)+h;if(!h$(g)){r+=i;continue}let j=m.dayOffsets;if(m.selected){(p+=Math.min(m.candidates,n)+Math.min(m.candidates,o))>l&&this.assertCandidateBudget(p);let b=m.selected;for(let d=0;d<b.length;d++){let h=g+864e5*j[b[d]];if(h<e)continue;if(void 0!==f&&h>f)return c;let i=this.utcZdtFromEpochMilliseconds(h);if(a&&!a(i,c.length)||(c.push(i),void 0!==k&&c.length>=k))return c}}else for(let b=0;b<j.length;b++){let d=g+864e5*j[b];if(!(d<e)){if(void 0!==f&&d>f)return c;if(a){++p>l&&this.assertCandidateBudget(p);let b=this.utcZdtFromEpochMilliseconds(d);if(!a(b,c.length))return c;c.push(b)}else c.push(this.utcZdtFromEpochMilliseconds(d)),++p>l&&this.assertCandidateBudget(p);if(void 0!==k&&c.length>=k)return c}}}r+=i}}visitGregorianPeriod(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){let s=b.length;if(0===s)return 1;let t=d.length,u=s*t;if(!e&&t>1&&(o.maximumWork+=(r??u)*(k&&l?2:1),o.maximumWork>j))return -1;let v=o.skipEmitBelowMs,w=(a+b[0])*864e5+d.at(0),x=(a+b[s-1])*864e5+d.at(t-1);if(!h$(w)||!h$(x))return -1;let y=e?0:f.wallSpanConstantOffsetMs(w,x);if(!(k>0||l>0)){if(!Number.isNaN(y)){if(x-y<g)return 1;if(void 0!==h&&w-y>h)return 0;let c=g+y,f=0,k=0;if(w<c){let e=d.at(t-1),g=0,h=s;for(;g<h;){let d=g+h>>1;(a+b[d])*864e5+e<c?g=d+1:h=d}if((f=g)>=s)return 1;k=d.lowerBound(c-(a+b[f])*864e5)}if(void 0!==v&&x-y<v&&(void 0===h||x-y<=h)){let a=(s-f)*t-k;return void 0!==i&&o.emitted+a>=i?(o.evaluated+=i-o.emitted,o.evaluated>j&&this.assertCandidateBudget(o.evaluated),o.emitted=i,0):(o.evaluated+=a,o.evaluated>j&&this.assertCandidateBudget(o.evaluated),o.emitted+=a,1)}for(let c=f;c<s;c++){let g=(a+b[c])*864e5-y,l=c===f?k:0;for(let a=l;a<t;a++){let b=g+d.at(a);if(void 0!==h&&b>h)return 0;if(void 0!==v&&b<v){if(++o.evaluated>j&&this.assertCandidateBudget(o.evaluated),o.emitted++,void 0!==i&&o.emitted>=i)return 0;continue}if(q){++o.evaluated>j&&this.assertCandidateBudget(o.evaluated);let a=e?this.utcZdtFromEpochMilliseconds(b):this.zdtFromEpochMs(b);if(!q(a,o.emitted))return 0;p.push(a),o.emitted++}else p.push(e?this.utcZdtFromEpochMilliseconds(b):this.zdtFromEpochMs(b)),o.emitted++,++o.evaluated>j&&this.assertCandidateBudget(o.evaluated);if(void 0!==i&&o.emitted>=i)return 0}}return 1}if(x+648e5<g)return 1;if(void 0!==h&&w-648e5>h)return 0;let c=d.at(0),k=d.at(t-1);for(let e=0;e<s;e++){let l=(a+b[e])*864e5;if(l+k+648e5<g)continue;if(void 0!==h&&l+c-648e5>h)return 0;let m=f.wallSpanConstantOffsetMs(l+c,l+k);if(Number.isNaN(m)){let a=-1/0;for(let b=0;b<t;b++){let c=l+d.at(b),e=f.resolveWallEpochMs(c);if(Number.isNaN(e)){c+648e5>=g&&++o.evaluated>j&&this.assertCandidateBudget(o.evaluated);continue}if(e<a)return -1;if(a=e,!(e<g)){if(void 0!==h&&e>h)return 0;if(void 0!==v&&e<v){if(++o.evaluated>j&&this.assertCandidateBudget(o.evaluated),o.emitted++,void 0!==i&&o.emitted>=i)return 0;continue}if(q){++o.evaluated>j&&this.assertCandidateBudget(o.evaluated);let a=this.zdtFromEpochMs(e);if(!q(a,o.emitted))return 0;p.push(a),o.emitted++}else p.push(this.zdtFromEpochMs(e)),o.emitted++,++o.evaluated>j&&this.assertCandidateBudget(o.evaluated);if(void 0!==i&&o.emitted>=i)return 0}}}else{let a=l-m;if(a+k<g)continue;let b=a+c<g?d.lowerBound(g-a):0;for(let c=b;c<t;c++){let b=a+d.at(c);if(void 0!==h&&b>h)return 0;if(void 0!==v&&b<v){if(++o.evaluated>j&&this.assertCandidateBudget(o.evaluated),o.emitted++,void 0!==i&&o.emitted>=i)return 0;continue}if(q){++o.evaluated>j&&this.assertCandidateBudget(o.evaluated);let a=this.zdtFromEpochMs(b);if(!q(a,o.emitted))return 0;p.push(a),o.emitted++}else p.push(this.zdtFromEpochMs(b)),o.emitted++,++o.evaluated>j&&this.assertCandidateBudget(o.evaluated);if(void 0!==i&&o.emitted>=i)return 0}}}return 1}if(!(!e&&Number.isNaN(y)&&f.timeOfDayMayHitGap(d,w-864e5,x+864e5))){o.evaluated+=Math.min(u,k)+Math.min(u,l),o.evaluated>j&&this.assertCandidateBudget(o.evaluated);let m=c??hN(u,this.opts.bySetPos);for(let c=0;c<m.length;c++){let j=m[c],k=(a+b[Math.floor(j/t)])*864e5+d.at(j%t),l=Number.isNaN(y)?f.resolveWallEpochMs(k):k-y;if(Number.isNaN(l))return -1;if(l<g)continue;if(void 0!==h&&l>h)return 0;if(void 0!==v&&l<v){if(o.emitted++,void 0!==i&&o.emitted>=i)return 0;continue}let n=e?this.utcZdtFromEpochMilliseconds(l):this.zdtFromEpochMs(l);if(q&&!q(n,o.emitted)||(p.push(n),o.emitted++,void 0!==i&&o.emitted>=i))return 0}return 1}let z=[];if(k>0){let c=0,e=-1/0;for(let g=0;g<u&&c<k;g++){++o.evaluated>j&&this.assertCandidateBudget(o.evaluated);let h=(a+b[Math.floor(g/t)])*864e5+d.at(g%t),i=f.resolveWallEpochMs(h);if(!Number.isNaN(i)){if(i<e)return -1;e=i,c++,m.has(c)&&z.push(i)}}}if(l>0){let c=0,e=1/0;for(let g=u-1;g>=0&&c<l;g--){++o.evaluated>j&&this.assertCandidateBudget(o.evaluated);let h=(a+b[Math.floor(g/t)])*864e5+d.at(g%t),i=f.resolveWallEpochMs(h);if(!Number.isNaN(i)){if(i>e)return -1;e=i,c++,n.has(c)&&z.push(i)}}}if(z.length>1){z.sort((a,b)=>a-b);let a=1;for(let b=1;b<z.length;b++)z[b]!==z[a-1]&&(z[a++]=z[b]);z.length=a}for(let a=0;a<z.length;a++){let b=z[a];if(b<g)continue;if(void 0!==h&&b>h)return 0;if(void 0!==v&&b<v){if(o.emitted++,void 0!==i&&o.emitted>=i)return 0;continue}let c=this.zdtFromEpochMs(b);if(q&&!q(c,o.emitted)||(p.push(c),o.emitted++,void 0!==i&&o.emitted>=i))return 0}return 1}matchesDailyGregorianEpochDay(a){let{byMonthDay:b,byYearDay:c,byWeekNo:d,byDay:e}=this.opts;if(e&&!(this.allByDayMask&1<<h1(a)-1))return!1;if(0!==this.numericByMonthMask||b||c){let d=hT(a);if(0!==this.numericByMonthMask&&!(this.numericByMonthMask&1<<d.month)||b&&!hR(d.day,b,d.daysInMonth)||c&&!hR(d.dayOfYear,c,d.daysInYear))return!1}if(d){let{week:b,lastWeek:c}=hV(a);if(!hR(b,d,c))return!1}return!0}_allGregorianCalendarFastPath(a,b,c,d){let e=this.opts.freq;if("DAILY"!==e&&"WEEKLY"!==e&&"MONTHLY"!==e&&"YEARLY"!==e)return null;let f=this.opts.interval;if(!Number.isSafeInteger(f)||f<=0||this.opts.byMonth?.some(a=>"number"!=typeof a)||"WEEKLY"===e&&(this.opts.byYearDay?.length||this.opts.byWeekNo?.length)||"MONTHLY"===e&&(this.opts.byYearDay?.length||this.opts.byWeekNo?.length)||"YEARLY"===e&&this.opts.byWeekNo&&this.hasOrdinalByDay||!a&&!hm&&("YEARLY"===e&&f>25||"MONTHLY"===e&&f>240||"DAILY"===e&&f>7300))return null;let g=this.timeSlots;if(!g?.length)return null;let h=a?void 0:this.getZoneResolver(),i=this.getOriginalDtstartEpochMs(),j=c?Math.max(i,c.epochMilliseconds):i,k=this.opts.until?.epochMilliseconds,l=this.untilEpochDay(),m=this.opts.count,n=this.maxIterations,o=this.maxCandidateEvaluations,p=this.opts.bySetPos,q=0,r=0,s,t;if(p?.length)for(let a=0;a<p.length;a++){let b=p[a];b>0?(q=Math.max(q,b),(s??=new Set).add(b)):(r=Math.max(r,-b),(t??=new Set).add(-b))}let u=[];if(!this.addDtstartIfNeeded(u,b))return u;let v={evaluated:0,maximumWork:0,emitted:u.length,skipEmitBelowMs:b&&!this.includeDtstart?d:void 0};if("YEARLY"===e){let c=!1===this.opts.cache&&p?.length?[]:void 0,d=void 0===l?void 0:h0(l).year,e=this.originalDtstart.year,i=0;for(;;){if(void 0!==d&&e>d)return u;if(e<=-271821||e>=275760)return null;if(++i>n)throw Error(`Maximum iterations (${n}) exceeded in all()`);let l=this.getGregorianYearlyPattern(e,!1,c);if(l.candidates>0){let c=h_(e,1,1),d=l.dayOffsets;!a&&l.candidates>d.length*g.length&&h.timeOfDayMayHitGap(g,(c+d[0]-1)*864e5,(c+d[d.length-1]+2)*864e5)&&(l=this.getGregorianYearlyPattern(e,!0));let f=this.visitGregorianPeriod(c,l.dayOffsets,l.selected,g,a,h,j,k,m,o,q,r,s,t,v,u,b,l.candidates);if(0===f)return u;if(-1===f)return null}e+=f}}if("MONTHLY"===e){let c=void 0===l?void 0:(()=>{let{year:a,month:b}=h0(l);return 12*a+b-1})(),d=12*this.originalDtstart.year+(this.originalDtstart.month-1),e=0;for(;;){if(void 0!==c&&d>c)return u;if(++e>n)throw Error(`Maximum iterations (${n}) exceeded in all()`);let i=Math.floor(d/12),l=d-12*i+1;if(i<=-271821||i>=275760)return null;let p=this.getGregorianMonthlyPattern(i,l);if(p.candidates>0){let c=h_(i,l,1),d=this.visitGregorianPeriod(c,p.dayOffsets,p.selected,g,a,h,j,k,m,o,q,r,s,t,v,u,b);if(0===d)return u;if(-1===d)return null}d+=f}}let w=Math.floor((a?i:this.wallMsOf(this.originalDtstart))/864e5);if("DAILY"===e){let c=w;if(this.simpleByDayIsoDays?.length){let a=this.findFirstMatchingDailyStep(h1(c),f,this.simpleByDayIsoDays);if(null===a)return u;c+=a*f}let d=[0],e=p?.length?hN(g.length,p):void 0,i=0;for(;;){if(void 0!==l&&c>l)return u;if(++i>n)throw Error(`Maximum iterations (${n}) exceeded in all()`);if(this.matchesDailyGregorianEpochDay(c)){let f=this.visitGregorianPeriod(c,d,e,g,a,h,j,k,m,o,q,r,s,t,v,u,b);if(0===f)return u;if(-1===f)return null}c+=f}}let x=h1(w),y=hr[h3(this.opts.wkst||"MO")??"MO"]??1,z=(this.opts.byDay?this.allByDayIsoDays??[]:this.opts.byMonthDay?.length?[1,2,3,4,5,6,7]:[x]).map(a=>(a-y+7)%7).sort((a,b)=>a-b),A=7*f,B=w-(x-y+7)%7,C=0!==this.numericByMonthMask,D=this.opts.byMonthDay,E=C||!!D?.length,F=[],G=!E&&p?.length?hN(z.length*g.length,p):void 0,H=0;for(;;){if(void 0!==l&&B>l)return u;if(++H>n)throw Error(`Maximum iterations (${n}) exceeded in all()`);let c=z;if(E){F.length=0;for(let a=0;a<z.length;a++){let b=z[a],c=hT(B+b);C&&!(this.numericByMonthMask&1<<c.month)||D&&!hR(c.day,D,c.daysInMonth)||F.push(b)}c=F}if(c.length>0){let d=this.visitGregorianPeriod(B,c,E?void 0:G,g,a,h,j,k,m,o,q,r,s,t,v,u,b);if(0===d)return u;if(-1===d)return null}B+=A}}getZoneResolver(){return this.zoneResolver??=hp(this.tzid)}getOriginalDtstartEpochMs(){return this.originalDtstartEpochMsCache??=this.originalDtstart.epochMilliseconds}zdtFromEpochMs(a){return hm||"UTC"===this.tzid?new hl.ZonedDateTime(BigInt(a)*hA,this.tzid,this.epochCalendarId):this.zdtFromEpochMsPolyfillNamedZone(a)}zdtFromEpochMsPolyfillNamedZone(a){let b=this.emitAnchorZdt,c=this.emitAnchorEpochMs??0;if(!b)if(this.originalDtstart.timeZoneId!==this.tzid||!this.canUseEpochMillisecondsPrecisionFlag)return b=new hl.ZonedDateTime(BigInt(a)*hA,this.tzid,this.epochCalendarId),this.emitAnchorZdt=b,this.emitAnchorEpochMs=a,b;else b=this.originalDtstart,c=this.getOriginalDtstartEpochMs(),this.emitAnchorZdt=b,this.emitAnchorEpochMs=c;let d=a-c;if(0===d)return!1===this.opts.cache?b.add(hK(0)):b;if(d>=-hG&&d<=hG){let c=b.add(hK(d));return this.emitAnchorZdt=c,this.emitAnchorEpochMs=a,c}if(this.originalDtstart.timeZoneId===this.tzid&&this.canUseEpochMillisecondsPrecisionFlag){let b=this.getOriginalDtstartEpochMs(),c=a-b;if(0===c)return this.emitAnchorZdt=this.originalDtstart,this.emitAnchorEpochMs=b,!1===this.opts.cache?this.originalDtstart.add(hK(0)):this.originalDtstart;if(c>=-hG&&c<=hG){let b=this.originalDtstart.add(hK(c));return this.emitAnchorZdt=b,this.emitAnchorEpochMs=a,b}}if(Number.isSafeInteger(d)){let c=hH.get(d),e=void 0===c?b.add({milliseconds:d}):b.add(c);return this.emitAnchorZdt=e,this.emitAnchorEpochMs=a,e}let e=new hl.ZonedDateTime(BigInt(a)*hA,this.tzid,this.epochCalendarId);return this.emitAnchorZdt=e,this.emitAnchorEpochMs=a,e}wallMsOf(a){return a.epochMilliseconds+a.offsetNanoseconds/1e6}untilEpochDay(){let a=this.opts.until;if(!a)return;if("UTC"===this.tzid)return Math.floor(a.epochMilliseconds/864e5);let b=a.timeZoneId===this.tzid?a:a.withTimeZone(this.tzid);return Math.floor(this.wallMsOf(b)/864e5)}canUseTzEpochFastPaths(){return!("UTC"===this.tzid||this.originalDtstart.timeZoneId!==this.tzid||this.opts.rscale||!["iso8601","gregory"].includes(this.originalDtstart.calendarId)||!this.canUseEpochMillisecondsPrecisionFlag||this.resolveNumericWallMilliseconds(this.wallMsOf(this.originalDtstart))!==this.getOriginalDtstartEpochMs())}expandedBudgetMayHitGap(a){let b=this.originalDtstart.epochMilliseconds,c;if(this.opts.until)c=this.opts.until.epochMilliseconds;else{if(void 0===this.opts.count)return!0;let a=this.tzFastPathCountSpanMs(this.opts.count);if(void 0===a)return!0;c=b+a+2592e6}return c-b>474336e7||this.getZoneResolver().timeOfDayMayHitGap(a,b-864e5,c+864e5)}tzFastPathCountSpanMs(a){let b=this.opts.interval,c=this.timeSlots?.length??1,d=this.wallMsOf(this.originalDtstart);switch(this.opts.freq){case"DAILY":{let e=this.simpleByDayIsoDays,f=e?.length?7/hO(b,7):1,g=f;if(e?.length){let a=h1(Math.floor(d/864e5));g=0;for(let c=0;c<f;c++)e.includes(h2(a,c*b))&&g++;if(0===g)return 0}return(Math.ceil(a/(g*c))+1)*f*b*864e5}case"WEEKLY":{let d=this.opts.byDay?this.allByDayIsoDays?.length??0:1;return 0===d?0:(Math.ceil(a/(d*c))+1)*b*6048e5}}}allTzEpochFastPath(a,b,c){if(!this.canUseTzEpochFastPaths())return null;let d=!this.opts.byMonth&&!this.opts.byMonthDay&&!this.opts.byYearDay&&!this.opts.byWeekNo&&!this.opts.bySetPos;if(d)switch(this.opts.freq){case"DAILY":if(!this.hasOrdinalByDay)return this.opts.byHour||this.opts.byMinute||this.opts.bySecond?this._allTzDailyExpanded(b,a):this._allTzDailySimple(a);break;case"HOURLY":case"MINUTELY":case"SECONDLY":if(!this.opts.byDay&&!this.opts.byHour&&!this.opts.byMinute&&!this.opts.bySecond){let b="HOURLY"===this.opts.freq?36e5:"MINUTELY"===this.opts.freq?6e4:1e3;return this._allTzFixedStepSimple(b*this.opts.interval,a)}}return"MONTHLY"===this.opts.freq&&!this.opts.byYearDay&&!this.opts.byWeekNo&&this.hasSingleExpandedTimeSlot()&&(this.opts.byDay||this.opts.byMonthDay)?this._allTzMonthlyByDayOrMonthDay(a,b):"WEEKLY"===this.opts.freq&&d&&!this.hasOrdinalByDay?this.opts.byHour||this.opts.byMinute||this.opts.bySecond?this._allTzWeeklyExpanded(b,a):this._allTzWeeklySimple(a):this._allGregorianCalendarFastPath(!1,a,b,c)}_allTzDailySimple(a){let b=this.opts.interval;if(!hm&&b>7300)return null;let c=[];if(!this.addDtstartIfNeeded(c,a))return c;let d=this.getZoneResolver(),e=this.wallMsOf(this.originalDtstart),f=Math.floor(e/864e5),g=e-864e5*f,h=this.simpleByDayIsoDays,i=this.simpleByDayMask,j=this.opts.until?.epochMilliseconds,k=this.untilEpochDay(),l=this.maxIterations,m=this.opts.count,n=this.maxCandidateEvaluations,o=h1(f);if(h?.length){let a=this.findFirstMatchingDailyStep(o,b,h);if(null===a)return c;f+=a*b,o=h2(o,a*b)}let p=0,q=0;for(;!(void 0!==k&&f>k);){if(++q>l)throw Error(`Maximum iterations (${l}) exceeded in all()`);if(0===i||i&1<<o-1){let b=864e5*f+g;if(!h$(b))return null;let e=d.resolveWallEpochMs(b);if(Number.isNaN(e))++p>n&&this.assertCandidateBudget(p);else{if(void 0!==j&&e>j)break;if(a){++p>n&&this.assertCandidateBudget(p);let b=this.zdtFromEpochMs(e);if(!a(b,c.length))break;c.push(b)}else c.push(this.zdtFromEpochMs(e)),++p>n&&this.assertCandidateBudget(p);if(void 0!==m&&c.length>=m)break}}f+=b,o=h2(o,b)}return c}_allTzDailyExpanded(a,b){let c=this.opts.interval;if(!hm&&c>7300)return null;let d=[];if(!this.addDtstartIfNeeded(d,b))return d;let e=this.getZoneResolver(),f=this.firstExpandedEpochMs(a),g=this.wallMsOf(this.originalDtstart),h=this.timeSlots,i=h.length,j=h.at(0),k=h.at(i-1),l=this.simpleByDayIsoDays,m=this.simpleByDayMask,n=this.opts.until?.epochMilliseconds,o=this.untilEpochDay(),p=this.maxIterations,q=this.opts.count,r=this.maxCandidateEvaluations,s=Math.floor(g/864e5),t=h1(s);if(l?.length){let a=this.findFirstMatchingDailyStep(t,c,l);if(null===a)return d;let b=a*c;s+=b,t=h2(t,b)}let u=i>1?Math.floor(r/i):1/0,v=0,w=0;for(;;){if(void 0!==o&&s>o)return d;if(++w>p)throw Error(`Maximum iterations (${p}) exceeded in all()`);if(0===m||m&1<<t-1){if(--u<0){if(b||this.expandedBudgetMayHitGap(h))return null;u=1/0}let a=864e5*s;if(!h$(a+k))return null;let c=e.wallSpanConstantOffsetMs(a+j,a+k);if(Number.isNaN(c)){let c=-1/0;for(let g=0;g<i;g++){let i=a+h.at(g),j=e.resolveWallEpochMs(i);if(Number.isNaN(j)){i+648e5>=f&&++v>r&&this.assertCandidateBudget(v);continue}if(j<c)return null;if(c=j,!(j<f)){if(void 0!==n&&j>n)return d;if(b){++v>r&&this.assertCandidateBudget(v);let a=this.zdtFromEpochMs(j);if(!b(a,d.length))return d;d.push(a)}else d.push(this.zdtFromEpochMs(j)),++v>r&&this.assertCandidateBudget(v);if(void 0!==q&&d.length>=q)return d}}}else{let e=a-c;if(e+k>=f){let a=e+j<f?h.lowerBound(f-e):0;for(let c=a;c<i;c++){let a=e+h.at(c);if(void 0!==n&&a>n)return d;if(b){++v>r&&this.assertCandidateBudget(v);let c=this.zdtFromEpochMs(a);if(!b(c,d.length))return d;d.push(c)}else d.push(this.zdtFromEpochMs(a)),++v>r&&this.assertCandidateBudget(v);if(void 0!==q&&d.length>=q)return d}}}}s+=c,t=h2(t,c)}}_allTzFixedStepSimple(a,b){let c=[];if(!this.addDtstartIfNeeded(c,b))return c;let d=this.getZoneResolver(),e=this.opts.until?.epochMilliseconds,f=this.maxIterations,g=this.opts.count,h="HOURLY"===this.opts.freq&&1===this.opts.interval,i=this.getOriginalDtstartEpochMs(),j=0;for(;;){if(++j>f)throw Error(`Maximum iterations (${f}) exceeded in all()`);if(void 0!==e&&i>e)break;let k=this.zdtFromEpochMs(i);if(b&&!b(k,c.length)||(c.push(k),void 0!==g&&c.length>=g))break;let l=i+a;if(h){let b=d.offsetMsAt(i),c=d.offsetMsAt(l);c!==b&&Math.floor(((l+c)%864e5+864e5)%864e5/36e5)===Math.floor(((i+b)%864e5+864e5)%864e5/36e5)&&(l+=a)}i=l}return c}_allTzWeeklySimple(a){let b=7*this.opts.interval;if(!hm&&b>7300)return null;let c=[];if(!this.addDtstartIfNeeded(c,a))return c;let d=this.getZoneResolver(),e=this.originalDtstart,f=this.getOriginalDtstartEpochMs(),g=this.wallMsOf(e),h=Math.floor(g/864e5),i=g-864e5*h,j=h1(h),k=hr[h3(this.opts.wkst||"MO")??"MO"]??1,l=(this.opts.byDay?[...this.allByDayIsoDays??[]]:[j]).map(a=>(a-k+7)%7).sort((a,b)=>a-b),m=l.length,n=(j-k+7)%7,o=this.opts.until?.epochMilliseconds,p=this.untilEpochDay(),q=this.maxIterations,r=this.opts.count,s=this.maxCandidateEvaluations,t=h-n,u=0,v=0;for(;;){if(void 0!==p&&t>p)return c;if(++v>q)throw Error(`Maximum iterations (${q}) exceeded in all()`);for(let b=0;b<m;b++){let e=(t+l[b])*864e5+i;if(!h$(e))return null;let g=d.resolveWallEpochMs(e);if(Number.isNaN(g)){e+648e5>=f&&++u>s&&this.assertCandidateBudget(u);continue}if(!(g<f)){if(void 0!==o&&g>o)return c;if(a){++u>s&&this.assertCandidateBudget(u);let b=this.zdtFromEpochMs(g);if(!a(b,c.length))return c;c.push(b)}else c.push(this.zdtFromEpochMs(g)),++u>s&&this.assertCandidateBudget(u);if(void 0!==r&&c.length>=r)return c}}t+=b}}_allTzWeeklyExpanded(a,b){let c=7*this.opts.interval;if(!hm&&c>7300)return null;let d=[];if(!this.addDtstartIfNeeded(d,b))return d;let e=this.getZoneResolver(),f=this.originalDtstart,g=this.firstExpandedEpochMs(a),h=Math.floor(this.wallMsOf(f)/864e5),i=this.timeSlots,j=i.length,k=i.at(0),l=i.at(j-1),m=h1(h),n=hr[h3(this.opts.wkst||"MO")??"MO"]??1,o=(this.opts.byDay?[...this.allByDayIsoDays??[]]:[m]).map(a=>(a-n+7)%7).sort((a,b)=>a-b),p=o.length,q=(m-n+7)%7,r=this.opts.until?.epochMilliseconds,s=this.untilEpochDay(),t=this.maxIterations,u=this.opts.count,v=this.maxCandidateEvaluations,w=h-q,x=j>1?Math.floor(v/j):1/0,y=0,z=0;for(;;){if(void 0!==s&&w>s)return d;if(++z>t)throw Error(`Maximum iterations (${t}) exceeded in all()`);for(let a=0;a<p;a++){if(--x<0){if(b||this.expandedBudgetMayHitGap(i))return null;x=1/0}let c=(w+o[a])*864e5;if(!h$(c+l))return null;let f=e.wallSpanConstantOffsetMs(c+k,c+l);if(Number.isNaN(f)){let a=-1/0;for(let f=0;f<j;f++){let h=c+i.at(f),j=e.resolveWallEpochMs(h);if(Number.isNaN(j)){h+648e5>=g&&++y>v&&this.assertCandidateBudget(y);continue}if(j<a)return null;if(a=j,!(j<g)){if(void 0!==r&&j>r)return d;if(b){++y>v&&this.assertCandidateBudget(y);let a=this.zdtFromEpochMs(j);if(!b(a,d.length))return d;d.push(a)}else d.push(this.zdtFromEpochMs(j)),++y>v&&this.assertCandidateBudget(y);if(void 0!==u&&d.length>=u)return d}}}else{let a=c-f;if(a+l<g)continue;let e=a+k<g?i.lowerBound(g-a):0;for(let c=e;c<j;c++){let e=a+i.at(c);if(void 0!==r&&e>r)return d;if(b){++y>v&&this.assertCandidateBudget(y);let a=this.zdtFromEpochMs(e);if(!b(a,d.length))return d;d.push(a)}else d.push(this.zdtFromEpochMs(e)),++y>v&&this.assertCandidateBudget(y);if(void 0!==u&&d.length>=u)return d}}}w+=c}}_allTzMonthlyByDayOrMonthDay(a,b){return this._allGregorianCalendarFastPath(!1,a,b)}processOccurrences(a,b,c,d,e){for(let f of a)if(!this.processOccurrence(f,b,c,d,e))return{shouldBreak:!0};return{shouldBreak:!1}}processOccurrence(a,b,c,d,e,f){if(f){if(0===f.seenOccurrences.size&&b.length>0)for(let a of b)f.seenOccurrences.add(a.epochNanoseconds);if(f.seenOccurrences.has(a.epochNanoseconds))return!0;f.seenOccurrences.add(a.epochNanoseconds)}return 0>hl.ZonedDateTime.compare(a,c)||!(this.opts.until&&hl.ZonedDateTime.compare(a,this.opts.until)>0)&&(!!(e&&!e(a)||d&&this.isExcluded(a))||(!d||!!d(a,b.length))&&(b.push(a),!this.shouldBreakForCountLimit(b.length)))}_allMonthlyByDayOrMonthDay(a,b){let c=[],d=this.createCandidateWorkBudget(),e=0,f=this.originalDtstart;if(!this.addDtstartIfNeeded(c,a))return this.applyCountLimitAndMergeRDates(c,a);let g=f.toPlainDate().with({day:1}),h=this.opts.until?.withTimeZone(f.timeZoneId).withCalendar(f.calendarId).toPlainDate(),i=b=>this.processOccurrence(b,c,f,a,void 0,d),j=this.opts.bySetPos&&1===this.opts.interval&&this.monthDaysWithSkip&&!this.hasSingleExpandedTimeSlot(),k=[],l,m=j?a=>(k.push(a),!0):i;for(;g;){if(++e>this.maxIterations)throw Error(`Maximum iterations (${this.maxIterations}) exceeded in all()`);if(!(this.visitUtcPeriodCandidates(g,m,b??f,this.opts.until,d)??this.visitPeriodCandidates(l??this.generateMonthlyDateCandidates(g),m,b??f,this.opts.until,d)))break;if(g=this.nextMonthlyPeriod(g,h),l=void 0,k.length){let b=ia(k);k=[];let d=b[b.length-1].toPlainDate();g&&(l=this.generateMonthlyDateCandidates(g));let e=l?.some(a=>a.equals(d));for(let f of b)if(e&&f.toPlainDate().equals(d))k.push(f);else if(!i(f))return this.applyCountLimitAndMergeRDates(c,a)}}return this.applyCountLimitAndMergeRDates(c,a)}nextMonthlyPeriod(a,b){let c;try{c=a.add({months:this.opts.interval})}catch{return}if(!b||0>=hl.PlainDate.compare(c,b)||"BACKWARD"===this.opts.skip&&this.monthDaysWithSkip&&c.subtract({days:1}).equals(b)&&this.generateMonthlyDateCandidates(c).some(a=>a.equals(b)))return c}_allWeekly(a,b){let c=[],d=this.createCandidateWorkBudget(),e=0,f=this.originalDtstart;if(!this.addDtstartIfNeeded(c,a))return this.applyCountLimitAndMergeRDates(c,a);let g=this.opts.byDay?[...this.allByDayIsoDays??[]]:this.opts.byMonthDay&&this.opts.byMonthDay.length>0?[...Object.values(hr)]:[f.dayOfWeek],h=hr[h3(this.opts.wkst||"MO")??"MO"]??1,i=(f.dayOfWeek-h+7)%7,j=f.toPlainDate().subtract({days:i});for(;;){if(++e>this.maxIterations)throw Error(`Maximum iterations (${this.maxIterations}) exceeded in all()`);let i=g.map(a=>{let b=(a-h+7)%7;return j.add({days:b})}).filter(a=>this.matchesByMonth(a)&&this.matchesByMonthDay(a));if(!this.visitPeriodCandidates(i,b=>this.processOccurrence(b,c,f,a,void 0,d),b??f,this.opts.until,d))break;try{j=j.add({weeks:this.opts.interval})}catch{break}if(this.opts.until){let a=this.opts.until.withTimeZone(f.timeZoneId).withCalendar(f.calendarId);if(hl.PlainDate.compare(j,a.toPlainDate())>0)break}}return this.applyCountLimitAndMergeRDates(c,a)}_allYearlyComplex(a,b){let c=[],d=this.createCandidateWorkBudget(),e=0,f=this.originalDtstart;if(!this.addDtstartIfNeeded(c,a)||this.opts.until&&0>hl.ZonedDateTime.compare(this.opts.until,f))return this.applyCountLimitAndMergeRDates(c,a);let g=f.toPlainDate().with({month:1,day:1}),h=this.opts.until?this.opts.until.withTimeZone(f.timeZoneId).withCalendar(f.calendarId).year+("WEEKLY"===this.opts.freq&&this.opts.byWeekNo?1:0):void 0;for(;;){if(++e>this.maxIterations)throw Error(`Maximum iterations (${this.maxIterations}) exceeded in all()`);let i=b=>this.processOccurrence(b,c,f,a,void 0,d);if(!(this.visitUtcPeriodCandidates(g,i,b??f,this.opts.until,d)??this.visitPeriodCandidates(this.generateYearlyDateCandidates(g),i,b??f,this.opts.until,d)))break;let j="WEEKLY"===this.opts.freq?1:this.opts.interval;try{g=g.add({years:j})}catch{break}if(void 0!==h&&g.year>h)break}return this.applyCountLimitAndMergeRDates(c,a)}_allMinutelySecondlyComplex(a){let b=[],c=0;if(!this.addDtstartIfNeeded(b,a))return this.applyCountLimitAndMergeRDates(b,a);let d=this.computeFirst();for(;;){if(++c>this.maxIterations)throw Error(`Maximum iterations (${this.maxIterations}) exceeded in all()`);if(this.opts.until&&hl.ZonedDateTime.compare(d,this.opts.until)>0)break;if(this.matchesAll(d)){if(a&&this.isExcluded(d)){d=this.nextCandidateSameDate(d);continue}if(a&&!a(d,b.length)||(b.push(d),this.shouldBreakForCountLimit(b.length)))break;d=this.nextCandidateSameDate(d)}else d=this.findNextValidDate(d)}return this.applyCountLimitAndMergeRDates(b,a)}_allMonthlyByWeekNo(a,b){let c=[],d=this.createCandidateWorkBudget(),e=0,f=this.originalDtstart;if(!this.addDtstartIfNeeded(c,a))return this.applyCountLimitAndMergeRDates(c,a);let g=f,h=[...this.opts.byWeekNo].sort((a,b)=>a-b),i=this.opts.interval,j=this.opts.until?this.opts.until.withTimeZone(f.timeZoneId).withCalendar(f.calendarId).year+1:void 0,k=0,l=-1;for(;!this.shouldBreakForCountLimit(c.length);){if(++e>this.maxIterations)throw Error(`Maximum iterations (${this.maxIterations}) exceeded in all()`);let m=g.year;if(m!==l&&g.month>=f.month){l=m;let e=h.flatMap(a=>this.generateDateCandidatesForWeekInYear(m,a));if(!this.visitDateTimeCandidates(e,1,b=>this.processOccurrence(b,c,f,a,void 0,d),b??f,this.opts.until,d))break}if(k+=i,g=f.add({months:k}),void 0!==j&&g.year>j)break}return this.applyCountLimitAndMergeRDates(c,a)}_allMonthlyByYearDay(a,b){let c=[],d=this.createCandidateWorkBudget(),e=0,f=this.originalDtstart;if(!this.addDtstartIfNeeded(c,a))return this.applyCountLimitAndMergeRDates(c,a);let g=f.year,h=[...this.opts.byYearDay].sort((a,b)=>a-b),i=this.opts.interval,j=12*f.year+f.month;for(;!this.shouldBreakForCountLimit(c.length);){if(++e>this.maxIterations)throw Error(`Maximum iterations (${this.maxIterations}) exceeded in all()`);let k=f.toPlainDate().with({year:g,month:1,day:1}),l=k.with({month:12,day:31}).dayOfYear,m=[];for(let a of h){let b=a>0?a:l+a+1;b<=0||b>l||m.push(k.add({days:b-1}))}if(!this.visitDateTimeCandidates(m,1,b=>!((12*b.year+b.month-j)%i==0&&this.matchesByMonth(b))||this.processOccurrence(b,c,f,a,void 0,d),b??f,this.opts.until,d)||(g++,this.opts.until&&g>this.opts.until.year+2))break;if(!this.opts.until&&this.opts.count){let a=Math.ceil(this.opts.count/(this.opts.byYearDay.length||1))*i+5;if(g>f.year+a)break}}return this.applyCountLimitAndMergeRDates(c,a)}_allDailyMinutelyHourlyWithBySetPos(a){let b,c,d=[],e=0,f=this.originalDtstart;if(!this.addDtstartIfNeeded(d,a))return this.applyCountLimitAndMergeRDates(d,a);switch(this.opts.freq){case"MINUTELY":b=f.with({second:0,microsecond:0,nanosecond:0}),c={minutes:this.opts.interval};break;case"HOURLY":b=f.with({minute:0,second:0,microsecond:0,nanosecond:0}),c={hours:this.opts.interval};break;case"DAILY":b=f.with({hour:0,minute:0,second:0,microsecond:0,nanosecond:0}),c={days:this.opts.interval};break;default:return this.applyCountLimitAndMergeRDates(d,a)}for(;;){if(++e>this.maxIterations)throw Error(`Maximum iterations (${this.maxIterations}) exceeded in all()`);let g=this.expandByTime(b);g=g.filter(a=>this.matchesAll(a)),g=this.applyBySetPos(g);let{shouldBreak:h}=this.processOccurrences(g,d,f,a);if(h||(b=b.add(c),this.opts.until&&hl.ZonedDateTime.compare(b,this.opts.until)>0))break}return this.applyCountLimitAndMergeRDates(d,a)}_allFallback(a){let b=[],c=0,d=this.computeFirst();if(this.includeDtstart&&hl.ZonedDateTime.compare(d,this.originalDtstart)>0&&!(a&&this.isExcluded(this.originalDtstart))&&(a&&!a(this.originalDtstart,b.length)||(b.push(this.originalDtstart),this.shouldBreakForCountLimit(b.length))))return this.applyCountLimitAndMergeRDates(b,a);for(;;){if(++c>this.maxIterations)throw Error(`Maximum iterations (${this.maxIterations}) exceeded in all()`);if(this.opts.until&&hl.ZonedDateTime.compare(d,this.opts.until)>0||this.matchesAll(d)&&!(a&&this.isExcluded(d))&&(a&&!a(d,b.length)||(b.push(d),this.shouldBreakForCountLimit(b.length))))break;d=this.nextCandidateSameDate(d)}return this.applyCountLimitAndMergeRDates(b,a)}matchesSubDailyGregorianEpochDay(a){let{byDay:b,byMonthDay:c,byYearDay:d,byWeekNo:e}=this.opts;if(b&&!(this.simpleByDayMask&1<<h1(a)-1))return!1;if(0!==this.numericByMonthMask||c||d){let b=hT(a);if(0!==this.numericByMonthMask&&!(this.numericByMonthMask&1<<b.month)||c&&!hR(b.day,c,b.daysInMonth)||d&&!hR(b.dayOfYear,d,b.daysInYear))return!1}if(e){let{week:b,lastWeek:c}=hV(a);if(!hR(b,e,c))return!1}return!0}nextSubDailyGregorianEpochDay(a){let b=this.numericByMonths,{byWeekNo:c,byYearDay:d,byMonthDay:e}=this.opts,f=b?.length||d?.length||e?.length?hT(a):void 0;if(b?.length&&!(this.numericByMonthMask&1<<f.month)){let a=13,c=13;for(let d=0;d<b.length;d++){let e=b[d];e<c&&(c=e),e>f.month&&e<a&&(a=e)}return a<=12?h_(f.year,a,1):h_(f.year+1,c,1)}if(c){let{week:b,lastWeek:d}=hV(a);if(!hR(b,c,d))return a+(8-h1(a))}if(d&&!hR(f.dayOfYear,d,f.daysInYear)){let b=1/0;for(let a=0;a<d.length;a++){let c=d[a],e=c>0?c:f.daysInYear+c+1;e>f.dayOfYear&&e<=f.daysInYear&&e<b&&(b=e)}return b<1/0?a+(b-f.dayOfYear):h_(f.year+1,1,1)}if(e&&!hR(f.day,e,f.daysInMonth)){let b=1/0;for(let a=0;a<e.length;a++){let c=e[a],d=c>0?c:f.daysInMonth+c+1;d>f.day&&d<=f.daysInMonth&&d<b&&(b=d)}return b<1/0?a+(b-f.day):12===f.month?h_(f.year+1,1,1):h_(f.year,f.month+1,1)}if(!this.hasOrdinalByDay&&this.simpleByDayIsoDays?.length){let b=h1(a),c=8;for(let a=0;a<this.simpleByDayIsoDays.length;a++){let d=(this.simpleByDayIsoDays[a]-b+6)%7+1;d<c&&(c=d)}return a+c}return a+1}_allSubDailyPeriods(a){let b,c,d=[],e=this.createCandidateWorkBudget(),f=this.originalDtstart;if(!this.addDtstartIfNeeded(d,a))return this.applyCountLimitAndMergeRDates(d,a);let{freq:g,byHour:h,byMinute:i,bySecond:j,bySetPos:k}=this.opts,l=f.timeZoneId,m=f.calendarId,n=l===this.tzid?this.getZoneResolver():hp(l),o="HOURLY"===g?hD:"MINUTELY"===g?hC:hB,p=o*BigInt(this.opts.interval),q=f.epochNanoseconds,r=this.opts.until?.epochNanoseconds,s="HOURLY"===g&&1===this.opts.interval,t="HOURLY"===g?void 0:i,u="SECONDLY"===g?j:void 0,v="HOURLY"===g?i:void 0,w="SECONDLY"===g?void 0:j,x=BigInt(1e6*f.millisecond+1e3*f.microsecond+f.nanosecond),y=this.canUseEpochMillisecondsPrecisionFlag&&l===this.tzid,z=!!(this.opts.byMonth||this.opts.byWeekNo||this.opts.byYearDay||this.opts.byMonthDay||this.opts.byDay),A=("iso8601"===m||"gregory"===m)&&!this.hasOrdinalByDay,B=this.opts.count,C=this.maxIterations,D=this.maxCandidateEvaluations,E;if(h?.length){E=new Int8Array(24);for(let a=0;a<24;a++){let b=24;for(let c=0;c<h.length;c++)if(h[c]>=a){b=h[c];break}E[a]=b}}if(t?.length){b=new Int8Array(60);for(let a=0;a<60;a++){let c=60;for(let b=0;b<t.length;b++)if(t[b]>=a){c=t[b];break}b[a]=c}}if(u?.length){c=new Int8Array(60);for(let a=0;a<60;a++){let b=60;for(let c=0;c<u.length;c++)if(u[c]>=a){b=u[c];break}c[a]=b}}let F=a=>Number(hW(a,hA)),G=(a,b)=>{let c=n.nextTransitionAfter(F(a),Number(hX(b,hA)));if(void 0===c)return;let d=BigInt(c)*hA;return d>a&&d<=b?d:void 0},H,I=a=>{if(y)return this.zdtFromEpochMs(Number(a/hA));if(hm||"UTC"===l)return new hl.ZonedDateTime(a,l,m);H??=new hl.ZonedDateTime(a,l,m);let b=a-H.epochNanoseconds,c=hW(b,hA),d=Number(b-c*hA);if(0===d){let a=Number(c);if(a>=-hG&&a<=hG){let b=H.add(hK(a));return H=b,b}}return H.add({milliseconds:Number(c),nanoseconds:d})},J=a=>{let b=864e5*a;if(h$(b)){let a=n.resolveWallEpochMs(b);if(!Number.isNaN(a)&&h$(a))return BigInt(a)*hA}let{year:c,month:d}=h0(a);return new hl.PlainDate(c,d,a-h_(c,d,1)+1,m).toZonedDateTime(l).epochNanoseconds},K=a=>a.toZonedDateTime(l).epochNanoseconds,L=(a,b)=>G(a,a+b-1n)??a+b,M=d.length>0?d[d.length-1].epochNanoseconds:-(10n**30n),N=b=>{if(b<q)return!0;if(void 0!==r&&b>r)return!1;if(b>M)M=b,e.seenOccurrences.size>0&&e.seenOccurrences.add(b);else{if(0===e.seenOccurrences.size&&d.length>0)for(let a of d)e.seenOccurrences.add(a.epochNanoseconds);if(e.seenOccurrences.has(b))return!0;e.seenOccurrences.add(b)}if(a&&this.isExcludedEpoch(b))return!0;let c=I(b);return(!a||!!a(c,d.length))&&(d.push(c),void 0===B||d.length<B)},O=!!(v||w),P=!!k?.length,Q,R,S=!z,T=0n,U=0;for(;;){let f;if(++U>C)throw Error(`Maximum iterations (${C}) exceeded in all()`);let g=q+T*p;if(void 0!==r&&g-2n*o>r)break;let h=F(g),i=h+n.offsetMsAt(h),j=Math.floor(i/864e5),k=i-864e5*j,l=Math.floor(k/36e5),t=Math.floor(k/6e4)%60,u=Math.floor(k/1e3)%60;if(s&&T>0n){let a=g-hD;if(void 0!==G(a,g)){let b=F(a);if(Math.floor((b+n.offsetMsAt(b))/36e5)===Math.floor(i/36e5)){T+=1n;continue}}}if(z&&j!==Q)if(Q=j,A)S=this.matchesSubDailyGregorianEpochDay(j);else{let{year:a,month:b}=h0(j);R=new hl.PlainDate(a,b,j-h_(a,b,1)+1,m),S=this.matchesSubDailyDate(R)}if(S)if(void 0!==E&&E[l]!==l){let a=E[l],b=BigInt((60*t+u)*1e3)*hA+x;f=L(g,BigInt(a-l)*hD-b)}else if(void 0!==b&&b[t]!==t){let a=b[t],c=BigInt(1e3*u)*hA+x;f=L(g,BigInt(a-t)*hC-c)}else void 0!==c&&c[u]!==u&&(f=L(g,BigInt(c[u]-u)*hB-x));else f=A?J(this.nextSubDailyGregorianEpochDay(j)):K(this.nextSubDailyDateCandidate(R));if(void 0!==f){if(void 0!==r&&f>r)break;let a=f-q,b=a<=0n?0n:hX(a,p);T=b>T?b:T+1n;continue}if(!O&&!P){if(++e.evaluated>D&&this.assertCandidateBudget(e.evaluated),!N(g))return this.applyCountLimitAndMergeRDates(d,a);T+=1n;continue}if(!P){let b=v?v[0]:t,c=v?v[v.length-1]:t,f=w?w[0]:u,h=w?w[w.length-1]:u,i=BigInt((b-t)*60+(f-u))*hB,j=BigInt((c-t)*60+(h-u))*hB;if(void 0===G(i<0n?g+i:g,j>0n?g+j:g)){if(v&&w)for(let b=0;b<v.length;b++){let c=(v[b]-t)*60;for(let b=0;b<w.length;b++)if(++e.evaluated>D&&this.assertCandidateBudget(e.evaluated),!N(g+BigInt(c+(w[b]-u))*hB))return this.applyCountLimitAndMergeRDates(d,a)}else if(v){for(let b=0;b<v.length;b++)if(++e.evaluated>D&&this.assertCandidateBudget(e.evaluated),!N(g+BigInt((v[b]-t)*60)*hB))return this.applyCountLimitAndMergeRDates(d,a)}else for(let b=0;b<w.length;b++)if(++e.evaluated>D&&this.assertCandidateBudget(e.evaluated),!N(g+BigInt(w[b]-u)*hB))return this.applyCountLimitAndMergeRDates(d,a);T+=1n;continue}}let y=[],B;for(let a of v??[t])for(let b of w??[u]){this.recordCandidateEvaluation(e);let c=BigInt((a-t)*60+(b-u))*hB,d=g+c;if(0n===c||void 0===G(c<0n?d:g,c<0n?g:d)){y.push(d);continue}let f=(B??=I(g)).with({minute:a,second:b});f.hour===l&&f.minute===a&&f.second===b&&y.push(f.epochNanoseconds)}y.sort((a,b)=>a<b?-1:+(a>b));let H=P?this.applyBySetPosToSortedList(y).sort((a,b)=>a<b?-1:+(a>b)):y;for(let b=0;b<H.length;b++){let c=H[b];if(!(c<q||b>0&&c===H[b-1])&&!N(c))return this.applyCountLimitAndMergeRDates(d,a)}T+=1n}return this.applyCountLimitAndMergeRDates(d,a)}matchesSubDailyDate(a){return this.matchesByMonth(a)&&this.matchesByWeekNo(a)&&this.matchesByYearDay(a)&&this.matchesByMonthDay(a)&&this.matchesByDay(a)}nextSubDailyDateCandidate(a){let b=this.numericByMonths;if(b?.length&&!b.includes(a.month)){let c=[...b].sort((a,b)=>a-b),d=c.find(b=>b>a.month);return void 0===d?a.with({month:1,day:1}).add({years:1}).with({month:c[0]}):a.with({month:d,day:1})}if(!this.matchesByWeekNo(a))return a.add({days:8-a.dayOfWeek});if(!this.matchesByYearDay(a)){let b=a.daysInYear,c=this.lastByYearDay(a),d=this.opts.byYearDay.map(a=>a>0?a:c+a+1).filter(c=>c>a.dayOfYear&&c<=b);return d.length?a.add({days:Math.min(...d)-a.dayOfYear}):a.with({month:1,day:1}).add({years:1})}if(!this.matchesByMonthDay(a)){let b=a.daysInMonth,c=this.opts.byMonthDay.map(a=>a>0?a:b+a+1).filter(c=>c>a.day&&c<=b);return c.length?a.with({day:Math.min(...c)}):a.with({day:1}).add({months:1})}if(!this.hasOrdinalByDay&&this.simpleByDayIsoDays?.length){let b=this.simpleByDayIsoDays.map(b=>(b-a.dayOfWeek+6)%7+1);return a.add({days:Math.min(...b)})}return a.add({days:1})}_allCalendarPeriods(a,b){let c=[],d=this.createCandidateWorkBudget(),e=this.originalDtstart,{freq:f,interval:g=1}=this.opts,h=e.toPlainDate(),i=this.opts.until?.withTimeZone(e.timeZoneId).withCalendar(e.calendarId).toPlainDate(),j="DAILY"===f?h:h.with({day:1});"YEARLY"===f&&(j=j.with({month:1}));let k="YEARLY"===f?{years:g}:"MONTHLY"===f?{months:g}:{days:g};if(!this.addDtstartIfNeeded(c,a))return this.applyCountLimitAndMergeRDates(c,a);if("DAILY"===f&&this.simpleByDayIsoDays?.length){let b=this.findFirstMatchingDailyStep(j.dayOfWeek,g,this.simpleByDayIsoDays);if(null===b)return this.applyCountLimitAndMergeRDates(c,a);j=j.add({days:b*g})}for(let g=0;!(i&&hl.PlainDate.compare(j,i)>0);g++){if(g>=this.maxIterations)throw Error(`Maximum iterations (${this.maxIterations}) exceeded in all()`);let h=[];if("DAILY"===f)this.matchesByMonth(j)&&this.matchesByMonthDay(j)&&this.matchesByDay(j)&&this.matchesByYearDay(j)&&this.matchesByWeekNo(j)&&h.push(j);else for(let a of"YEARLY"===f?this.opts.byMonth??[e.monthCode]:[j.month]){let b;if("MONTHLY"===f&&!this.matchesByMonth(j))continue;try{b=j.with("number"==typeof a?{month:a}:{monthCode:a},{overflow:"reject"})}catch{continue}let c=this.applySkipForDay(b,e.day);c&&h.push(c)}if(!this.visitPeriodCandidates(h,b=>this.processOccurrence(b,c,e,a,void 0,d),b??e,this.opts.until,d))break;j=j.add(k)}return this.applyCountLimitAndMergeRDates(c,a)}allDirectPublicFastPath(){let a=this.outputTemporal?.ZonedDateTime;if(!a||a===hl.ZonedDateTime||!1===this.outputConstructorFastPathAvailable||this.opts.rDate?.length||this.opts.exDate?.length||this.includeDtstart||0===this.opts.count||this.opts.rscale||!this.canUseEpochMillisecondsPrecisionFlag||this.originalDtstart.timeZoneId!==this.tzid||!["iso8601","gregory"].includes(this.originalDtstart.calendarId)||this.opts.byMonth||this.opts.byMonthDay||this.opts.byYearDay||this.opts.byWeekNo||this.opts.bySetPos||this.opts.byDay||this.opts.byHour||this.opts.byMinute||this.opts.bySecond)return null;let b=this.opts.freq;if("SECONDLY"!==b&&"MINUTELY"!==b&&"HOURLY"!==b)return null;if(void 0===this.opts.count&&!this.opts.until)throw Error("all() requires iterator when no COUNT/UNTIL");let c=this.getOriginalDtstartEpochMs(),d=this.opts.until?.epochMilliseconds;if(void 0!==d&&d<c)return[];let e=("HOURLY"===b?36e5:"MINUTELY"===b?6e4:1e3)*this.opts.interval;if(!Number.isSafeInteger(e)||e<=0)return null;let f=this.tzid,g=this.originalDtstart.calendarId,h="UTC"!==f&&"HOURLY"===b&&1===this.opts.interval,i=h?this.getZoneResolver():void 0,j=this.maxIterations,k=this.opts.count,l=[this.constructPublicDate(BigInt(c)*hA,f,g)];if(void 0!==k&&l.length>=k)return l;let m=1,n=c;for(;;){let a=n+e;if(h){let b=i.offsetMsAt(n),c=i.offsetMsAt(a);c!==b&&Math.floor(((a+c)%864e5+864e5)%864e5/36e5)===Math.floor(((n+b)%864e5+864e5)%864e5/36e5)&&(a+=e)}if(n=a,++m>j)throw Error(`Maximum iterations (${j}) exceeded in all()`);if(void 0!==d&&n>d||(l.push(this.constructPublicDate(BigInt(n)*hA,f,g)),void 0!==k&&l.length>=k))break}return l}all(a){if(a){let b=[];return this.allInternal((c,d)=>{let e=this.toPublicDate(c);return!!a(e,d)&&(b.push(e),!0)}),b}if(!1!==this.opts.cache){if(!this.publicAllResultCache){let a=this.allDirectPublicFastPath();a?this.publicAllResultCache=a:(this.allResultCache||=this.allInternal(),this.publicAllResultCache=this.toPublicDates(this.allResultCache))}return this.publicAllResultCache.slice()}return this.allDirectPublicFastPath()||this.toPublicDates(this.allInternal())}allInternal(a,b,c){if(void 0===this.opts.count&&!this.opts.until&&!a)throw Error("all() requires iterator when no COUNT/UNTIL");if(a&&(this.opts.rDate||this.opts.exDate))return this.iterateRecurrenceSet(a);if(0===this.opts.count)return this.applyCountLimitAndMergeRDates([],a);if(this.opts.until&&0>hl.ZonedDateTime.compare(this.opts.until,this.originalDtstart)){let b=[];return this.addDtstartIfNeeded(b,a),this.applyCountLimitAndMergeRDates(b,a)}if(this.opts.rscale&&["CHINESE","HEBREW","INDIAN"].includes(this.opts.rscale)&&(["YEARLY","MONTHLY","WEEKLY"].includes(this.opts.freq)||this.opts.byYearDay||this.opts.byWeekNo||this.opts.byMonthDay&&this.opts.byMonthDay.length>0))return this._allRscaleNonGregorian(a,b);if(this.opts.byWeekNo&&this.opts.byYearDay&&!this.hasPossibleYearDayWeekNoCombination()||this.yearlyDaysNeverMatch()){let b=[];return this.addDtstartIfNeeded(b,a),this.applyCountLimitAndMergeRDates(b,a)}if(a){let b=a,c=0;a=(a,d)=>d<c||(c=d+1,b(a,d))}let d=this.allUtcFastPath(a,b,c);if(d)return this.opts.rDate||this.opts.exDate?this.applyCountLimitAndMergeRDates(d):d;let e=this.allTzEpochFastPath(a,b,c);return e?this.opts.rDate||this.opts.exDate?this.applyCountLimitAndMergeRDates(e):e:"DAILY"===this.opts.freq||["MONTHLY","YEARLY"].includes(this.opts.freq)&&!this.opts.byDay&&!this.opts.byMonthDay&&!this.opts.byYearDay&&!this.opts.byWeekNo?this._allCalendarPeriods(a,b):"MONTHLY"===this.opts.freq&&(this.opts.byDay||this.opts.byMonthDay)&&!this.opts.byWeekNo?this._allMonthlyByDayOrMonthDay(a,b):"WEEKLY"!==this.opts.freq||this.opts.byYearDay&&this.opts.byYearDay.length>0||this.opts.byWeekNo&&this.opts.byWeekNo.length>0?"YEARLY"===this.opts.freq&&(this.opts.byDay||this.opts.byMonthDay||this.opts.byYearDay||this.opts.byWeekNo)||"WEEKLY"===this.opts.freq&&this.opts.byYearDay&&this.opts.byYearDay.length>0||"WEEKLY"===this.opts.freq&&this.opts.byWeekNo&&this.opts.byWeekNo.length>0?this._allYearlyComplex(a,b):["HOURLY","MINUTELY","SECONDLY"].includes(this.opts.freq)&&!this.opts.rscale&&(this.opts.byMonth||this.opts.byWeekNo||this.opts.byYearDay||this.opts.byMonthDay||this.opts.byDay||this.opts.byHour||this.opts.byMinute||this.opts.bySecond||this.opts.bySetPos)?this._allSubDailyPeriods(a):("MINUTELY"===this.opts.freq||"SECONDLY"===this.opts.freq)&&(this.opts.byMonth||this.opts.byWeekNo||this.opts.byYearDay||this.opts.byMonthDay||this.opts.byDay)?this._allMinutelySecondlyComplex(a):"MONTHLY"===this.opts.freq&&this.opts.byWeekNo&&this.opts.byWeekNo.length>0?this._allMonthlyByWeekNo(a,b):"MONTHLY"===this.opts.freq&&this.opts.byYearDay&&this.opts.byYearDay.length>0&&!this.opts.byDay&&!this.opts.byMonthDay?this._allMonthlyByYearDay(a,b):("MINUTELY"===this.opts.freq||"HOURLY"===this.opts.freq)&&this.opts.bySetPos?this._allDailyMinutelyHourlyWithBySetPos(a):this._allFallback(a):this._allWeekly(a,b)}mergeRecurrenceDates(a){let b=ia(a);if(!this.opts.rDate?.length)return this.excludeExDates(b);let c=this.getSortedRDates(),d=[],e=0,f=c[e]?.epochNanoseconds;for(let a of b){let b=a.epochNanoseconds;for(;void 0!==f&&f<b;)d.push(c[e++]),f=c[e]?.epochNanoseconds;this.isExcludedEpoch(b)||d.push(a),f===b&&(f=c[++e]?.epochNanoseconds)}for(;e<c.length;)d.push(c[e++]);return d}isExcluded(a){return this.isExcludedEpoch(a.epochNanoseconds)}isExcludedEpoch(a){return!!this.opts.exDate&&0!==this.opts.exDate.length&&(void 0===this.exDateEpochNs&&(this.exDateEpochNs=new Set(this.opts.exDate.map(a=>a.epochNanoseconds))),this.exDateEpochNs.has(a))}getSortedRDates(){return this.sortedRDatesCache??=this.excludeExDates(ia(this.opts.rDate??[]))}numericRDateLowerBound(a,b){let c=this.getSortedRDates(),d=0,e=c.length;for(;d<e;){let f=d+Math.floor((e-d)/2),g=c[f].epochNanoseconds;(b?g>a:g>=a)?e=f:d=f+1}return d}excludeExDates(a){return this.opts.exDate&&0!==this.opts.exDate.length?a.filter(a=>!this.isExcluded(a)):a}applyCountLimitAndMergeRDates(a,b){let c=this.opts.count,d=void 0!==c&&a.length>c?a.slice(0,Math.max(c,0)):a,e=this.mergeRecurrenceDates(d);return b&&(this.opts.rDate||this.opts.exDate)?this.applyIterator(e,b):e}iterateRecurrenceSet(b){let c=[],d=this.getSortedRDates(),e=0,f,g=!1,h=a=>{let d=a.epochNanoseconds;return!!(f===d||(f=d,this.isExcluded(a)))||(b(a,c.length)?(c.push(a),!0):(g=!0,!1))};for((void 0===this.opts.count||this.opts.count>0)&&new a({...this.cloneOptions(),rDate:void 0,exDate:void 0,cache:!1}).allInternal(a=>{if(!(a=>{for(;e<d.length&&d[e].epochNanoseconds<a;)if(!h(d[e++]))return!1;return!0})(a.epochNanoseconds)||!h(a))return!1;for(;e<d.length&&d[e].epochNanoseconds===a.epochNanoseconds;)e++;return!0});!g&&e<d.length&&h(d[e++]););return c}applyIterator(a,b){let c=[];for(let d of a){if(!b(d,c.length))break;c.push(d)}return c}shouldBreakForCountLimit(a){return void 0!==this.opts.count&&a>=this.opts.count}hasTimeOfDayBetween(a,b){if(hl.PlainTime.compare(a,b)>=0)return!1;let c=this.originalDtstart,d=this.opts.byHour??[c.hour],e=this.opts.byMinute??[c.minute],f=this.opts.bySecond??[c.second];for(let g of d)for(let d of e)for(let e of f){let f=hl.PlainTime.from({hour:g,minute:d,second:e,millisecond:c.millisecond,microsecond:c.microsecond,nanosecond:c.nanosecond});if(hl.PlainTime.compare(f,a)>=0&&0>hl.PlainTime.compare(f,b))return!0}return!1}assertNumericCandidateReachable(a){if(a&&a.periodIndex>=this.maxIterations)throw Error(`Maximum iterations (${this.maxIterations}) exceeded in all()`)}numericExhaustionCandidate(a){return a.count<a.maximumCount?a.select(a.count):a.count>0?a.select(a.count-1):null}tryNumericNext(a,b){let c=this.getNumericQueryPlan();if(!c)return{handled:!1};let d=c.lowerBound(a,!b);if(!this.opts.rDate&&!this.opts.exDate){if(d>=c.count)return this.assertNumericCandidateReachable(this.numericExhaustionCandidate(c)),{handled:!0,value:null};let a=c.select(d);return a?(this.assertNumericCandidateReachable(a),{handled:!0,value:this.zdtFromEpochMs(a.epochMilliseconds)}):{handled:!1}}let e=this.getSortedRDates()[this.numericRDateLowerBound(a,!b)];for(;d<c.count;){let a=c.select(d);if(!a)return{handled:!1};let b=BigInt(a.epochMilliseconds)*hA;if(this.assertNumericCandidateReachable(a),e&&e.epochNanoseconds<b)return{handled:!0,value:e};if(!this.isExcludedEpoch(b))return{handled:!0,value:this.zdtFromEpochMs(a.epochMilliseconds)};d+=1}let f=this.numericExhaustionCandidate(c);return this.assertNumericCandidateReachable(f),{handled:!0,value:e??null}}tryNumericPrevious(a,b){let c=this.getNumericQueryPlan();if(!c)return{handled:!1};let d=c.lowerBound(a,b),e=d<c.count?c.select(d):this.numericExhaustionCandidate(c);this.assertNumericCandidateReachable(e);let f=d-1;if(!this.opts.rDate&&!this.opts.exDate){if(f<0)return{handled:!0,value:null};let a=c.select(f);return a?{handled:!0,value:this.zdtFromEpochMs(a.epochMilliseconds)}:{handled:!1}}let g=null;for(;f>=0;){let a=c.select(f);if(!a)return{handled:!1};if(!this.isExcludedEpoch(BigInt(a.epochMilliseconds)*hA)){g=a;break}--f}let h=this.getSortedRDates(),i=this.numericRDateLowerBound(a,b)-1,j=i>=0?h[i]:null;return!g||j&&j.epochNanoseconds>BigInt(g.epochMilliseconds)*hA?{handled:!0,value:j}:{handled:!0,value:this.zdtFromEpochMs(g.epochMilliseconds)}}tryNumericBetween(a,b,c){if(a>b)return{handled:!1};let d=this.getNumericQueryPlan();if(!d)return{handled:!1};let e=d.lowerBound(a,!c),f=d.lowerBound(b,c),g=d.lowerBound(b,!0),h=g<d.count?d.select(g):this.numericExhaustionCandidate(d);if(this.assertNumericCandidateReachable(h),e>=f&&!this.opts.rDate)return{handled:!0,value:[]};if("fixed-step"!==d.kind&&this.assertCandidateBudget(f-e),!this.opts.rDate&&!this.opts.exDate){let a=Array(f-e),b=d.epochAt;if(b)for(let c=e;c<f;c++){let d=b(c);if(Number.isNaN(d))return{handled:!1};a[c-e]=this.zdtFromEpochMs(d)}else for(let b=e;b<f;b++){let c=d.select(b);if(!c)return{handled:!1};a[b-e]=this.zdtFromEpochMs(c.epochMilliseconds)}return{handled:!0,value:a}}let i=[],j=d.epochAt;for(let a=e;a<f;a++){let b;if(j){if(Number.isNaN(b=j(a)))return{handled:!1}}else{let c=d.select(a);if(!c)return{handled:!1};b=c.epochMilliseconds}let c=BigInt(b)*hA;this.isExcludedEpoch(c)||i.push(this.zdtFromEpochMs(b))}let k=this.getSortedRDates(),l=this.numericRDateLowerBound(a,!c),m=this.numericRDateLowerBound(b,c),n=[],o=0,p=l;for(;o<i.length||p<m;){let a=i[o],b=k[p];!b||a&&a.epochNanoseconds<=b.epochNanoseconds?(n.push(a),o+=1,b&&b.epochNanoseconds===a.epochNanoseconds&&(p+=1)):(n.push(b),p+=1)}return{handled:!0,value:n}}periodScanBudget(a,b,c){return Math.min(c,Math.floor((this.maxIterations-16)/b),Math.floor(this.maxCandidateEvaluations/(a.candidatesPerPeriod*b))-16)}isExcludedEpochMilliseconds(a){return!!this.opts.exDate?.length&&this.isExcludedEpoch(BigInt(a)*hA)}periodScanForward(a,b,c,d=1){let e=this.originalDtstart.epochMilliseconds,f=this.opts.until?.epochMilliseconds,g=Math.max(b,e);if(void 0!==f&&g>f)return null;let h=this.periodScanBudget(a,d,1e3),i=!!this.opts.exDate?.length,j=a.stepMilliseconds;if(void 0!==j){let a=e+Math.ceil((g-e)/j)*j;a<g?a+=j:a-j>=g&&(a-=j);for(let b=0;b<h&&h$(a);b++,a+=j){if(void 0!==f&&a>f)return null;if(void 0!==c&&a>c||!i||!this.isExcludedEpochMilliseconds(a))return a}return}let k=a.patternForPeriod,l=a.baseDayForPeriod,m=a.rankedPeriodWallSpan,n="UTC"===this.tzid,o=n?void 0:this.getZoneResolver(),p=this.timeSlots,q=p.length,r=p.at(0),s=p.at(q-1),t=Math.max(0,a.periodOfWall(n?g:g-864e5));for(let a=0;a<h;a++,t++){if(m&&!n){let a=m(t);if(!a||o.timeOfDayMayHitGap(p,a[0]-864e5,a[1]+864e5))return}let a=k(t);if(!a)return;let b=a.count;if(0===b)continue;let d=l(t),e=a.dayOffsets,h=(d+e[0])*864e5+r,j=(d+e[e.length-1])*864e5+s;if(!h$(h)||!h$(j))return;let u=n?0:o.wallSpanConstantOffsetMs(h,j),v=a.selected;if(!Number.isNaN(u)){if(!h$(h-u)||!h$(j-u))return;if(j-u<g)continue;if(1===b){let a;if(v||1!==q){let b=v?v[0]:0;a=(d+e[Math.floor(b/q)])*864e5+p.at(b%q)-u}else a=h-u;if(a<g)continue;if(void 0!==f&&a>f)return null;if(void 0!==c&&a>c||!i||!this.isExcludedEpochMilliseconds(a))return a;continue}let a=g+u,k=0,l=b;if(v||1!==q){for(;k<l;){let b=k+l>>>1,c=v?v[b]:b;(d+e[Math.floor(c/q)])*864e5+p.at(c%q)>=a?l=b:k=b+1}for(let a=k;a<b;a++){let b=v?v[a]:a,g=(d+e[Math.floor(b/q)])*864e5+p.at(b%q)-u;if(void 0!==f&&g>f)return null;if(void 0!==c&&g>c||!i||!this.isExcludedEpochMilliseconds(g))return g}}else{let g=864e5*d+r;for(;k<l;){let b=k+l>>>1;g+864e5*e[b]>=a?l=b:k=b+1}for(let a=k;a<b;a++){let b=g+864e5*e[a]-u;if(void 0!==f&&b>f)return null;if(void 0!==c&&b>c||!i||!this.isExcludedEpochMilliseconds(b))return b}}continue}for(let a=0;a<b;a++){let b=v?v[a]:a,h=(d+e[Math.floor(b/q)])*864e5+p.at(b%q),j=o.resolveWallEpochMs(h);if(Number.isNaN(j)||!h$(j))return;if(!(j<g)){if(void 0!==f&&j>f)return null;if(void 0!==c&&j>c||!i||!this.isExcludedEpochMilliseconds(j))return j}}}}periodScanBackward(a,b,c){let d=this.originalDtstart.epochMilliseconds,e=this.opts.until?.epochMilliseconds,f=void 0===e?b:Math.min(b,e);if(f<d)return null;let g=this.periodScanBudget(a,8,1e3),h=!!this.opts.exDate?.length,i=a.stepMilliseconds;if(void 0!==i){let a=d+Math.floor((f-d)/i)*i;a>f?a-=i:a+i<=f&&(a+=i);for(let b=0;b<g;b++,a-=i){if(a<d)return null;if(void 0!==c&&a<c||!h||!this.isExcludedEpochMilliseconds(a))return a}return}let j=a.patternForPeriod,k=a.baseDayForPeriod,l=a.rankedPeriodWallSpan,m="UTC"===this.tzid,n=m?void 0:this.getZoneResolver(),o=this.timeSlots,p=o.length,q=o.at(0),r=o.at(p-1),s=a.periodOfWall(m?f:f+864e5);for(let a=0;a<g;a++,s--){if(s<0)return null;if(l&&!m){let a=l(s);if(!a||n.timeOfDayMayHitGap(o,a[0]-864e5,a[1]+864e5))return}let a=j(s);if(!a)return;let b=a.count;if(0===b)continue;let e=k(s),g=a.dayOffsets,i=(e+g[0])*864e5+q,t=(e+g[g.length-1])*864e5+r;if(!h$(i)||!h$(t))return;let u=m?0:n.wallSpanConstantOffsetMs(i,t),v=a.selected;if(!Number.isNaN(u)){if(!h$(i-u)||!h$(t-u))return;if(i-u>f)continue;if(1===b){let a;if(v||1!==p){let b=v?v[0]:0;a=(e+g[Math.floor(b/p)])*864e5+o.at(b%p)-u}else a=i-u;if(a>f)continue;if(a<d)return null;if(void 0!==c&&a<c||!h||!this.isExcludedEpochMilliseconds(a))return a;continue}let a=f+u,j=0,k=b;if(v||1!==p){for(;j<k;){let b=j+k>>>1,c=v?v[b]:b;(e+g[Math.floor(c/p)])*864e5+o.at(c%p)>a?k=b:j=b+1}for(let a=j-1;a>=0;a--){let b=v?v[a]:a,f=(e+g[Math.floor(b/p)])*864e5+o.at(b%p)-u;if(f<d)return null;if(void 0!==c&&f<c||!h||!this.isExcludedEpochMilliseconds(f))return f}}else{let b=864e5*e+q;for(;j<k;){let c=j+k>>>1;b+864e5*g[c]>a?k=c:j=c+1}for(let a=j-1;a>=0;a--){let e=b+864e5*g[a]-u;if(e<d)return null;if(void 0!==c&&e<c||!h||!this.isExcludedEpochMilliseconds(e))return e}}continue}for(let a=b-1;a>=0;a--){let b=v?v[a]:a,i=(e+g[Math.floor(b/p)])*864e5+o.at(b%p),j=n.resolveWallEpochMs(i);if(Number.isNaN(j)||!h$(j))return;if(!(j>f)){if(j<d)return null;if(void 0!==c&&j<c||!h||!this.isExcludedEpochMilliseconds(j))return j}}}}periodEpochsBetween(a,b,c){let d=this.originalDtstart.epochMilliseconds,e=this.opts.until?.epochMilliseconds,f=Math.max(b,d),g=void 0===e?c:Math.min(c,e),h=[];if(f>g)return h;let i=this.periodScanBudget(a,1,1/0),j=!!this.opts.exDate?.length,k=a.stepMilliseconds;if(void 0!==k){let a=d+Math.ceil((f-d)/k)*k;if(a<f?a+=k:a-k>=f&&(a-=k),(g-a)/k>=i)return null;for(let b=a;b<=g;b+=k){if(!h$(b))return null;j&&this.isExcludedEpochMilliseconds(b)||h.push(b)}return h}let l=a.patternForPeriod,m=a.baseDayForPeriod,n=a.rankedPeriodWallSpan,o="UTC"===this.tzid,p=o?void 0:this.getZoneResolver(),q=this.timeSlots,r=q.length,s=q.at(0),t=q.at(r-1),u=Math.max(0,a.periodOfWall(o?f:f-864e5)),v=a.periodOfWall(o?g:g+864e5);if(v-u>=i)return null;for(let a=u;a<=v;a++){if(n&&!o){let b=n(a);if(!b||p.timeOfDayMayHitGap(q,b[0]-864e5,b[1]+864e5))return null}let b=l(a);if(!b)return null;let c=b.count;if(0===c)continue;let d=m(a),e=b.dayOffsets,i=(d+e[0])*864e5+s,k=(d+e[e.length-1])*864e5+t;if(!h$(i)||!h$(k))return null;let u=o?0:p.wallSpanConstantOffsetMs(i,k),v=b.selected;if(!Number.isNaN(u)){if(!h$(i-u)||!h$(k-u))return null;if(k-u<f||i-u>g)continue;if(1===c){let a;if(v||1!==r){let b=v?v[0]:0;a=(d+e[Math.floor(b/r)])*864e5+q.at(b%r)-u}else a=i-u;a>=f&&a<=g&&(!j||!this.isExcludedEpochMilliseconds(a))&&h.push(a);continue}let a=f+u,b=g+u;if(v||1!==r){let f=0;if(i<a){let b=c;for(;f<b;){let c=f+b>>>1,g=v?v[c]:c;(d+e[Math.floor(g/r)])*864e5+q.at(g%r)>=a?b=c:f=c+1}}for(let a=f;a<c;a++){let c=v?v[a]:a,f=(d+e[Math.floor(c/r)])*864e5+q.at(c%r);if(f>b)break;let g=f-u;j&&this.isExcludedEpochMilliseconds(g)||h.push(g)}}else{let f=864e5*d+s,g=0;if(i<a){let b=c;for(;g<b;){let c=g+b>>>1;f+864e5*e[c]>=a?b=c:g=c+1}}for(let a=g;a<c;a++){let c=f+864e5*e[a];if(c>b)break;let d=c-u;j&&this.isExcludedEpochMilliseconds(d)||h.push(d)}}continue}for(let a=0;a<c;a++){let b=v?v[a]:a,c=(d+e[Math.floor(b/r)])*864e5+q.at(b%r),i=p.resolveWallEpochMs(c);if(Number.isNaN(i)||!h$(i))return null;i<f||i>g||j&&this.isExcludedEpochMilliseconds(i)||h.push(i)}}return h}tryPeriodNext(a,b){let c=this.getPeriodQueryPlan();if(!c)return{handled:!1};let d=this.opts.rDate?this.getSortedRDates()[this.numericRDateLowerBound(a,!b)]:void 0,e=this.periodScanForward(c,hY(a,!b),d?hZ(d.epochNanoseconds,!1):void 0);return void 0===e?{handled:!1}:d&&(null===e||BigInt(e)*hA>d.epochNanoseconds)?{handled:!0,value:d}:{handled:!0,value:null===e?null:this.zdtFromEpochMs(e)}}tryPeriodPrevious(a,b){let c=this.getPeriodQueryPlan();if(!c)return{handled:!1};let d=this.opts.rDate?this.numericRDateLowerBound(a,b)-1:-1,e=d>=0?this.getSortedRDates()[d]:null,f=this.periodScanBackward(c,hZ(a,!b),e?hY(e.epochNanoseconds,!1):void 0);return void 0===f||void 0===this.periodScanForward(c,hY(a,b),void 0,2)?{handled:!1}:e&&(null===f||BigInt(f)*hA<e.epochNanoseconds)?{handled:!0,value:e}:{handled:!0,value:null===f?null:this.zdtFromEpochMs(f)}}tryPeriodBetween(a,b,c){if(a>b)return{handled:!1};let d=this.getPeriodQueryPlan();if(!d)return{handled:!1};let e=this.periodEpochsBetween(d,hY(a,!c),hZ(b,!c));if(!e)return{handled:!1};let f=Array(e.length);for(let a=0;a<e.length;a++)f[a]=this.zdtFromEpochMs(e[a]);if(!this.opts.rDate)return{handled:!0,value:f};let g=this.getSortedRDates(),h=this.numericRDateLowerBound(b,c),i=[],j=0,k=this.numericRDateLowerBound(a,!c);for(;j<f.length||k<h;){let a=f[j],b=k<h?g[k]:void 0;!b||a&&a.epochNanoseconds<=b.epochNanoseconds?(i.push(a),j+=1,b&&b.epochNanoseconds===a.epochNanoseconds&&(k+=1)):(i.push(b),k+=1)}return{handled:!0,value:i}}between(b,c,d=!1){let e=h8(b,"after"),f=h8(c,"before"),g=this.tryNumericBetween(e,f,d);if(g.handled)return this.toPublicDates(g.value);let h=this.tryPeriodBetween(e,f,d);if(h.handled)return this.toPublicDates(h.value);let i=new hl.ZonedDateTime(e,this.tzid,this.originalDtstart.calendarId),j=new hl.ZonedDateTime(f,this.tzid,this.originalDtstart.calendarId),k={...this.opts};(!k.until||0>hl.ZonedDateTime.compare(j,k.until))&&(k.until=j),void 0===k.count&&Object.assign(k,this.alignedQueryStart(i));let l=new a({...k,strict:void 0===k.count&&k.strict,temporal:this.outputTemporal}).allInternal(void 0,void 0===k.count?i:void 0);return this.toPublicDates(l.filter(a=>{let b=d?a.epochNanoseconds>=e:a.epochNanoseconds>e,c=d?a.epochNanoseconds<=f:a.epochNanoseconds<f;return b&&c}))}jumpAlignedDtstart(b){if((b=b.withTimeZone(this.originalDtstart.timeZoneId).withCalendar(this.originalDtstart.calendarId)).epochNanoseconds<=this.originalDtstart.epochNanoseconds||this.opts.rscale||this.originalDtstart.timeZoneId!==this.tzid||"MONTHLY"===this.opts.freq&&this.opts.byWeekNo||["MONTHLY","YEARLY"].includes(this.opts.freq)&&!["iso8601","gregory"].includes(this.originalDtstart.calendarId))return this.originalDtstart;let c=this.opts.interval??1,d=b.withPlainTime(this.originalDtstart.toPlainTime()),e;switch(this.opts.freq){case"YEARLY":e="years";break;case"MONTHLY":e="months";break;case"WEEKLY":e="weeks";break;case"DAILY":e="days";break;case"HOURLY":e="hours";break;case"MINUTELY":e="minutes";break;default:e="seconds"}let f=a.normalizeToPolyfill(this.opts.dtstart),g=a.normalizeToPolyfill(b).withTimeZone(f.timeZoneId),h=a.normalizeToPolyfill(d.withPlainTime(this.originalDtstart.toPlainTime())).withTimeZone(f.timeZoneId),i=["hours","minutes","seconds"].includes(e)?g:h,j=Math.floor(f.until(i,{largestUnit:e})[e]/c),k=a=>{switch(e){case"years":return{years:a};case"months":return{months:a};case"weeks":return{weeks:a};case"days":return{days:a};case"hours":return{hours:a};case"minutes":return{minutes:a};default:return{seconds:a}}},l=["years","months","weeks","days"].includes(e),m=()=>{for(;j>0;){if(!l)return f.add(k(j*c));try{let a=this.originalDtstart.toPlainDateTime().add(k(j*c),{overflow:"reject"}),b=this.resolveGeneratedTime(a);if(b)return b}catch{}--j}return this.originalDtstart},n=m();"HOURLY"===this.opts.freq&&1===c&&j>0&&n.subtract({hours:1}).hour===n.hour&&(--j,n=m()),j>0&&["years","months","weeks","days"].includes(e)&&n.toPlainDate().equals(g.toPlainDate())&&hl.ZonedDateTime.compare(n,g)>0&&this.hasTimeOfDayBetween(g.toPlainTime(),n.toPlainTime())&&(--j,n=m());let o=a.normalizeToPolyfill(this.opts.dtstart);return 0>hl.ZonedDateTime.compare(n,o)&&(n=o),n}tryNumericNextEpochNs(a,b){let c=this.getNumericQueryPlan();if(!c)return{handled:!1};let d=c.lowerBound(a,!b);if(!this.opts.rDate&&!this.opts.exDate){if(d>=c.count)return this.assertNumericCandidateReachable(this.numericExhaustionCandidate(c)),{handled:!0,value:null};let a=c.select(d);return a?(this.assertNumericCandidateReachable(a),{handled:!0,value:BigInt(a.epochMilliseconds)*hA}):{handled:!1}}let e=this.getSortedRDates()[this.numericRDateLowerBound(a,!b)];for(;d<c.count;){let a=c.select(d);if(!a)return{handled:!1};let b=BigInt(a.epochMilliseconds)*hA;if(this.assertNumericCandidateReachable(a),e&&e.epochNanoseconds<b)return{handled:!0,value:e.epochNanoseconds};if(!this.isExcludedEpoch(b))return{handled:!0,value:b};d+=1}let f=this.numericExhaustionCandidate(c);return this.assertNumericCandidateReachable(f),{handled:!0,value:e?e.epochNanoseconds:null}}tryPeriodNextEpochNs(a,b){let c=this.getPeriodQueryPlan();if(!c)return{handled:!1};let d=this.opts.rDate?this.getSortedRDates()[this.numericRDateLowerBound(a,!b)]:void 0,e=this.periodScanForward(c,hY(a,!b),d?hZ(d.epochNanoseconds,!1):void 0);return void 0===e?{handled:!1}:d&&(null===e||BigInt(e)*hA>d.epochNanoseconds)?{handled:!0,value:d.epochNanoseconds}:{handled:!0,value:null===e?null:BigInt(e)*hA}}nextEpochNanosecondsInternal(a,b){let c=this.tryNumericNextEpochNs(a,b);if(c.handled)return c.value;let d=this.tryPeriodNextEpochNs(a,b);if(d.handled)return d.value;let e=this.nextInternal(a,b);return e?e.epochNanoseconds:null}matches(a){let b=h8(a,"date");return this.nextEpochNanosecondsInternal(b,!0)===b}occursOn(a){let c,d,e;if("string"==typeof a){if(/^\d{4}-\d{2}-\d{2}$/.test(a)){let b=Number(a.slice(0,4)),f=Number(a.slice(5,7)),g=Number(a.slice(8,10));f>=1&&f<=12&&g>=1&&g<=this.daysInGregorianMonth(b,f)&&(c=b,d=f,e=g)}}else"object"==typeof a&&a&&"iso8601"===a.calendarId&&"number"==typeof a.year&&"number"==typeof a.month&&"number"==typeof a.day&&Number.isInteger(a.year)&&Number.isInteger(a.month)&&Number.isInteger(a.day)&&a.year>-271820&&a.year<275759&&a.month>=1&&a.month<=12&&a.day>=1&&a.day<=this.daysInGregorianMonth(a.year,a.month)&&(c=a.year,d=a.month,e=a.day);if(void 0!==c){let a=h_(c,d,e),b=864e5*a,f=(a+1)*864e5;if("UTC"===this.tzid){let a=BigInt(b)*hA,c=BigInt(f)*hA,d=this.nextEpochNanosecondsInternal(a,!0);return null!==d&&d<c}let g=this.getZoneResolver(),h=g.resolveWallEpochMs(b),i=g.resolveWallEpochMs(f);if(!Number.isNaN(h)&&!Number.isNaN(i)&&h<i){let a=BigInt(h)*hA,b=BigInt(i)*hA,c=this.nextEpochNanosecondsInternal(a,!0);return null!==c&&c<b}}let f=b??=new hl.PlainTime(0,0,0),g=hl.PlainDate.from(a.toString()),h=g.toZonedDateTime({timeZone:this.tzid,plainTime:f});if(!h.toPlainDate().equals(g))return!1;let i=g.add({days:1}).toZonedDateTime({timeZone:this.tzid,plainTime:f}),j=this.nextEpochNanosecondsInternal(h.epochNanoseconds,!0);return null!==j&&j<i.epochNanoseconds}nextInternal(a,b){let c=this.tryNumericNext(a,b);if(c.handled)return c.value;let d=this.tryPeriodNext(a,b);if(d.handled)return d.value;let e=null,f=this.includeDtstart||this.opts.rDate||this.opts.exDate?void 0:hY(a,!b);return(void 0===this.opts.count?this.ruleFromAlignedDtstart(new hl.ZonedDateTime(a,this.tzid)):this).allInternal(c=>(b?!(c.epochNanoseconds>=a):!(c.epochNanoseconds>a))||((!e||c.epochNanoseconds<e.epochNanoseconds)&&(e=c),!1),void 0,f),e}next(a=new Date,b=!1){return this.toPublicDate(this.nextInternal(h8(a,"after"),b))}alignedQueryStart(a){let b=this.jumpAlignedDtstart(a),c=b.epochNanoseconds!==this.originalDtstart.epochNanoseconds,{freq:d,byWeekNo:e,byDay:f,byMonthDay:g,byYearDay:h}=this.opts,i=c&&"YEARLY"===d&&e&&!f&&!g&&!h;return{dtstart:b,includeDtstart:this.includeDtstart&&!c,...i?{byDay:[hq.find(a=>hr[a]===this.originalDtstart.dayOfWeek)]}:{}}}ruleFromAlignedDtstart(b){let c=this.alignedQueryStart(b);return c.dtstart.epochNanoseconds===this.originalDtstart.epochNanoseconds?this:new a({...this.opts,temporal:this.outputTemporal,...c})}previous(a=new Date,b=!1){let c=h8(a,"before"),d=this.tryNumericPrevious(c,b);if(d.handled)return this.toPublicDate(d.value);let e=this.tryPeriodPrevious(c,b);if(e.handled)return this.toPublicDate(e.value);let f=null;if(this.opts.rDate?.length){let a=this.numericRDateLowerBound(c,b)-1;f=a>=0?this.getSortedRDates()[a]:null}let g=this.previousFromRule(c,b,f?.epochNanoseconds);return!g||f&&f.epochNanoseconds>g.epochNanoseconds?this.toPublicDate(f):this.toPublicDate(g)}previousFromRule(b,c,d){let e=this.opts.rDate&&this.opts.rDate.length>0?new a({...this.opts,temporal:this.outputTemporal,rDate:void 0}):this,f=a=>{let d=null;return a.allInternal(a=>(c?!(a.epochNanoseconds>b):!(a.epochNanoseconds>=b))&&(d=a,!0)),d};if(void 0!==e.opts.count)return f(e);let g=e.opts.until?.epochNanoseconds,h=new hl.ZonedDateTime(void 0!==g&&g<b?g:b,e.tzid,e.originalDtstart.calendarId),i=e.opts.interval??1;for(let a=0;a<16;a++){let b=0===a?h:h.subtract(e.freqDuration(i*4**a)),c=void 0!==d&&b.epochNanoseconds<=d;c&&(b=new hl.ZonedDateTime(d,e.tzid,e.originalDtstart.calendarId));let g=e.ruleFromAlignedDtstart(b),j=f(g);if(j||g===e||c)return j}return f(e)}freqDuration(a){switch(this.opts.freq){case"YEARLY":return{years:a};case"MONTHLY":return{months:a};case"WEEKLY":return{weeks:a};case"DAILY":return{days:a};case"HOURLY":return{hours:a};case"MINUTELY":return{minutes:a};default:return{seconds:a}}}toString(){let a=this.hasDateValues(),b=this.originalDtstart.toString({smallestUnit:"second"}).replace(/[-:]/g,""),c=a?`DTSTART;VALUE=DATE:${b.slice(0,8)}`:`DTSTART;TZID=${this.tzid}:${b.slice(0,15)}`,d=[],{freq:e,interval:f,count:g,until:h,byHour:i,byMinute:j,bySecond:k,byDay:l,byMonth:m,byMonthDay:n,bySetPos:o,byWeekNo:p,byYearDay:q,wkst:r,rDate:s,exDate:t}=this.opts;this.opts.rscale&&d.push(`RSCALE=${this.opts.rscale}`),this.opts.rscale&&this.opts.skip&&d.push(`SKIP=${this.opts.skip}`),d.push(`FREQ=${e}`),1!==f&&d.push(`INTERVAL=${f}`),void 0!==g&&1/0!==g&&d.push(`COUNT=${g}`),h&&d.push(`UNTIL=${a?this.formatIcsDate(h):this.formatIcsDateTime(h)}`),i&&d.push(`BYHOUR=${i.join(",")}`),j&&d.push(`BYMINUTE=${j.join(",")}`),k&&d.push(`BYSECOND=${k.join(",")}`),l&&d.push(`BYDAY=${l.join(",")}`),m&&d.push(`BYMONTH=${m.join(",")}`),n&&d.push(`BYMONTHDAY=${n.join(",")}`),o&&d.push(`BYSETPOS=${o.join(",")}`),p&&d.push(`BYWEEKNO=${p.join(",")}`),q&&d.push(`BYYEARDAY=${q.join(",")}`),r&&d.push(`WKST=${r}`);let u=[c,`RRULE:${d.join(";")}`];return s&&u.push(...this.formatDateLines("RDATE",s,a)),t&&u.push(...this.formatDateLines("EXDATE",t,a)),u.join(`
`)}formatDateLines(a,b,c){if(!c)return[`${a}:${this.joinDates(b)}`];let d=[],e=[];for(let a of b)this.isStartOfDay(a)&&!this.readDateTimes?.has(a.epochNanoseconds)?d.push(this.formatIcsDate(a)):e.push(a);let f=[];return d.length&&f.push(`${a};VALUE=DATE:${d.join(",")}`),e.length&&f.push(`${a}:${this.joinDates(e)}`),f}hasDateValues(){return!0===this.opts.allDay&&this.isStartOfDay(this.originalDtstart)}isStartOfDay(a){let b=a.withTimeZone(this.tzid);return b.toPlainDate().toZonedDateTime({timeZone:this.tzid}).epochNanoseconds===b.epochNanoseconds}formatIcsDate(a){return a.withTimeZone(this.tzid).toString().slice(0,10).replace(/-/g,"")}formatIcsDateTime(a){return a.toInstant().toString().replace(/[-:]/g,"").slice(0,15)+"Z"}joinDates(a){return a.map(a=>this.formatIcsDateTime(a))}get monthDaysWithSkip(){let{freq:a,rscale:b,skip:c,byMonthDay:d,byWeekNo:e,byYearDay:f}=this.opts;if(!(!b||"OMIT"===c||e||f))return"MONTHLY"===a||"YEARLY"===a?d:void 0}generateMonthlyDateCandidates(a){let{byDay:b,byMonth:c,byMonthDay:d}=this.opts;if(!b&&!d)return[a];if(c&&!c.includes(a.month))return[];let e=1===a.day?a:a.with({day:1}),f=this.monthDaysWithSkip;if(f){let a=[];for(let b of f){let c=this.applySkipForDay(e,b);c&&this.matchesPeriodByDay(c)&&a.push(c)}return a}let g=e.add({months:1}).subtract({days:1}).day;return this.expandedMonthDays(g,b?e.dayOfWeek:1).map(a=>e.with({day:a}))}generateMonthlyOccurrences(a){let b=[];return this.visitDateTimeCandidates(this.generateMonthlyDateCandidates(a.toPlainDate()),1,a=>(b.push(a),!0)),b}generateYearlyDateCandidates(a){let b=this.opts.byMonth?this.opts.byMonth.filter(a=>"number"==typeof a).sort((a,b)=>a-b):this.opts.byMonthDay||this.opts.byDay?[1,2,3,4,5,6,7,8,9,10,11,12]:[this.originalDtstart.month],c=[],d="YEARLY"===this.opts.freq&&!this.opts.byWeekNo,e=d&&!!this.opts.byYearDay,f="YEARLY"===this.opts.freq&&!!this.opts.byWeekNo&&!!(this.opts.byMonthDay||this.opts.byYearDay);if(!this.hasOrdinalByDay||this.opts.byMonth||e||this.monthDaysWithSkip){if(!this.opts.byYearDay&&!this.opts.byWeekNo)for(let d of b){let b=a.with({month:d,day:1});c.push(...this.generateMonthlyDateCandidates(b))}}else{for(let b of this.opts.byDay){let d=h4(b);if(!d||0===d.ord)continue;let e=d.ord,f=hr[d.weekday],g;if(e>0){let b=a.with({month:1,day:1}),c=(f-b.dayOfWeek+7)%7;g=b.add({days:c+7*(e-1)})}else{let b=a.with({month:12,day:31}),c=(b.dayOfWeek-f+7)%7;g=b.subtract({days:c+7*(-e-1)})}g.year===a.year&&c.push(g)}if(d){let b=a.with({month:1,day:1});for(let a of this.opts.byDay){let d=h4(a);if(!d||0!==d.ord)continue;let e=b.add({days:(hr[d.weekday]-b.dayOfWeek+7)%7});for(;e.year===b.year;e=e.add({days:7}))c.push(e)}this.opts.byMonthDay&&(c=c.filter(a=>this.matchesByMonthDay(a)))}}if(this.opts.byYearDay&&!f){let b=a.with({month:12,day:31}).dayOfYear;for(let d of this.opts.byYearDay){let f=d>0?d:b+d+1;if(f<=0||f>b)continue;let g=(this.opts.freq,a.with({month:1,day:1}).add({days:f-1}));(!this.opts.byMonth||this.opts.byMonth.includes(g.month))&&(!e||this.matchesByMonthDay(g)&&this.matchesPeriodByDay(g))&&c.push(g)}}if(this.opts.byWeekNo&&"YEARLY"===this.opts.freq){for(let b of this.yearlyWeekDates(a,f))(!this.opts.byMonth||this.opts.byMonth.includes(b.month))&&c.push(b);f&&(c=c.filter(a=>this.matchesByMonthDay(a)&&this.matchesByYearDay(a)))}else if(this.opts.byWeekNo){let{lastWeek:b,firstWeekStart:d,tokens:e}=this.isoWeekByDay(a);for(let a of this.opts.byWeekNo){let f=a>0?a-1:b+a;f<0||f>=b||c.push(...this.addByDayDates(e,d.add({weeks:f})))}}return this.sortedUniqueDateCandidates(c)}matchesPeriodByDay(a){if(!this.opts.byDay)return!0;let b="MONTHLY"===this.opts.freq||!!this.opts.byMonth;for(let c of this.parsedByDayTokens??[]){if(a.dayOfWeek!==c.isoDay)continue;if(0===c.ord)return!0;let d=b?a.day:a.dayOfYear,e=b?a.daysInMonth:a.daysInYear;if((c.ord>0?Math.ceil(d/7):-Math.ceil((e-d+1)/7))===c.ord)return!0}return!1}addByDayDates(a,b){let c=hr[this.opts.wkst||"MO"],d=[];for(let e of a){if(!e)continue;let a=hr[e],f=b.add({days:(a-c+7)%7});(!this.opts.byMonth||this.opts.byMonth.includes(f.month))&&d.push(f)}return this.sortedUniqueDateCandidates(d)}findNextValidValue(a,b,c){return b.find(b=>c(b,a)>0)||null}findNextValidDate(a){if(this.opts.byWeekNo&&this.opts.byYearDay){let b=a.with({month:1,day:1,hour:0,minute:0,second:0,millisecond:0});for(let a of this.opts.byYearDay.map(a=>{let c=b.with({month:12,day:31}).dayOfYear;return a>0?a:c+a+1})){let c=b.add({days:a-1});if(this.matchesByWeekNo(c))break}}if(this.opts.byMonth){let b=this.opts.byMonth.filter(a=>"number"==typeof a);if(b.length&&!b.includes(a.month)){let c=[...b].sort((a,b)=>a-b),d=this.findNextValidValue(a.month,c,(a,b)=>a-b);return a=d?a.with({month:d,day:1,hour:0,minute:0,second:0}):a.add({years:1}).with({month:c[0],day:1,hour:0,minute:0,second:0}),a=this.applyTimeOverride(a)}}if(this.opts.byWeekNo&&!this.matchesByWeekNo(a))return a=a.add({weeks:1}).with({hour:0,minute:0,second:0}),a=this.applyTimeOverride(a);if(this.opts.byYearDay&&!this.matchesByYearDay(a)){let b=[...this.opts.byYearDay].sort((a,b)=>a-b),c=a.dayOfYear,d=a.with({month:12,day:31}).dayOfYear,e=b.find(a=>(a>0?a:d+a+1)>c);if(e){let b=e>0?e:d+e+1;a="MINUTELY"===this.opts.freq||"SECONDLY"===this.opts.freq?a.with({month:1,day:1,hour:0,minute:0,second:0,millisecond:0}).add({days:b-1}):a.with({month:1,day:1}).add({days:b-1})}else{let c=a.add({years:1}),d=c.with({month:12,day:31}).dayOfYear,e=b[0];if(void 0!==e){let b=e>0?e:d+e+1;a="MINUTELY"===this.opts.freq||"SECONDLY"===this.opts.freq?c.with({month:1,day:1,hour:0,minute:0,second:0,millisecond:0}).add({days:b-1}):c.with({month:1,day:1}).add({days:b-1})}}return a=this.applyTimeOverride(a)}if(this.opts.byMonthDay&&!this.matchesByMonthDay(a)){let b=[...this.opts.byMonthDay].sort((a,b)=>a-b),c=a.with({day:1}).add({months:1}).subtract({days:1}).day,d=a.day,e=b.map(a=>a>0?a:c+a+1).filter(a=>a>0&&a<=c).sort((a,b)=>a-b),f=this.findNextValidValue(d,e,(a,b)=>a-b);if(f)a=a.with({day:f,hour:0,minute:0,second:0});else{let c=a.add({months:1}).with({day:1}),d=c.add({months:1}).subtract({days:1}).day,e=b[0];a=void 0!==e?c.with({day:Math.max(1,Math.min(e>0?e:d+e+1,d)),hour:0,minute:0,second:0}):a.add({months:1}).with({day:1,hour:0,minute:0,second:0})}return a=this.applyTimeOverride(a)}if(this.opts.byDay&&!this.matchesByDay(a)){let b=this.allByDayIsoDays;if(!b?.length)return this.applyTimeOverride(a.add({days:1}).with({hour:0,minute:0,second:0}));let c=this.findNextValidValue(a.dayOfWeek,b,(a,b)=>a-b);if(c){let b=(c-a.dayOfWeek+7)%7;a=a.add({days:b}).with({hour:0,minute:0,second:0})}else{let c=(b[0]-a.dayOfWeek+7)%7;a=a.add({days:c+7}).with({hour:0,minute:0,second:0})}return a=this.applyTimeOverride(a)}switch(this.opts.freq){case"SECONDLY":case"MINUTELY":case"HOURLY":a=a.add({days:1}).with({hour:0,minute:0,second:0});break;case"DAILY":case"WEEKLY":a=a.add({months:1}).with({day:1,hour:0,minute:0,second:0});break;case"MONTHLY":case"YEARLY":a=a.add({years:1}).with({month:1,day:1,hour:0,minute:0,second:0})}return this.applyTimeOverride(a)}applyBySetPos(a){let{bySetPos:b}=this.opts;if(!b||!b.length)return a;let c=[...a].sort((a,b)=>hl.ZonedDateTime.compare(a,b));return this.applyBySetPosToSortedList(c).sort((a,b)=>hl.ZonedDateTime.compare(a,b))}yearlyWeekDates(a,b){return this.yearlyWeekOffsets(a.dayOfWeek,a.daysInYear,a.subtract({years:1}).daysInYear,a.add({years:1}).daysInYear,b).map(b=>a.add({days:b}))}isoWeekByDay(a){let b=hr[this.opts.wkst||"MO"],c=a.with({month:1,day:4}),d=(c.dayOfWeek-b+7)%7,e=c.subtract({days:d}),f=c.add({years:1}).with({month:1,day:4}),g=f.subtract({days:(f.dayOfWeek-b+7)%7});return{lastWeek:e.until(g,{largestUnit:"days"}).days/7,firstWeekStart:e,tokens:this.opts.byDay?.length?this.opts.byDay.map(a=>h3(a)).filter(a=>null!==a):[Object.entries(hr).find(([,a])=>a===this.originalDtstart.dayOfWeek)[0]]}}generateDateCandidatesForWeekInYear(a,b){let c=[],d=this.originalDtstart.toPlainDate().with({year:a,month:1,day:1}),{lastWeek:e,firstWeekStart:f,tokens:g}=this.isoWeekByDay(d);if(b>0&&b>e||b<0&&-b>e)return c;let h=f.add({weeks:b>0?b-1:e+b});return c.push(...this.addByDayDates(g,h)),this.sortedUniqueDateCandidates(c)}getRscaleCalendarId(){return({GREGORIAN:"gregory",CHINESE:"chinese",HEBREW:"hebrew",INDIAN:"indian"})[this.opts.rscale?.toUpperCase()||""]||null}assertRscaleCalendarSupported(b){if("gregory"===b||"iso8601"===b)return;let c=a.rscaleCalendarSupport[b];if(!0===c)return;if(!1===c)throw Error(`RSCALE=${this.opts.rscale} is not supported by the current Temporal/Intl implementation`);let d=!0;try{let a=hk.ZonedDateTime.from("2000-01-01T00:00:00+00:00[UTC]").withCalendar(b);a.year,a.monthCode,a.day}catch{d=!1}if(a.rscaleCalendarSupport[b]=d,!d)throw Error(`RSCALE=${this.opts.rscale} is not supported by the current Temporal/Intl implementation`)}pad2(a){return String(a).padStart(2,"0")}monthMatchesToken(a,b){if("number"==typeof b)return a===`M${this.pad2(b)}`;if(/^\d+L$/i.test(b)){let c=parseInt(b,10);return a===`M${this.pad2(c)}L`}return!1}monthsOfYear(a,b){let c=[];for(let d=1;d<=20;d++)try{let e=hk.PlainDate.from({calendar:a,year:b,month:d,day:1},{overflow:"reject"});c.push(e)}catch{break}return c}rscaleMonth(a,b,c,d){return d.find(a=>a.monthCode===c)||("BACKWARD"===this.opts.skip?d.slice().reverse().find(a=>a.monthCode<c)??this.startOfYear(a,b).subtract({months:1}):"FORWARD"===this.opts.skip?d.find(a=>a.monthCode>c)??this.startOfYear(a,b+1):null)}startOfYear(a,b){return hk.PlainDate.from({calendar:a,year:b,month:1,day:1})}endOfYear(a,b){return this.startOfYear(a,b+1).subtract({days:1})}rscaleFirstWeekStart(a,b,c){let d=hk.PlainDate.from({calendar:a,year:b,month:1,day:4}),e=(d.dayOfWeek-c+7)%7;return d.subtract({days:e})}rscaleLastWeekCount(a,b,c){let d=this.rscaleFirstWeekStart(a,b,c);return Math.floor(this.endOfYear(a,b).since(d).days/7)+1}toRscaleZdt(a){return hk.ZonedDateTime.from(a.toString())}rscaleDate(a){return hl.PlainDate.from(a.withCalendar("iso8601").toString())}rscaleDateAfterUntil(a){if(!this.opts.until)return!1;let b=this.opts.until.withTimeZone(this.generationTimeZone).toPlainDate().withCalendar("iso8601");return hl.PlainDate.compare(this.rscaleDate(a),b)>0}rscaleMatchesByYearDay(a,b){let c=this.opts.byYearDay;if(!c||0===c.length)return!0;let d=this.endOfYear(a,b.year).dayOfYear;return c.some(a=>a>0?b.dayOfYear===a:b.dayOfYear===d+a+1)}rscaleMatchesByWeekNo(a,b){let c=this.opts.byWeekNo;if(!c||0===c.length)return!0;let d=hr[this.opts.wkst||"MO"],e=b.subtract({days:(b.dayOfWeek-d+7)%7}).add({days:(4-d+7)%7}).year,f=this.rscaleFirstWeekStart(a,e,d),g=this.rscaleLastWeekCount(a,e,d),h=Math.floor(b.since(f).days/7)+1;return c.some(a=>a>0?h===a:h===g+a+1)}rscaleMatchesByMonth(a,b){let c=this.opts.byMonth;return!c||0===c.length||c.some(a=>this.monthMatchesToken(b.monthCode,a))}rscaleMatchesByMonthDay(a){let b=this.opts.byMonthDay;if(!b||0===b.length)return!0;let c=a.with({day:1}).add({months:1}).subtract({days:1}).day,d=a.day;return b.some(a=>a>0?d===a:d===c+a+1)}rscaleMatchesByDayBasic(a){let b=this.opts.byDay;if(!b||0===b.length)return!0;let c=b.map(a=>h3(a)).filter(a=>null!==a);return 0===c.length||c.some(b=>hr[b]===a.dayOfWeek)}rscaleDateMatches(a,b){return this.rscaleMatchesByMonth(a,b)&&this.rscaleMatchesByYearDay(a,b)&&this.rscaleMatchesByWeekNo(a,b)&&this.rscaleMatchesByMonthDay(b)&&this.rscaleMatchesByDayBasic(b)}applySkipForDay(a,b){let c=a.daysInMonth,d=b>0?b:c+b+1;return d>=1&&d<=c?a.with({day:d}):"BACKWARD"===this.opts.skip?d<1?a.subtract({days:1}):a.with({day:c}):"FORWARD"===this.opts.skip?d<1?a:a.add({months:1}):null}generateMonthlyOccurrencesRscale(a,b){let c=[],d=this.opts.byMonthDay,e=this.opts.byDay;if(!e&&!d){let d=this.toRscaleZdt(this.originalDtstart).withCalendar(a).day,e=this.applySkipForDay(b,d);return e&&c.push(this.rscaleDate(e)),c}let f=a=>{c.push(this.rscaleDate(a))};if(d&&d.length>0)for(let a of d){let c=this.applySkipForDay(b,a);c&&f(c)}if(e&&e.length>0){let a={},c=b;for(;c.month===b.month&&c.year===b.year;){let b=c.dayOfWeek;(a[b]||=[]).push(c),c=c.add({days:1})}for(let b of e){let c=h4(b);if(!c)continue;let d=c.ord,e=a[hr[c.weekday]]||[];if(0!==e.length)if(0===d)for(let a of e)f(a);else{let a=e[d>0?d-1:e.length+d];a&&f(a)}}}return this.sortedUniqueDateCandidates(c)}_allRscaleNonGregorian(a,b){let c=this.getRscaleCalendarId();if(!c)return this._allFallback(a);this.assertRscaleCalendarSupported(c);let d=[],e=this.createCandidateWorkBudget(),f=0,g=this.originalDtstart,h=this.toRscaleZdt(g).withCalendar(c),i=this.opts.interval??1;if(!this.addDtstartIfNeeded(d,a))return this.applyCountLimitAndMergeRDates(d,a);if("YEARLY"===this.opts.freq){let j=0;for(;;){if(++f>this.maxIterations)throw Error(`Maximum iterations (${this.maxIterations}) exceeded in all()`);let k=h.year+j*i,l=[],m=this.opts.byMonth,n=this.monthsOfYear(c,k);if(this.opts.byWeekNo&&this.opts.byWeekNo.length>0){let a=this.startOfYear(c,k);for(let b of this.yearlyWeekDates(a,!1))this.rscaleMatchesByMonth(c,b)&&this.rscaleMatchesByYearDay(c,b)&&l.push(this.rscaleDate(b))}else if(this.opts.byYearDay&&this.opts.byYearDay.length>0){let a=this.startOfYear(c,k),b=this.endOfYear(c,k).dayOfYear;for(let c of this.opts.byYearDay){let d=c>0?c:b+c+1;if(d<1||d>b)continue;let e=a.add({days:d-1});m&&m.length>0&&!m.some(a=>this.monthMatchesToken(e.monthCode,a))||l.push(this.rscaleDate(e))}}else if(m&&0!==m.length)for(let a of m){let b="number"==typeof a?`M${this.pad2(a)}`:`M${this.pad2(parseInt(a,10))}L`,d=this.rscaleMonth(c,k,b,n);d&&l.push(...this.generateMonthlyOccurrencesRscale(c,d))}else{let a=this.rscaleMonth(c,k,h.monthCode,n),b=a?this.applySkipForDay(a,h.day):null;b&&l.push(this.rscaleDate(b))}if(l.length>0&&!this.visitPeriodCandidates(l,b=>this.processOccurrence(b,d,g,a,void 0,e),b??g,this.opts.until,e)||(j++,this.opts.until&&k>this.toRscaleZdt(this.opts.until).withCalendar(c).year))break}return this.applyCountLimitAndMergeRDates(d,a)}if("WEEKLY"===this.opts.freq){let i=hr[this.opts.wkst||"MO"],j=this.opts.byDay?.length?this.opts.byDay.map(a=>h3(a)).filter(a=>null!==a):[Object.entries(hr).find(([,a])=>a===this.originalDtstart.dayOfWeek)[0]],k=h.toPlainDate().subtract({days:(h.dayOfWeek-i+7)%7});for(;;){if(++f>this.maxIterations)throw Error(`Maximum iterations (${this.maxIterations}) exceeded in all()`);let h=[];for(let a of j){let b=hr[a],d=k.add({days:(b-i+7)%7});if(this.opts.byWeekNo&&this.opts.byWeekNo.length>0){let a=k.add({days:(4-i+7)%7}).year,b=this.rscaleFirstWeekStart(c,a,i),e=this.rscaleLastWeekCount(c,a,i),f=Math.floor(d.since(b).days/7)+1;if(!this.opts.byWeekNo.some(a=>a>0?f===a:f===e+a+1))continue}if(this.opts.byYearDay&&this.opts.byYearDay.length>0){let a=this.endOfYear(c,d.year).dayOfYear;if(!this.opts.byYearDay.some(b=>b>0?d.dayOfYear===b:d.dayOfYear===a+b+1))continue}let e=this.opts.byMonth;e&&e.length>0&&!e.some(a=>this.monthMatchesToken(d.monthCode,a))||h.push(this.rscaleDate(d))}if(h.length&&!this.visitPeriodCandidates(h,b=>this.processOccurrence(b,d,g,a,void 0,e),b??g,this.opts.until,e)||(k=k.add({weeks:this.opts.interval??1}),this.rscaleDateAfterUntil(k)))break}return this.applyCountLimitAndMergeRDates(d,a)}if("MONTHLY"===this.opts.freq){let i=h.toPlainDate().with({day:1});for(;;){if(++f>this.maxIterations)throw Error(`Maximum iterations (${this.maxIterations}) exceeded in all()`);let h=i,j=!0,k=this.opts.byMonth;if(k&&k.length>0&&(j=k.some(a=>this.monthMatchesToken(h.monthCode,a))),j){let f=this.generateMonthlyOccurrencesRscale(c,h);if(!this.visitPeriodCandidates(f,b=>this.processOccurrence(b,d,g,a,void 0,e),b??g,this.opts.until,e))break}if(i=i.add({months:this.opts.interval??1}),this.rscaleDateAfterUntil(i))break}return this.applyCountLimitAndMergeRDates(d,a)}if("DAILY"===this.opts.freq){let i=h.toPlainDate();for(;;){if(++f>this.maxIterations)throw Error(`Maximum iterations (${this.maxIterations}) exceeded in all()`);if(this.rscaleDateMatches(c,i)){let c=this.rscaleDate(i);if(!this.visitPeriodCandidates([c],b=>this.processOccurrence(b,d,g,a,void 0,e),b??g,this.opts.until,e))break}if(i=i.add({days:this.opts.interval??1}),this.rscaleDateAfterUntil(i))break}return this.applyCountLimitAndMergeRDates(d,a)}if("HOURLY"===this.opts.freq||"MINUTELY"===this.opts.freq){this.opts.freq;let i="HOURLY"===this.opts.freq?36e5:6e4,j=this.opts.interval??1,k=h.toPlainDate(),l=this.originalDtstart.toInstant().epochMilliseconds;for(;;){if(++f>this.maxIterations)throw Error(`Maximum iterations (${this.maxIterations}) exceeded in all()`);if(this.rscaleDateMatches(c,k)){let c=this.rscaleDate(k);if(!this.visitPeriodCandidates([c],b=>Math.floor((b.toInstant().epochMilliseconds-l)/i)%j!=0||this.processOccurrence(b,d,g,a,void 0,e),b??g,this.opts.until,e))break}if(k=k.add({days:1}),this.rscaleDateAfterUntil(k))break}return this.applyCountLimitAndMergeRDates(d,a)}return this._allFallback(a)}};function ij(a){let b=`Unknown or unsupported time zone: ${"string"==typeof a?`"${a}"`:String(a)}`;if("string"!=typeof a)throw Error(b);try{c.CronExpressionParser.parse("* * * * *",{tz:a,strict:!1,currentDate:new Date})}catch{throw Error(b)}}let ik="19700101T000000",il=new Set(["DTSTART","RRULE","RDATE","EXDATE"]),im={FREQ:"freq",UNTIL:"until",COUNT:"count",INTERVAL:"interval",BYSECOND:"bySecond",BYMINUTE:"byMinute",BYHOUR:"byHour",BYDAY:"byDay",BYMONTHDAY:"byMonthDay",BYYEARDAY:"byYearDay",BYWEEKNO:"byWeekNo",BYMONTH:"byMonth",BYSETPOS:"bySetPos",WKST:"wkst",RSCALE:"rscale",SKIP:"skip"},io=/^([a-z][a-z0-9-]*)[;:]/i,ip=/^[ \t]*[a-z][a-z0-9-]*[;:]|(?:^|[\s;])FREQ=/im;function iq(a){return ip.test(a)}function ir(a){let b=[],c=[],e=null,f=null;for(let g of a.replace(/\r?\n[ \t]/g,"").split(/\r?\n/)){let a=g.trim();if(0===a.length)continue;let h=io.exec(a)?.[1].toUpperCase(),i=h||"RRULE",j=h?a.slice(a.indexOf(":")+1):a;(0,d.default)("BEGIN"!==i&&"END"!==i,"rrule expression should be the DTSTART, RRULE, RDATE and EXDATE lines of a calendar entry, without the BEGIN and END lines around them"),(0,d.default)(il.has(i),`Unsupported property "${i}" in rrule expression. Supported properties: ${[...il].join(", ")}`),"DTSTART"===i&&((0,d.default)(null===e,"rrule expression has more than one DTSTART"),e=j),"RRULE"===i&&((0,d.default)(null===f,"rrule expression has more than one RRULE"),f=j,function(a){let b=new Set;for(let c of a.split(";")){if(0===c.length)continue;let[a,e=""]=c.toUpperCase().split("=");(0,d.default)(e.length>0,`rrule part "${c}" has no value`),(0,d.default)(a in im||a.startsWith("X-"),`Unsupported part "${c}" in rrule expression`),(0,d.default)(!b.has(a),`rrule expression has more than one ${a} part`),b.add(a)}}(j)),("RDATE"===i||"EXDATE"===i)&&c.push([i,j]),b.push(h?a:`RRULE:${a}`)}return(0,d.default)(null!==f,"rrule expression has no RRULE to recur on"),null===e&&((0,d.default)(!/(^|;)COUNT=/i.test(f),"rrule expression uses COUNT, which counts occurrences from DTSTART, so it needs a DTSTART of its own"),b.unshift(`DTSTART:${ik}`)),function(a,b){let c=!b.includes("T");for(let[b,e]of a)for(let a of e.split(",")){let e=c?`a date such as ${a.slice(0,8)}`:`a date time such as ${a}T090000`;(0,d.default)(a.includes("T")!==c,`rrule ${b} "${a}" must have the same value type as DTSTART: ${e}`)}}(c,e??ik),{ics:b.join("\n"),rule:f}}function is(a,b){return new ii({rruleString:a,tzid:b,strict:!0})}function it(a,b){return is(ir(a).ics,b)}function iu(a,b,c,d){return it(a,d).between(b,new Date(c.getTime()+1)).map(iv)}function iv(a){return new Date(a.epochMilliseconds)}function iw(a,b){let{ics:c,rule:e}=ir(a);!function(a,b){let c={...b.options()};for(let b of a.split(";")){let[a,e=""]=b.split("="),f=im[a.toUpperCase()];if(void 0===f)continue;let g=c[f],h=`Unsupported value in rrule part "${b}"`;(0,d.default)(void 0!==g,h),Array.isArray(g)&&(0,d.default)(g.length===new Set(e.toUpperCase().split(",")).size,h)}}(e,is(c,"UTC")),ij(b)}var ix=a.i(72940),iy=a.i(2350);let iz={SEND_IT:"__pgboss__send-it"},iA={error:"error",schedule:"schedule",warning:"warning"},iB="Warning: Clock skew between this instance and the database server. This will not break scheduling, but is emitted any time the skew exceeds 60 seconds.",iC="invalid_schedule",iD=Object.values(i.OM),iE=Object.values(i.nq);function iF(a,b=60){let c=1e3*b;return new Date(Math.floor(a.getTime()/c)*c).toISOString().replace("T"," ").slice(0,19)}function iG(a,b,c){for(;;){let d=a.prev().toDate(),e=d.getTime(),f=iH(b,e-108e5,Math.min(c,e+108e5));if(null!==f&&iK(a)){let b=iJ(a,f,Math.max(f.start,e+1),Math.min(f.end,c));if(null!==b)return b}if(iI(a,d,f))return d;if(null!==f&&e>=f.start&&e<f.end){let b=iJ(a,f,e-f.shift,Math.min(f.start,c));if(null!==b)return b}c=e}}function iH(a,b,d){let e=b=>new c.CronDate(b,a).getUTCOffset(),f=e(b),g=e(d);if(f<=g)return null;let h=Math.floor(b/1e3),i=Math.ceil(d/1e3);for(;i-h>1;){let a=Math.floor((h+i)/2);e(1e3*a)===f?h=a:i=a}let j=(f-g)*6e4;return{start:1e3*i,end:1e3*i+j,shift:j}}function iI(a,b,c){let d=b.getTime();return null===c||d<c.start||d>=c.end?a.includesDate(b):iK(a)&&a.includesDate(new Date(d-c.shift))}function iJ(a,b,c,d){let{second:e}=a.fields,f=1===e.values.length&&0===e.values[0]?6e4:1e3;for(let e=b.start+(Math.ceil((d-b.start)/f)-1)*f;e>=c;e-=f){let c=new Date(e);if(iI(a,c,b))return c}return null}function iK(a){let{hour:b,minute:c}=a.fields;return 24===b.values.length||b.values.length>1&&c.values.length>1}function iL(a){return"string"==typeof a?["true","t","1"].includes(a.toLowerCase()):!0===a||1===a}function iM(a){if(a instanceof Date)return Number.isNaN(a.getTime())?null:a.getTime();if("string"==typeof a||"number"==typeof a){let b=new Date(a).getTime();return Number.isNaN(b)?null:b}if("object"==typeof a&&null!==a)try{let b=a.epochMilliseconds;if("number"==typeof b&&Number.isFinite(b))return b;let c=a.valueOf();if("number"==typeof c&&Number.isFinite(c))return c}catch{}return null}function iN(a){let b=a?.missed;return void 0!==b&&iD.includes(b)?b:i.OM.skip}function iO(a,b,d){return c.CronExpressionParser.parse(a,{tz:"UTC",strict:!1}),ij(b),c.CronExpressionParser.parse(a,{tz:b,strict:!1,currentDate:d})}function iP(a){(0,d.default)("string"==typeof a&&""!==a.trim(),"cron expression must be a non-empty string")}class iQ extends f.default{db;config;manager;stopped=!0;cronMonitorTimer;skewMonitorTimer;_timekeeping;_checkingSkew=!1;warnedSchedules=new Set;secondCronCache=[];leaseUntil=0;secondTickTimer;secondTickOrigin=0;_secondTicking=!1;cursorHint=new Map;sendWarned=new Set;clockSkew=0;events=iA;constructor(a,b,c){super(),this.db=a,this.config=c,this.manager=b}get checkingSkew(){return this._checkingSkew}get timekeeping(){return!!this._timekeeping}get databaseTime(){return this.config.clock.now()+this.clockSkew}get warningContext(){return{emitter:this,db:this.db,schema:this.config.schema,persistWarnings:this.config.persistWarnings,warningEvent:this.events.warning,errorEvent:this.events.error}}async start(){this.stopped&&(this.stopped=!1,this.warnedSchedules.clear(),this.sendWarned.clear(),this.cursorHint.clear(),await this.cacheClockSkew(),await this.manager.createQueue(iz.SEND_IT),setImmediate(()=>this.onCron()),this.cronMonitorTimer=new h.f(this.config.clock,this.config.cronMonitorIntervalSeconds,()=>this.onCron()),this.cronMonitorTimer.start(),this.scheduleSkewMonitor(),this.secondTickOrigin=this.config.clock.now())}async stop(){if(!this.stopped)for(this.stopped=!0,this.skewMonitorTimer&&(this.config.clock.clearTimeout(this.skewMonitorTimer),this.skewMonitorTimer=null),this.cronMonitorTimer&&(this.cronMonitorTimer.stop(),this.cronMonitorTimer=null),this.secondTickTimer&&(this.config.clock.clearTimeout(this.secondTickTimer),this.secondTickTimer=null);this._timekeeping||this._checkingSkew||this._secondTicking;)await (0,ix.W)(10)}scheduleSecondTick(){if(this.stopped||this.secondTickTimer)return;let a=1e3-(this.config.clock.now()-this.secondTickOrigin)%1e3;this.secondTickTimer=this.config.clock.setTimeout(async()=>{this.secondTickTimer=null;try{await this.onSecond()}finally{this.config.clock.now()<this.leaseUntil&&this.secondCronCache.length>0&&this.scheduleSecondTick()}},a)}async onSecond(){if(!this.stopped&&!this._secondTicking){this._secondTicking=!0;try{if(this.config.clock.now()>=this.leaseUntil||0===this.secondCronCache.length)return;let a=this.databaseTime,b=[];for(let c of this.secondCronCache){let d;try{d=this.secondSend(c,a,null)}catch{continue}null!==d&&b.push(d)}b.length>0&&!this.stopped&&await this.sendCursors(b)}catch(a){this.emit(this.events.error,a)}finally{this._secondTicking=!1}}}scheduleSkewMonitor(){this.skewMonitorTimer=this.config.clock.setTimeout(async()=>{try{await this.cacheClockSkew()}finally{this.stopped||this.scheduleSkewMonitor()}},1e3*this.config.clockMonitorIntervalSeconds)}async cacheClockSkew(){if(this._checkingSkew)return;let a=0;this._checkingSkew=!0;try{if(this.config.__test__force_clock_monitoring_error)throw Error(this.config.__test__force_clock_monitoring_error);this.config.__test__delay_clock_skew_ms&&await (0,ix.W)(this.config.__test__delay_clock_skew_ms);let{rows:b}=await this.db.executeSql(i.H3(this.config.schema)),c=this.config.clock.now();a=parseFloat(b[0].time)-c;let d=Math.abs(a)/1e3;(d>=60||this.config.__test__force_clock_skew_warning)&&await (0,iy.I)(this.warningContext,"clock_skew",iB,{seconds:d,direction:a>0?"slower":"faster"}),this.clockSkew=a}catch(a){this.emit(this.events.error,a)}finally{this._checkingSkew=!1}}async onCron(){if(!this.stopped&&!this._timekeeping){this._timekeeping=!0;try{if(this.config.__test__force_cron_monitoring_error)throw Error(this.config.__test__force_cron_monitoring_error);this.config.__test__delay_cron_ms&&await (0,ix.W)(this.config.__test__delay_cron_ms);let a=i.LT(this.config.schema,this.config.cronMonitorIntervalSeconds);if(!this.stopped){let{rows:b}=await this.db.executeSql(a),c=iL(b[0]?.claimed);if(c?this.cronMonitorTimer?.anchor():this.cronMonitorTimer?.anchor(this.claimRetryDelay(b[0]?.elapsed)),!this.stopped&&c){let a=await this.getSchedules(),c=iM(b[0].claimedOn)??this.databaseTime;this.leaseUntil=c-this.clockSkew+1e3*this.config.cronMonitorIntervalSeconds;try{await this.cron(b[0].priorCronOn,a)}finally{this.secondCronCache.length>0&&this.scheduleSecondTick()}}}}catch(a){this.emit(this.events.error,a)}finally{this._timekeeping=!1}}}claimRetryDelay(a){let b=1e3*this.config.cronMonitorIntervalSeconds,c=Number(a);return(Number.isFinite(c)&&c>0?Math.max(0,b-1e3*c):b)+Math.min(1e3,b/4)}async cron(a=null,b){let c=b??await this.getSchedules(),d=new Set,e=[],f=this.databaseTime,g=f-6e4,h=iM(a),j=null!==h&&h<g?h:null,k=await this.cacheSchedules(c),l=[];for(let a of c){let b,{name:c,key:i,kind:m,cron:n,timezone:o}=a,p=JSON.stringify([c,i,n,o]),q=async a=>{d.add(p),this.warnedSchedules.has(p)||await (0,iy.I)(this.warningContext,iC,a,{queue:c,key:i,cron:n,timezone:o})},r=k.get(JSON.stringify([c,i]));if(void 0===r)continue;if(r.second){try{let a=this.secondSend(r,f,j);null!==a&&l.push(a)}catch(a){await q(`Warning: schedule for queue "${c}" (key "${i}") could not be evaluated and was skipped: ${a.message}`)}continue}try{b=this.dueOccurrences(n,m,o,f)}catch(a){await q(`Warning: schedule for queue "${c}" (key "${i}") could not be evaluated and was skipped: ${a.message}`);continue}let s=null;try{s=this.missedOccurrence(a,b.kind,h,g)}catch(a){await q(`Warning: schedule for queue "${c}" (key "${i}") could not be caught up on the gap since the last cron pass: ${a.message}`)}b.kind!==m&&e.push({name:c,key:i,kind:b.kind,cron:n});try{let a=this.minuteSend(r,b.kind,b.occurrences,s,j);null!==a&&l.push(a)}catch(a){await q(`Warning: schedule for queue "${c}" (key "${i}") could not be evaluated and was skipped: ${a.message}`)}}if(this.warnedSchedules=d,l.length>0&&!this.stopped&&await this.sendCursors(l),!this.stopped)try{await this.drainSendIt()}catch(a){this.reportSendItError(a)}e.length>0&&!this.stopped&&await this.db.executeSql(i.hk(this.config.schema),[JSON.stringify(e)])}async drainSendIt(){for(let a=0;a<20&&!this.stopped;a++){let a=await this.manager.fetch(iz.SEND_IT,{batchSize:50});if(0===a.length||(await this.onSendIt(a),await this.manager.complete(iz.SEND_IT,a),a.length<50))return}}async cacheSchedules(a,b=!0){let e=new Map;for(let b of a){let{name:a,key:f,data:g,options:h,kind:j,cron:k,timezone:l}=b,m=JSON.stringify([a,f]);try{let{db:f,missed:n,precision:o,...p}=h??{},q=j===i.uD.cron&&function(a,b){if(b?.precision!==i.nq.second)return!1;try{let b=c.CronExpressionParser.parse(a,{strict:!1}).fields.second.values;return 1!==b.length||0!==b[0]}catch{return!1}}(k,h),r=q?c.CronExpressionParser.parse(k,{tz:l||"UTC",strict:!1}):null,s=this.manager.scheduledJobFields(a,g,p),{notify:t,policy:u}=await this.manager.getQueueCache(a);(0,d.default)(u!==i.$O.key_strict_fifo||s.singletonKey,`${i.$O.key_strict_fifo} queues require a singletonKey`),e.set(m,{schedule:b,id:m,second:q,interval:r,job:s,notify:!!t&&!this.config.noListenNotify,nextSlot:!!p.singletonNextSlot})}catch(c){await this.warnSend(b,`Warning: schedule for queue "${a}" (key "${f}") could not be evaluated and was skipped: ${c.message}`)}}return b&&(this.secondCronCache=[...e.values()].filter(a=>a.second)),e}secondSend(a,b,c){let{schedule:d,interval:e}=a,f=d.timezone||"UTC",g=b-6e4;if(null!==c){if(iN(d.options)===i.OM.skip)return{entry:a,jobs:[],through:b};let e=Math.max(c,iM(d.createdOn)??c),g=this.latestOccurrenceBefore(d.cron,i.uD.cron,f,new Date(e),new Date(b));return null===g?null:{entry:a,jobs:[{occurrence:g,slot:null}],through:g.getTime()}}let h=function(a,b,c,d){let e=iH(b,c-108e5,d),f=[];for(let b=Math.floor(c/1e3)+1;1e3*b<=d;b++){let c=new Date(1e3*b);iI(a,c,e)&&f.push(c)}return f}(e,f,Math.max(this.cursorHint.get(a.id)??g,g),b);return 0===h.length?null:{entry:a,jobs:h.map(a=>({occurrence:a,slot:null})),through:h[h.length-1].getTime()}}minuteSend(a,b,c,d,e){let{schedule:f}=a,g=f.timezone||"UTC",h=null!==d?[d,...c]:[...c];h.sort((a,b)=>a.getTime()-b.getTime());let j=null!==e&&iN(f.options)===i.OM.once?h.slice(-1):h;if(0===j.length)return null;let k=j[j.length-1].getTime();if(k<=(this.cursorHint.get(a.id)??-1/0))return null;let l=new Map;for(let a of j){let c=6e4*Math.floor(a.getTime()/6e4);l.has(c)||l.set(c,this.firstOccurrenceOfMinute(f.cron,b,g,c)??a)}return{entry:a,jobs:[...l.entries()].map(([a,b])=>({occurrence:b,slot:iF(new Date(a))})),through:k}}firstOccurrenceOfMinute(a,b,d,e){if(b===i.uD.rrule)return iu(a,new Date(e-1),new Date(e+6e4-1),d)[0]??null;let f=c.CronExpressionParser.parse(a,{tz:d,strict:!1,currentDate:new Date(e-1)}).next().toDate();return f.getTime()<e+6e4?f:null}async sendCursors(a){for(let b=0;b<a.length;b+=500){let c=a.slice(b,b+500);try{await this.sendCursorChunk(c)}catch{for(let a of c)try{await this.sendCursorChunk([a])}catch(d){if(d?.code==="40001")continue;let{name:b,key:c}=a.entry.schedule;await this.warnSend(a.entry.schedule,`Warning: schedule for queue "${b}" (key "${c}") could not be sent: ${d.message}`)}}}}async sendCursorChunk(a){let b=[...a].sort((a,b)=>a.entry.id<b.entry.id?-1:+(a.entry.id>b.entry.id)),c=new Map,d=new Map,f=new Set,g=b.reduce((a,b)=>a+b.jobs.length,0),h=b.some(({entry:a,jobs:b})=>a.nextSlot&&b.length>0);for(let{entry:a}of b)a.notify&&f.add(a.schedule.name);let j=await this.manager.sendScheduled(g,a=>{let g=[],j=b.map(({entry:b,jobs:f,through:h})=>{let{name:j,key:k,cron:l,timezone:m,data:n,options:o}=b.schedule;for(let{occurrence:h,slot:l}of f){let f=(0,e.randomUUID)(),m=h.toISOString();if(c.set(f,{entry:b,occurrence:h.getTime()}),d.set(f,b.job.data??{}),null===l){g.push({...b.job,id:f,name:j,scheduleKey:k,occurrence:m,nextSlot:b.nextSlot,__traceContext:a});continue}let n=`${j.replaceAll("_","\\_")}__${k}`;g.push({...b.job,id:f,name:j,scheduleKey:k,occurrence:m,slot:l,bridgeKey:n,nextSlot:b.nextSlot,__traceContext:a}),g.push({name:iz.SEND_IT,scheduleName:j,scheduleKey:k,occurrence:m,singletonKey:n,bridgeSlot:l,state:i.yz.completed,data:{name:j,key:k,slot:l}})}return{name:j,key:k,cron:l,timezone:m||"UTC",data:n??null,options:o??null,through:new Date(h).toISOString()}});return{text:i.DQ(this.config.schema,[...f],{nextSlot:h}),values:[JSON.stringify(j),JSON.stringify(g)],data:d}}),k=new Map(b.map(a=>[a.entry.id,a])),l=new Set,m=new Map,n=new Set,o=[];for(let a of j){if(a.id){if(!1===a.inserted){o.push(a.id);continue}n.add(a.id);let b=c.get(a.id);if(void 0!==b){let{name:c,key:d}=b.entry.schedule,e=m.get(b.entry.id);(void 0===e||e.occurrence<b.occurrence)&&m.set(b.entry.id,{name:c,key:d,jobId:a.id,occurrence:b.occurrence})}continue}let b=JSON.stringify([a.name,a.key]),d=k.get(b);if(void 0===d)continue;l.add(b),this.sendWarned.delete(b);let e=iM(a.prev);(iL(a.claimed)||null!==e&&e>=d.through)&&this.cursorHint.set(b,Math.max(this.cursorHint.get(b)??d.through,d.through))}for(let a of o){if(n.has(a)||this.stopped)continue;let b=c.get(a);if(void 0===b)continue;let{name:d,key:e,data:f,options:g}=b.entry.schedule,{db:h,missed:i,precision:j,...k}=g??{};try{let a=await this.manager.send(d,f??null,k);if(null!==a){let c=m.get(b.entry.id);(void 0===c||c.occurrence<=b.occurrence)&&m.set(b.entry.id,{name:d,key:e,jobId:a,occurrence:b.occurrence})}}catch(a){this.emit(this.events.error,a)}}let p=b.filter(({entry:a})=>!l.has(a.id)).map(({entry:a})=>a);if(p.length>0&&!this.stopped){let a=[];for(let{schedule:b}of p)a.push(...await this.getSchedules(b.name,b.key));let b=await this.cacheSchedules(a,!1),c=new Set(p.map(a=>a.id));this.secondCronCache=[...this.secondCronCache.filter(a=>!c.has(a.id)),...[...b.values()].filter(a=>a.second)]}if(m.size>0&&!this.stopped){let a=[...m.values()].map(({name:a,key:b,jobId:c})=>({name:a,key:b,jobId:c}));try{await this.db.executeSql(i.xi(this.config.schema),[JSON.stringify(a)])}catch(c){let b=a.map(({name:a,key:b})=>`"${a}" (key "${b}")`).join(", ");this.emit(this.events.error,Error(`Warning: schedules fired but their last job id could not be recorded for ${b}: ${c.message}`,{cause:c}))}}}async warnSend(a,b){let{name:c,key:d,cron:e,timezone:f}=a,g=JSON.stringify([c,d]);this.sendWarned.has(g)||(this.sendWarned.add(g),await (0,iy.I)(this.warningContext,iC,b,{queue:c,key:d,cron:e,timezone:f}))}shouldSendIt(a,b,c=i.uD.cron){return this.dueOccurrences(a,c,b).occurrences.length>0}dueOccurrences(a,b,c,d=this.databaseTime){iP(a);try{return{kind:b,occurrences:this.readOccurrences(a,b,c,d)}}catch(f){let e=iq(a)?i.uD.rrule:i.uD.cron;if(e===b)throw f;return{kind:e,occurrences:this.readOccurrences(a,e,c,d)}}}missedOccurrence(a,b,c,d){let{cron:e,timezone:f,options:g,createdOn:h}=a;if(iN(g)===i.OM.skip||null===c)return null;let j=Math.max(c,iM(h)??c);return j>=d?null:this.latestOccurrenceBefore(e,b,f,new Date(j),new Date(d))}latestOccurrenceBefore(a,b,d,e,f){if(b===i.uD.rrule)return function(a,b,c,d){let e=it(a,d),f=b.getTime(),g=c.getTime(),h=36e5,i=1/0;for(;g>f;){let a,b=Math.max(f,g-h);try{a=e.between(new Date(b),new Date(g+1))}catch(a){if(g-b<=36e5)throw a;h=i=Math.max(36e5,Math.floor((g-b)/2));continue}if(a.length>0)return iv(a[a.length-1]);g=b,h=Math.min(4*h,i)}return null}(a,e,f,d);for(let b=f.getTime();b>e.getTime();b-=864e5){let f=c.CronExpressionParser.parse(a,{tz:d,strict:!1,currentDate:new Date(b+1)});try{let a=iG(f,d,b+1);return a.getTime()>e.getTime()?a:null}catch{let f=function(a,b,d,e){let f=c.CronExpressionParser.parse(a,{tz:b,strict:!1,currentDate:new Date(d)}),g=iH(b,d-108e5,e),h=null;for(;;){let a=f.next().toDate();if(a.getTime()>e)break;iI(f,a,g)&&(h=a)}if(null!==g&&iK(f)){let a=Math.max(g.start,(h?.getTime()??d)+1);return iJ(f,g,a,Math.min(g.end,e+1))??h}return h}(a,d,Math.max(e.getTime(),b-864e5),b);if(null!==f)return f}}return null}readOccurrences(a,b,d,e){let f=new Date(e-6e4);if(b===i.uD.rrule)return iu(a,f,new Date(e),d);let g=iG(c.CronExpressionParser.parse(a,{tz:d,strict:!1,currentDate:new Date(e+1)}),d,e+1);return g.getTime()>f.getTime()?[g]:[]}reportSendItError(a){try{this.emit(this.events.error,a)}catch{}}async onSendIt(a){let b=await Promise.allSettled(a.map(async({data:a})=>{let{key:b,slot:c,...d}=a,{db:e,missed:f,precision:g,...h}=d.options??{};return await this.manager.send({...d,options:h})})),c=new Map;for(let[d,e]of b.entries()){if("rejected"===e.status){this.reportSendItError(e.reason);continue}let{name:b,key:f,slot:g}=a[d].data;if(null===e.value||void 0===f)continue;let h=JSON.stringify([b,f]),i=g??iF(new Date(this.databaseTime)),j=c.get(h);(void 0===j||j.slot<=i)&&c.set(h,{record:{name:b,key:f,jobId:e.value},slot:i})}c.size>0&&await this.setLastJobIds([...c.values()].map(({record:a})=>a))}async setLastJobIds(a){try{let b=i.xi(this.config.schema);await this.db.executeSql(b,[JSON.stringify(a)])}catch(d){let b=a.map(({name:a,key:b})=>`"${a}" (key "${b}")`).join(", "),c=`Warning: schedules fired but their last job id could not be recorded for ${b}: ${d.message}`;this.reportSendItError(Error(c,{cause:d}))}}async getSchedules(a,b,c,d){let e=void 0!==c,f=[...d?[d.name,d.key]:[],...e?[c]:[]],g=i.WI(this.config.schema,e,!!d),h=f;a&&void 0!==b?(g=i.Ur(this.config.schema),h=[a,b]):a&&(g=i.Ly(this.config.schema,e,!!d),h=[a,...f]);let{rows:j}=await this.db.executeSql(g,h);return j}async getSchedule(a,b=""){(0,d.default)(a,"Name is required"),(0,d.default)("string"==typeof a,"Name must be a string");let[c]=await this.getSchedules(a,b);return c??null}occurrenceWalker(a,b,c){if(iP(a),iq(a)){let d,e;return iw(a,b),d=it(a,b),e=c,()=>{let a=d.next(e);return null===a?null:e=iv(a)}}let d=iO(a,b,c);return()=>d.next().toDate()}previewSchedule(a,b={}){let{count:c=5}=b,e=b.tz||"UTC",f=b.from??new Date(this.databaseTime);(0,d.default)(f instanceof Date&&!Number.isNaN(f.getTime()),"from must be a valid Date");let g=this.occurrenceWalker(a,e,f);(0,d.default)(Number.isInteger(c)&&c>=1&&c<=1e3,"count must be an integer between 1 and 1000");let h=Date.now()+1e3,i=[];for(;i.length<c;){let b=g();if(null===b)break;if(i.push(b),i.length<c&&Date.now()>h)throw Error(`Gave up after 1000ms with ${i.length} of ${c} occurrences of "${a}". Ask for fewer and page with \`from\`.`)}return i}async schedule(a,b,c,e={}){var f,h;let j,{db:k,...l}=e,{tz:m,key:n="",missed:o,precision:p,...q}=l,r=m||"UTC",s=iq(b)?i.uD.rrule:i.uD.cron;f=new Date(this.config.clock.now()),iP(b),iq(b)?iw(b,r):iO(b,r,f),s===i.uD.rrule&&(h=new Date(this.databaseTime),(0,d.default)(null!==(null===(j=it(b,r).next(h))?null:iv(j)),"rrule expression has no occurrence left, so the schedule would never send a job")),g.o([a,c,{...q}]),g.i(n),(0,d.default)(null==o||iD.includes(o),`missed must be one of: ${iD.join(", ")}`),(0,d.default)(null==p||iE.includes(p),`precision must be one of: ${iE.join(", ")}`),(0,d.default)(!(p===i.nq.second&&q.singletonNextSlot),"singletonNextSlot is not supported with precision: 'second'");try{let d=i.Vz(this.config.schema);await (k||this.db).executeSql(d,[a,n,s,b,r,c,l])}catch(b){throw b.message.includes("foreign key")&&(b.message=`Queue ${a} not found`),b}}async unschedule(a,b="",c={}){let d=i.M(this.config.schema);await (c.db||this.db).executeSql(d,[a,b])}}a.s(["R",0,iz,"U",0,iQ],35434)},72940,a=>{var b=a.i(36340);function c(a,b,c,d){let e=d||new AbortController,f=new Promise((d,f)=>{let g=a.setTimeout(()=>{e.signal.removeEventListener("abort",h),c?f(Error(c)):d()},b),h=()=>{a.clearTimeout(g),d()};e.signal.aborted?h():e.signal.addEventListener("abort",h,{once:!0})});return f.abort=()=>{e.signal.aborted||e.abort()},f}let d=/^"[a-z_][a-z0-9_]*"$/,e=new Set(["57P01","57P02","57P03"]),f=new Set(["ECONNRESET","ECONNREFUSED","EPIPE","ETIMEDOUT","ENOTCONN","CONNECTION_CLOSED","CONNECTION_ENDED","CONNECTION_DESTROYED","ERR_POSTGRES_CONNECTION_CLOSED"]),g=/Connection terminated|not queryable/;a.s(["A",0,function(a){return d.test(a)?a.slice(1,-1):a},"G",0,function(a){return Math.min(3e4,1e3*2**Math.min(a,5))},"H",0,function(a){return Array.isArray(a)?a.every(a=>Array.isArray(a?.rows))?{rows:a.flatMap(a=>a.rows)}:a.every(a=>Array.isArray(a))?{rows:a.flat()}:{rows:a}:a},"J",0,function(a){return`E'${a.replaceAll("\\","\\\\").replaceAll("'","''")}'`},"W",0,function(a,c){let d=new AbortController,e=new Promise((e,f)=>{(0,b.setTimeout)(a,null,{signal:d.signal}).then(()=>c?f(Error(c)):e()).catch(()=>e())});return e.abort=()=>{d.signal.aborted||d.abort()},e},"t",0,c,"u",0,function(a){if(!a||"object"!=typeof a)return!1;let{code:b,errno:c,message:d}=a;for(let a of[b,c])if("string"==typeof a&&(e.has(a)||f.has(a)||/^08[0-9A-Z]{3}$/.test(a)))return!0;return"string"==typeof d&&g.test(d)},"w",0,function(a){return a.startsWith('"')&&a.endsWith('"')&&a.length>1?a.slice(1,-1):a.toLowerCase()},"z",0,async function(a,b,d,e,f){let g,h=c(a,1e3*Math.max(1,d),e,f);try{g=await Promise.race([b,h])}finally{h.abort()}return g}])},2350,a=>{var b=a.i(73123);async function c(a,c,d,e){try{let f=b.Um(a.schema);await a.db.executeSql(f,[c,d,JSON.stringify(e)])}catch(b){try{a.emitter.emit(a.errorEvent,b)}catch{}}}a.s(["I",0,async function(a,b,d,e){a.emitter.emit(a.warningEvent,{message:d,data:e}),a.persistWarnings&&await c(a,b,d,e)},"R",0,c])},91615,a=>{var b=a.i(72940);let c=class{id;workId;name;options;fetch;onFetch;onError;resolveInterval;getNextDeferredDelay;clock;jobs=[];createdOn;state="created";lastFetchedOn=null;lastJobStartedOn=null;lastJobEndedOn=null;lastJobDuration=null;lastError=null;lastErrorOn=null;stopping=!1;stopped=!1;abortController=null;aborted=!1;abandonedHandler=null;graceExpired=!1;stopController=new AbortController;loopDelayPromise=null;deferredTimer=null;deferredDueAt=null;beenNotified=!1;runPromise=null;constructor({id:a,workId:b,name:c,options:d,resolveInterval:e,getNextDeferredDelay:f,fetch:g,onFetch:h,onError:i,clock:j}){this.clock=j,this.createdOn=j.now(),this.id=a,this.workId=b,this.name=c,this.options=d,this.fetch=g,this.onFetch=h,this.onError=i,this.resolveInterval=e,this.getNextDeferredDelay=f}start(){this.runPromise=this.run()}async run(){for(this.state="active";!this.stopping;){let a=Date.now(),c=0,d=null,e=!1;try{this.beenNotified=!1,this.clearDeferredTimer();let a=await this.fetch();this.lastFetchedOn=this.clock.now(),a&&(c=a.length,this.jobs=a,this.lastJobStartedOn=this.lastFetchedOn,await this.onFetch(a),this.lastJobEndedOn=this.clock.now(),this.jobs=[]),e=!0}catch(a){this.reportError(a,`Queue: ${this.name}, Worker: ${this.id}`)}if(e&&!this.stopping&&!this.beenNotified&&this.getNextDeferredDelay&&this.resolveInterval(c)-(Date.now()-a)>100)try{d=await this.getNextDeferredDelay()}catch(a){this.reportError(a,`Queue: ${this.name}, Worker: ${this.id}, next deferred job lookup`)}let f=Date.now()-a;this.lastJobDuration=f;let g=this.resolveInterval(c)-f;this.stopping||this.beenNotified||!(g>100)||(null!==d&&d<g&&this.scheduleDeferredWakeup(d),this.loopDelayPromise=(0,b.t)(this.clock,g),await this.loopDelayPromise,this.loopDelayPromise=null)}this.stopping=!1,this.stopped=!0,this.state="stopped"}reportError(a,b){this.lastErrorOn=this.clock.now(),this.lastError=a,a.message=`${a.message} (${b})`,this.onError(a)}clearDeferredTimer(){this.deferredTimer&&(this.clock.clearTimeout(this.deferredTimer),this.deferredTimer=null),this.deferredDueAt=null}scheduleDeferredWakeup(a){let b=Math.max(0,a),c=this.clock.now()+b;null!==this.deferredDueAt&&c>=this.deferredDueAt||(this.clearDeferredTimer(),this.deferredDueAt=c,this.deferredTimer=this.clock.setTimeout(()=>{this.deferredTimer=null,this.deferredDueAt=null,this.notify()},b))}notifyDeferred(a){this.stopping||this.stopped||a>=this.resolveInterval(0)||this.scheduleDeferredWakeup(a)}notify(){this.beenNotified=!0,this.loopDelayPromise&&this.loopDelayPromise.abort()}async stop(){this.stopped||(this.stopping=!0,this.state="stopping",this.stopController.abort(),this.clearDeferredTimer(),this.loopDelayPromise&&this.loopDelayPromise.abort(),await this.runPromise)}get stopSignal(){return this.stopController.signal}abort(){this.abortController&&(this.aborted=!0,this.abortController.signal.aborted||this.abortController.abort())}toWipData(){return{id:this.id,workId:this.workId,name:this.name,options:this.options,state:this.state,count:this.jobs.length,createdOn:this.createdOn,lastFetchedOn:this.lastFetchedOn,lastJobStartedOn:this.lastJobStartedOn,lastJobEndedOn:this.lastJobEndedOn,lastError:this.lastError,lastErrorOn:this.lastErrorOn,lastJobDuration:this.lastJobDuration}}};a.s(["f",0,c])},44781,a=>{a.s(["f",0,{name:"pg-boss",version:"12.42.0",description:"Queueing jobs in Postgres from Node.js like a boss",type:"module",main:"./dist/index.js",types:"./dist/index.d.ts",bin:{"pg-boss":"./dist/cli.js"},engines:{node:">=22.12.0"},dependencies:{"cron-parser":"^5.10.7",pg:"^8.23.1","rrule-temporal":"^2.3.1","serialize-error":"^13.1.0"},peerDependencies:{"@opentelemetry/api":"^1.9.0"},devDependencies:{"@electric-sql/pglite":"^0.6.3","@opentelemetry/api":"^1.10.0","@opentelemetry/core":"^3.1.2","@opentelemetry/sdk-metrics":"^3.1.2","@opentelemetry/sdk-node":"^0.302.0","@opentelemetry/sdk-trace":"^3.1.2","@prisma/adapter-pg":"^7.10.1","@prisma/client":"^7.10.1","@tsconfig/node-ts":"^23.6.5","@tsconfig/node22":"^22.0.8","@types/bun":"^1.4.5","@types/luxon":"^3.7.6","@types/node":"^22.20.8","@types/pg":"^8.23.1","@vitest/coverage-v8":"^5.1.2","cross-env":"^10.1.0","drizzle-orm":"^1.0.0-rc.5-ab785fc",eslint:"^10.17.0",knex:"^3.3.0",kysely:"^0.29.9",luxon:"^3.7.2",neostandard:"^0.14.2",postgres:"^4.3.0",prisma:"^7.10.1",tsx:"^4.23.16",typescript:"^6.0.3",vite:"^8.4.2",vitest:"^5.1.2"},scripts:{build:"npm run clean && tsc --project tsconfig.build.json",clean:"node -e \"fs.rmSync('dist',{recursive:true,force:true})\"",prepublishOnly:"npm install && npm test && npm run build",pretest:"prisma generate --schema=test/prisma/schema.prisma && npm run tsc && npm run gen:manifest:check",test:"eslint . && vitest run","test:distributed":"cross-env DISTRIBUTED=true npm test","test:ci":"npm run cover && cross-env DISTRIBUTED=true npm run cover && npm run test:pglite","test:cockroachdb":"cross-env DB_TYPE=cockroachdb COCKROACH_HOST=localhost npm test -- test/distributedDatabaseTest.ts","test:cockroachdb:migrations":"cross-env DB_TYPE=cockroachdb COCKROACH_HOST=localhost npm test -- test/migrationTest.ts","test:cockroachdb:full":"cross-env DB_TYPE=cockroachdb COCKROACH_HOST=localhost npm test -- --no-file-parallelism","test:cockroachdb:single":"docker compose -f docker-compose.cockroach-single.yaml up -d --wait && cross-env DB_TYPE=cockroachdb COCKROACH_HOST=localhost npm test -- --no-file-parallelism","test:yugabytedb:full":"cross-env DB_TYPE=yugabytedb YUGABYTE_HOST=localhost npm test -- --no-file-parallelism","test:citus:full":"cross-env DB_TYPE=citus CITUS_HOST=localhost CITUS_PORT=5434 npm test","test:pglite":"cross-env DB_TYPE=pglite npm test","test:bun":"tsc --noEmit -p tsconfig.bun.json && bun test test/bun","test:types-dist":"npm run build && tsc -p test/types-dist/tsconfig.json",lint:"eslint .","lint:fix":"eslint . --fix",cover:"npm test -- --coverage",tsc:"tsc --noEmit",cli:"node ./dist/cli.js","gen:manifest":"tsx scripts/gen-manifest.ts","gen:manifest:check":"tsx scripts/gen-manifest.ts --check",console:"tsx scripts/console.js",seed:"tsx scripts/seed-queue-stats.js",readme:"node ./examples/readme.js",docs:"npm run docs:dev --prefix docs","docs:readme":"node ./scripts/sync-readme.js","docs:anchors":"node ./scripts/check-doc-anchors.mjs","docs:sponsors":"node --env-file-if-exists=.env ./scripts/sync-sponsors.js","sponsors:label":"node --env-file-if-exists=.env ./scripts/sponsor-label.js","test:browser":"vite --config test/browser/vite.config.mjs"},pgboss:{schema:49},repository:{type:"git",url:"git+https://github.com/timgit/pg-boss.git"},author:"timgit",license:"MIT",bugs:{url:"https://github.com/timgit/pg-boss/issues"},homepage:"https://pgboss.io",keywords:["postgresql","postgres","queue","job"],files:["dist","README.md","LICENSE","package.json"]}])},26691,a=>{let b=Symbol("isNonError");function c(a,b,c){Object.defineProperty(a,b,{value:c,writable:!1,enumerable:!1,configurable:!1})}class d extends Error{constructor(a,{superclass:e=Error}={}){if(d.isNonError(a))return a;if(a instanceof Error)throw TypeError("Do not pass Error instances to NonError. Throw the error directly instead.");super(`Non-error value: ${function(a){if(void 0===a)return"undefined";if(null===a)return"null";if("string"==typeof a)return a;if("number"==typeof a||"boolean"==typeof a)return String(a);if("bigint"==typeof a)return`${a}n`;if("symbol"==typeof a)return a.toString();if("function"==typeof a)return`[Function${a.name?` ${a.name}`:" (anonymous)"}]`;if(a instanceof Error)try{return String(a)}catch{return"<Unserializable error>"}try{return JSON.stringify(a)}catch{try{return String(a)}catch{return"<Unserializable value>"}}}(a)}`),e!==Error&&Object.setPrototypeOf(this,e.prototype),c(this,"name","NonError"),c(this,b,!0),c(this,"isNonError",!0),c(this,"value",a)}static isNonError(a){return a?.[b]===!0}static #a(a,b){try{let c=a(...b);if(c&&"function"==typeof c.then)return(async()=>{try{return await c}catch(a){if(a instanceof Error)throw a;throw new d(a)}})();return c}catch(a){if(a instanceof Error)throw a;throw new d(a)}}static try(a){return d.#a(a,[])}static wrap(a){return(...b)=>d.#a(a,b)}static[Symbol.hasInstance](a){return d.isNonError(a)}}let e=new Map([Error,EvalError,RangeError,ReferenceError,SyntaxError,TypeError,URIError,AggregateError,globalThis.DOMException,globalThis.AssertionError,globalThis.SystemError].filter(Boolean).map(a=>[a.name,a])),f=new Map,g=[{property:"name",enumerable:!1},{property:"message",enumerable:!1},{property:"stack",enumerable:!1},{property:"code",enumerable:!0},{property:"cause",enumerable:!1},{property:"errors",enumerable:!1}],h=new WeakSet,i=(a,b,c)=>{try{a[b]=c}catch{}},j=new Set(g.map(({property:a})=>a)),k=Symbol("skip"),l=(a,b,c)=>a&&a instanceof Uint8Array&&a.constructor?.name==="Buffer"?b.serialize?"[object Buffer]":a:null!==a&&"object"==typeof a&&"function"==typeof a.pipe&&"function"==typeof a.on?b.serialize?"[object Stream]":a:"function"==typeof a?b.serialize?k:a:b.serialize&&"bigint"==typeof a?`${a}n`:a&&"object"==typeof a?b.seen.has(a)?"[Circular]":q({...b,from:a,to:void 0,depth:c}):a,m=(a,b)=>Object.getOwnPropertyDescriptor(a,b)?.configurable!==!1,n=Symbol("unreadable"),o=(a,b)=>{try{return a[b]}catch{return n}},p=(a,b,c)=>null==c&&!Object.hasOwn(a,b),q=a=>{let{from:b,seen:c,forceEnumerable:q,maxDepth:r,depth:s,useToJSON:t,serialize:u}=a,v=a.to??((a,b)=>{if(Array.isArray(a))return[];if(!b&&(c=a)&&"object"==typeof c&&"string"==typeof o(c,"name")&&"string"==typeof o(c,"message")&&"string"==typeof o(c,"stack")){var c,g=a.name;if("NonError"===g)return new d;let b=f.get(g);if(b)return b();let h=e.get(g)??Error;return h===AggregateError?new h([]):new h}return{}})(b,u);if(c.add(b),s>=r)return c.delete(b),v;if(t&&"function"==typeof b.toJSON&&!h.has(b)){let a=(a=>{h.add(a);try{return a.toJSON()}finally{h.delete(a)}})(b);if(a!==b)return c.delete(b),a}let w=u||v instanceof Error||(Error.isError?.(v)??"[object Error]"===Object.prototype.toString.call(v));if(w)for(let{property:c,enumerable:d}of g){let e=o(b,c);if(e===n||p(b,c,e))continue;let f=l(e,a,s+1);if(f!==k){if(!m(v,c)){i(v,c,f);continue}Object.defineProperty(v,c,{value:f,enumerable:q||d,configurable:!0,writable:!0})}}for(let c of Object.keys(b)){if("__proto__"===c||w&&j.has(c))continue;let d=l(b[c],a,s+1);d!==k&&i(v,c,d)}return c.delete(b),v};a.s(["f",0,function(a,b={}){let{maxDepth:c=1/0,useToJSON:e=!0}=b;return("object"!=typeof a||null===a)&&(a=new d("function"==typeof a?"<Function>":a)),q({from:a,seen:new Set,forceEnumerable:!0,maxDepth:c,depth:0,useToJSON:e,serialize:!0})}],26691)},41635,a=>{let b;var c=a.i(87769),d=a.i(61095),e=a.i(57764);let f=/^xn--/,g=/[^\0-\x7F]/,h=/[\x2E\u3002\uFF0E\uFF61]/g,i={overflow:"Overflow: input needs wider integers to process","not-basic":"Illegal input >= 0x80 (not a basic code point)","invalid-input":"Invalid input"},j=Math.floor,k=String.fromCharCode;function l(a){throw RangeError(i[a])}function m(a,b){let c=a.split("@"),d="";return c.length>1&&(d=c[0]+"@",a=c[1]),d+(function(a,b){let c=[],d=a.length;for(;d--;)c[d]=b(a[d]);return c})((a=a.replace(h,".")).split("."),b).join(".")}let n=function(a,b){return a+22+75*Number(a<26)-(Number(0!=b)<<5)},o=function(a,b,c){let d=0;for(a=c?j(a/700):a>>1,a+=j(a/b);a>455;d+=36)a=j(a/35);return j(d+36*a/(a+38))},p=function(a){let b=[],c=a.length,d=0,e=128,f=72,g=a.lastIndexOf("-");g<0&&(g=0);for(let c=0;c<g;++c)a.charCodeAt(c)>=128&&l("not-basic"),b.push(a.charCodeAt(c));for(let i=g>0?g+1:0;i<c;){let g=d;for(let b=1,e=36;;e+=36){var h;i>=c&&l("invalid-input");let g=(h=a.charCodeAt(i++))>=48&&h<58?26+(h-48):h>=65&&h<91?h-65:h>=97&&h<123?h-97:36;g>=36&&l("invalid-input"),g>j((0x7fffffff-d)/b)&&l("overflow"),d+=g*b;let k=e<=f?1:e>=f+26?26:e-f;if(g<k)break;let m=36-k;b>j(0x7fffffff/m)&&l("overflow"),b*=m}let k=b.length+1;f=o(d-g,k,0==g),j(d/k)>0x7fffffff-e&&l("overflow"),e+=j(d/k),d%=k,b.splice(d++,0,e)}return String.fromCodePoint(...b)},q=function(a){let b=[],c=function(a){let b=[],c=0,d=a.length;for(;c<d;){let e=a.charCodeAt(c++);if(e>=55296&&e<=56319&&c<d){let d=a.charCodeAt(c++);(64512&d)==56320?b.push(((1023&e)<<10)+(1023&d)+65536):(b.push(e),c--)}else b.push(e)}return b}(a),d=c.length,e=128,f=0,g=72;for(let a of c)a<128&&b.push(k(a));let h=b.length,i=h;for(h&&b.push("-");i<d;){let a=0x7fffffff;for(let b of c)b>=e&&b<a&&(a=b);let d=i+1;for(let m of(a-e>j((0x7fffffff-f)/d)&&l("overflow"),f+=(a-e)*d,e=a,c))if(m<e&&++f>0x7fffffff&&l("overflow"),m===e){let a=f;for(let c=36;;c+=36){let d=c<=g?1:c>=g+26?26:c-g;if(a<d)break;let e=a-d,f=36-d;b.push(k(n(d+e%f,0))),a=j(e/f)}b.push(k(n(a,0))),g=o(f,d,i===h),f=0,++i}++f,++e}return b.join("")},r=function(a){return m(a,function(a){return g.test(a)?"xn--"+q(a):a})},s=/^([a-zA-Z][a-zA-Z0-9+.-]*:)(?!\/\/)([\s\S]+)$/,t=/^[\x00-\x20\u00a0\ufeff]+/,u=/^([a-zA-Z0-9+.-]+:)?[\\/]{2}([^\\/?#]*)/,v=/[\x00-\x20#/:<>?@[\\\]^|\x7f]/,w=/[\x00-\x1f\x7f]/;function x(a,b,c,f){let g=e.default.parse(a,b,f),h=u.exec(a.replace(t,""));if(h&&(h[1]||null!==g.hostname)){let a=h[2].slice(h[2].lastIndexOf("@")+1);if(!a||w.test(a)||(g.host||"").toLowerCase()!==r(a.toLowerCase())||"["===a.charAt(0)&&!d.default.isIPv6(a.slice(1,a.indexOf("]"))))throw c}else if(null!==g.hostname)throw c;let i=null===g.auth||void 0===g.auth?null:g.auth.split(":");return g.username=i?i.shift():null,g.password=i&&i.length?i.join(":"):null,g}function y(a){try{return decodeURIComponent(a)}catch(b){return a}}let z=(a,b)=>{let c,d;a=function(a){let b=0,c=a.length;for(;b<c&&32>=a.charCodeAt(b);)b++;for(;c>b&&32>=a.charCodeAt(c-1);)c--;return a.slice(b,c)}(a||"");let f=s.exec(a),g=f?f[1]+"//"+f[2]:a;try{c=new URL(g)}catch(a){return x(g,b,a)}let h=function(a,b){let c=a||"";if(!c)return"";if("["===c.charAt(0)&&"]"===c.charAt(c.length-1))return c.slice(1,-1);let d=y(c),f=v.test(d)?"":e.default.domainToASCII(d);if(!f){let a;throw(a=TypeError("Invalid URL")).code="ERR_INVALID_URL",a.input=b,a}return f}(c.hostname,c.href),i=c.port||null,j=c.pathname||null,k=c.search||null,l=null,m=null,n=null;if((c.username||c.password)&&(l=(m=y(c.username))+(null!==(n=c.password?y(c.password):null)?":"+n:"")),b){let a=Object.create(null);c.searchParams.forEach((b,c)=>{if(Object.prototype.hasOwnProperty.call(a,c)){let d=a[c];Array.isArray(d)?d.push(b):a[c]=[d,b]}else a[c]=b}),d=a}else d=k?k.slice(1):null;return{protocol:c.protocol||null,host:c.host||null,hostname:h,port:i,pathname:j,search:k,path:(j||"")+(k||"")||null,href:c.href,auth:l,username:m,password:n,query:d}};var A=a.i(12057),B=a.i(2157),C=a.i(47299),D=a.i(43698),E=a.i(27028),F=a.i(81111);let G=/[\x09\x20-\x2F\x3B-\x40\x5B-\x60\x7B-\x7E]+/,H=/^(\d{1,2}):(\d{1,2}):(\d{1,2})(?:\D|$)/,I=/^(\d{1,2})(?:\D|$)/,J=/^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,K=/^(\d{2,4})(?:\D|$)/,L=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],M=class{constructor(a){this.options=a||{},this.cookies=[]}set(a,b){let c,e=z(b||""),f=this.parse(a);return f.domain?(c=f.domain.replace(/^\./,""),(e.hostname.length<c.length||0>c.indexOf(".")||c.endsWith(".")||d.default.isIP(e.hostname)||!("."+e.hostname).endsWith("."+c))&&(f.domain=e.hostname)):f.domain=e.hostname,f.path||(f.path=this.getPath(e.pathname)),f.expires||(f.expires=new Date(Date.now()+1e3*(Number(this.options.sessionTimeout||1800)||1800))),!("https:"!==e.protocol&&(f.secure||this.cookies.some(a=>a.secure&&this.compare(a,f))))&&this.add(f)}get(a){return this.list(a).map(a=>a.name+"="+a.value).join("; ")}list(a){let b=[];for(let c=this.cookies.length-1;c>=0;c--){let d=this.cookies[c];if(this.isExpired(d)){this.cookies.splice(c,1);continue}this.match(d,a)&&b.unshift(d)}return b}parse(a){let b={},c=!1,d=!1;return(a||"").toString().split(";").forEach(a=>{let e;if(!a.trim())return;let f=a.split("="),g=f.shift().trim(),h=f.join("=").trim();if(!c){c=!0,g&&(b.name=g,b.value=h);return}switch(g.toLowerCase()){case"expires":{let a=function(a){let b=null,c=null,d=null,e=null;for(let f of a.split(G)){let a;f&&(!b&&(a=H.exec(f))?b=[Number(a[1]),Number(a[2]),Number(a[3])]:null===c&&(a=I.exec(f))?c=Number(a[1]):null===d&&(a=J.exec(f))?d=L.indexOf(a[1].toLowerCase()):null===e&&(a=K.exec(f))&&(e=Number(a[1])))}if(null===d){let b=new Date(a);return isNaN(b.getTime())?null:b}if(!b||null===c||null===e)return null;e>=70&&e<=99?e+=1900:e>=0&&e<=69&&(e+=2e3);let[f,g,h]=b;if(c<1||c>31||e<1601||f>23||g>59||h>59)return null;let i=new Date(Date.UTC(e,d,c,f,g,h));return i.getUTCDate()!==c?null:i}(h);a&&!d&&(b.expires=a);break}case"path":"/"===h.charAt(0)?b.path=h:delete b.path;break;case"domain":(e=h.toLowerCase()).length&&"."!==e.charAt(0)&&(e="."+e),b.domain=e;break;case"max-age":b.expires=new Date(Date.now()+1e3*(Number(h)||0)),d=!0;break;case"secure":b.secure=!0;break;case"httponly":b.httponly=!0}}),b}match(a,b){let c=z(b||"");if(c.hostname!==a.domain&&("."!==a.domain.charAt(0)||("."+c.hostname).substr(-a.domain.length)!==a.domain))return!1;let d=c.pathname||"/",e=a.path;return!!(d===e||d.startsWith(e)&&(e.endsWith("/")||"/"===d.charAt(e.length)))&&(!a.secure||"https:"===c.protocol)}add(a){if(!a||!a.name)return!1;for(let b=0,c=this.cookies.length;b<c;b++)if(this.compare(this.cookies[b],a)){if(this.isExpired(a))return this.cookies.splice(b,1),!1;return this.cookies[b]=a,!0}return this.isExpired(a)||this.cookies.push(a),!0}compare(a,b){return a.name===b.name&&a.path===b.path&&a.domain===b.domain}isExpired(a){return a.expires&&a.expires<new Date||!a.value}getPath(a){let b=(a||"/").split("/");b.pop();let c=b.join("/").trim();return"/"!==c.charAt(0)?"/":c}},N="10.6.6",O="ECONNECTION",P="ETIMEDOUT",Q="EOAUTH2",R="EMAXLIMIT",S="ECONFIG",T="EFETCH",U=a=>421===a.responseCode||a.code===O||"ESOCKET"===a.code||a.code===P,V="ERR_ACCESS_DENIED",W=a=>"__proto__"===a,X=(a,b,c)=>(Object.keys(b||{}).forEach(d=>{W(d)||c&&c(d)||(a[d]=b[d])}),a),Y=["ALPNProtocols","ca","cert","checkServerIdentity","ciphers","crl","dhparam","ecdhCurve","honorCipherOrder","key","maxVersion","minVersion","passphrase","pfx","rejectUnauthorized","secureContext","secureOptions","secureProtocol","servername","sessionIdContext","sigalgs"];function Z(a){a.code!==V&&(a.code=T)}function $(a){let b;try{b=z(a)}catch(a){return!1}return("http:"===b.protocol||"https:"===b.protocol)&&b}function _(a){return a.port?Number(a.port):"https:"===a.protocol?443:80}function aa(a,b){let c,f,g,h;(b=b||{}).fetchRes=b.fetchRes||new F.PassThrough,b.cookies=b.cookies||new M,b.redirects=b.redirects||0,b.maxRedirects=isNaN(b.maxRedirects)?5:b.maxRedirects,b.deadline||(b.maxTime="number"==typeof b.maxTime&&b.maxTime>=0?b.maxTime:12e4,b.deadline=b.maxTime?Date.now()+b.maxTime:0);let i=b.fetchRes,j=$(a);if(!j)return b.body&&"function"==typeof b.body.destroy&&(b.body.on("error",()=>!1),b.body.destroy()),setImmediate(()=>{let b=Error("Unsupported protocol for URL "+a);b.code=T,b.sourceUrl=a,i.emit("error",b)}),i;b.cookie&&([].concat(b.cookie||[]).forEach(c=>{b.cookies.set(c,a)}),b.cookie=!1);let k=(b.method||"").toString().trim().toUpperCase()||"GET",l=!1,m="https:"===j.protocol?D.default:C.default,n={"accept-encoding":"gzip,deflate","user-agent":"nodemailer/"+N};if(Object.keys(b.headers||{}).forEach(a=>{W(a.toLowerCase().trim())||(n[a.toLowerCase().trim()]=b.headers[a])}),b.userAgent&&(n["user-agent"]=b.userAgent),j.auth&&(n.Authorization="Basic "+Buffer.from(j.auth).toString("base64")),(c=b.cookies.get(a))&&(n.cookie=c),b.body){if(!1!==b.contentType&&(n["Content-Type"]=b.contentType||"application/x-www-form-urlencoded"),"function"==typeof b.body.pipe)n["Transfer-Encoding"]="chunked",(f=b.body).on("error",b=>{l||(l=!0,Z(b),b.sourceUrl=a,i.emit("error",b))});else{if(b.body instanceof Buffer)f=b.body;else if("object"==typeof b.body)try{f=Buffer.from(Object.keys(b.body).map(a=>{let c=b.body[a].toString().trim();return encodeURIComponent(a)+"="+encodeURIComponent(c)}).join("&"))}catch(b){return l=!0,b.code=T,b.sourceUrl=a,setImmediate(()=>i.emit("error",b)),i}else f=Buffer.from(b.body.toString().trim());n["Content-Type"]=b.contentType||"application/x-www-form-urlencoded",n["Content-Length"]=f.length}k=(b.method||"").toString().trim().toUpperCase()||"POST"}let o={method:k,host:j.hostname,path:j.path,port:_(j),headers:n,rejectUnauthorized:!0,agent:!1};b.tls&&Object.keys(b.tls).forEach(a=>{Y.includes(a)&&(o[a]=b.tls[a])}),"https:"!==j.protocol||!j.hostname||j.hostname===o.host||d.default.isIP(j.hostname)||o.servername||(o.servername=j.hostname);try{g=m.request(o)}catch(b){return l=!0,setImmediate(()=>{Z(b),b.sourceUrl=a,i.emit("error",b)}),i}let p=()=>{h&&(clearTimeout(h),h=void 0)},q=(b,c=a)=>{l||(l=!0,p(),Z(b),b.sourceUrl=c,i.emit("error",b),g.abort())},r="number"==typeof b.timeout&&b.timeout>=0?b.timeout:6e4;return r&&g.setTimeout(r,()=>q(Error("Request Timeout"))),b.deadline&&(h=setTimeout(()=>q(Error("Request exceeded the allowed "+b.maxTime+" ms")),Math.max(b.deadline-Date.now(),1))).unref(),g.on("error",a=>q(a)),i.once("close",()=>{p(),l||i.readableEnded||(l=!0,g.destroy())}),g.on("response",c=>{let d;if(l)return;switch(c.headers["content-encoding"]){case"gzip":case"deflate":d=E.default.createUnzip()}if(c.headers["set-cookie"]&&[].concat(c.headers["set-cookie"]||[]).forEach(c=>{b.cookies.set(c,a)}),[301,302,303,307,308].includes(c.statusCode)&&c.headers.location){let d;if(b.redirects++,b.redirects>b.maxRedirects)return q(Error("Maximum redirect count exceeded"));b.method="GET",b.body=!1;try{d=((a,b)=>{try{return new URL(b,a).href}catch(c){return x(a,!1,c,!0),x(b,!1,c,!0),e.default.resolve(a,b)}})(a,c.headers.location)}catch(a){d=c.headers.location}let f=$(d);return f?((f.protocol!==j.protocol||f.hostname!==j.hostname||_(f)!==_(j))&&(b.headers={}),l=!0,p(),c.resume(),g.abort(),aa(d,b)):q(Error("Unsupported protocol for URL "+d),d)}if(i.statusCode=c.statusCode,i.headers=c.headers,c.statusCode>=300&&!b.allowErrorResponse)return q(Error("Invalid status code "+c.statusCode));c.on("error",a=>q(a)),c.once("end",()=>p());let f="number"==typeof b.maxBytes&&b.maxBytes>0?b.maxBytes:0x4000000,h=d||c,k=0;h.on("data",a=>{(k+=a.length)<=f||l||(h.unpipe(i),q(Error("Response size exceeds the allowed "+f+" bytes")))}),d?(c.pipe(d).pipe(i),d.on("error",a=>q(a))):c.pipe(i)}),setImmediate(()=>{if(f)try{if("function"==typeof f.pipe)return f.pipe(g);g.write(f)}catch(a){return q(a)}g.end()}),i}aa.Cookies=M,aa.DEFAULT_TIMEOUT=6e4,aa.DEFAULT_MAX_TIME=12e4;var ab=a.i(95879),ac=a.i(60526);let ad=0,ae=!1,af=(a,c)=>{let d=Object.values((()=>{if(!ae){ae=!0;try{b=ac.default.networkInterfaces()}catch(a){}}return b})()||{}).flat();return!d.length||d.filter(a=>!a.internal||c).some(b=>b.family==="IPv"+a||b.family===a)},ag=(a,b,c,d)=>{if(!af(a,(c=c||{}).allowInternalNetworkInterfaces))return d(null,[]),null;let e=ab.default.Resolver?new ab.default.Resolver(c):ab.default;return e["resolve"+a](b,(a,b)=>{if(a){switch(a.code){case ab.default.NODATA:case ab.default.NOTFOUND:case ab.default.NOTIMP:case ab.default.SERVFAIL:case ab.default.CONNREFUSED:case ab.default.REFUSED:case"EAI_AGAIN":return d(null,[])}return d(a)}return d(null,Array.isArray(b)?b:[].concat(b||[]))}),ab.default.Resolver?e:null},ah=new Map,ai=(a,b)=>{if(!a)return Object.assign({},b||{});let c=a.addresses||[];return Object.assign({host:c.length>0?c[Math.floor(Math.random()*c.length)]:null,_addresses:c},b||{})},aj=(a,b)=>{var c;let d,e,f,g,h={},i=["trace","debug","info","warn","error","fatal"];if(!(a=a||{}).logger)return i.forEach(a=>{h[a]=()=>!1}),h;let j=!0===a.logger?(d=(c=i).reduce((a,b)=>Math.max(a,b.length),0),e=new Map,c.forEach(a=>{let b=a.toUpperCase();b.length<d&&(b+=" ".repeat(d-b.length)),e.set(a,b)}),f=(a,b,c,...d)=>{let f="";b&&("server"===b.tnx?f="S: ":"client"===b.tnx&&(f="C: "),b.sid&&(f="["+b.sid+"] "+f),b.cid&&(f="[#"+b.cid+"] "+f)),(c=A.default.format(c,...d)).split(/\r?\n/).forEach(b=>{console.log("[%s] %s %s",new Date().toISOString().substr(0,19).replace(/T/," "),e.get(a),f+b)})},g={},c.forEach(a=>{g[a]=f.bind(null,a)}),g):a.logger;return i.forEach(a=>{h[a]=(...c)=>{((a,b,c,d,e,...f)=>{let g=Object.assign({},c||{},d||{});delete g.level;let h=b;"function"!=typeof a[h]&&(h=["info","debug","log","trace","warn","error"].find(b=>"function"==typeof a[b])),h&&a[h](g,e,...f)})(j,a,b,"string"==typeof c[0]?void 0:c.shift(),...c)}}),h},ak=(a,b)=>function(...c){let d=c.shift();d?b(d):a(...c)},al=function(...a){let b=a.shift()||{};return a.forEach(a=>{Object.keys(a||{}).forEach(c=>{W(c)||(["tls","auth"].includes(c)&&a[c]&&"object"==typeof a[c]?b[c]=X(b[c]||{},a[c]):b[c]=a[c])})}),b},am=a=>{if(!/[^\x21-\x2A\x2C-\x3C\x3E-\x7E]/.test(a))return a;let b=Buffer.from(a),c="";for(let a=0,d=b.length;a<d;a++){let d=b[a];d<33||d>126||43===d||61===d?c+="+"+(d<16?"0":"")+d.toString(16).toUpperCase():c+=String.fromCharCode(d)}return c},an=new WeakMap,ao=/[/\\?#%\x00-\x20\x7F]/;function ap(a,b){if("function"==typeof e.default.domainToASCII&&"function"==typeof e.default.domainToUnicode&&!ao.test(a)){let c=e.default.domainToASCII(a),d=c&&b?e.default.domainToUnicode(c):c;if(d)return d}return function(a){let b=0,c=0;for(let d of a)if(b++,"."===d||"。"===d||"．"===d||"｡"===d)c=0;else if(++c>63)return!0;return b>253}(a=a.toLowerCase())?a:b?m(a,function(a){return f.test(a)?p(a.slice(4).toLowerCase()):a}):r(a)}a.i(50227);var aq=a.i(66680),ar=F;function as(a){return"string"==typeof a&&(a=Buffer.from(a,"utf-8")),a.toString("base64")}class at extends ar.Transform{constructor(a){let b;super(),this.options=a||{},!1!==this.options.lineLength&&(this.options.lineLength=Number.isFinite(b=Math.floor(Number(this.options.lineLength)))&&b>=1?b:76),this._curLine="",this._remainingBytes=!1,this.inputBytes=0,this.outputBytes=0}_emit(a,b){let c=Buffer.from(this._curLine+a,"latin1");if(!c.length)return;let d=c;if(this.options.lineLength){let a=function(a,b,c){let d=Math.max(Math.ceil(a.length/b)-1,0),e=a.length-d*b,f=Buffer.allocUnsafe(d*(b+2)+(c?e:0)),g=0;for(let c=0;c<d*b;c+=b)a.copy(f,g,c,c+b),g+=b,f[g++]=13,f[g++]=10;if(c&&(g+=a.copy(f,g,d*b),e=0),g!==f.length)throw Error("Unexpected wrapped length");return{output:f,rest:e}}(c,this.options.lineLength,b);d=a.output,this._curLine=a.rest?c.toString("latin1",c.length-a.rest):""}else this._curLine="";d.length&&(this.outputBytes+=d.length,this.push(d))}_transform(a,b,c){let d="buffer"!==b?Buffer.from(a,b):a;if(!d||!d.length)return c();this.inputBytes+=d.length,this._remainingBytes&&(d=Buffer.concat([this._remainingBytes,d],this._remainingBytes.length+d.length),this._remainingBytes=!1);let e=d.length%3;e&&(this._remainingBytes=d.subarray(d.length-e),d=d.subarray(0,d.length-e)),this._emit(as(d),!1),c()}_flush(a){this._emit(this._remainingBytes?as(this._remainingBytes):"",!0),this._remainingBytes=!1,a()}}var au=F;let av=[[9],[10],[13],[32,60],[62,126]],aw=new Uint8Array(256);for(let a=0;a<256;a++)aw[a]=+!!function(a,b){for(let c=b.length-1;c>=0;c--){let d=b[c];if(d.length&&(1===d.length&&a===d[0]||2===d.length&&a>=d[0]&&a<=d[1]))return!0}return!1}(a,av);let ax=Buffer.from("0123456789ABCDEF","latin1"),ay=a=>32===a||9===a;function az(a,b,c,d){let e=a.length,f=Buffer.allocUnsafe(3*e),g=0;for(let h=0;h<e;h++){let i=a[h],j=h+1<e?a[h+1]:b,k=!c||13!==i&&10!==i||(13===i?10===j:(h>0?a[h-1]:d)===13);if(aw[i]&&k&&!(ay(i)&&(void 0===j||10===j||13===j))){f[g++]=i;continue}f[g++]=61,f[g++]=ax[Math.floor(i/16)],f[g++]=ax[i%16]}return f.toString("latin1",0,g)}class aA extends au.Transform{constructor(a){super(),this.options=a||{},!1!==this.options.lineLength&&(this.options.lineLength=this.options.lineLength||76),this._curLine="",this._remainingBytes=!1,this._lastByte=void 0,this.inputBytes=0,this.outputBytes=0}_transform(a,b,c){let d="buffer"!==b?Buffer.from(a,b):a;if(!d||!d.length)return c();this.inputBytes+=d.length,this._remainingBytes&&(d=Buffer.concat([this._remainingBytes,d],this._remainingBytes.length+d.length),this._remainingBytes=!1);let e=d.length;for(;e>0&&(ay(d[e-1])||this.options.binary&&13===d[e-1]);)e--;d.length-e<=65536&&(this._remainingBytes=e<d.length&&Buffer.from(d.subarray(e)),d=d.subarray(0,e)),this._encodeSlices(d),c()}_flush(a){this._remainingBytes&&(this._encodeSlices(this._remainingBytes),this._remainingBytes=!1),this._curLine&&(this.outputBytes+=this._curLine.length,this.push(this._curLine,"ascii"),this._curLine=""),a()}_encodeSlices(a){for(let b=0;b<a.length;b+=65536){let c=Math.min(b+65536,a.length);this._encodeSlice(a.subarray(b,c),c<a.length?a[c]:void 0),this._lastByte=a[c-1]}}_encodeSlice(a,b){let c;if(this.options.lineLength){let d=(c=function(a,b){let c,d,e;if(a=(a||"").toString(),b=Math.max(Number(b)||76,4),a.length<=b)return a;let f=0,g=a.length,h=Math.floor(b/3),i="";for(;f<g;){if(c=(e=a.substr(f,b)).match(/\r\n/)){i+=e=e.substr(0,c.index+c[0].length),f+=e.length;continue}if("\n"===e.substr(-1)){i+=e,f+=e.length;continue}if(c=e.substr(-h).match(/\n.*?$/)){i+=e=e.substr(0,e.length-(c[0].length-1)),f+=e.length;continue}if(e.length>b-h&&(c=e.substr(-h).match(/[ \t.,!?][^ \t.,!?]*$/)))e=e.substr(0,e.length-(c[0].length-1));else if(e.match(/[=][\da-f]{0,2}$/i))for((c=e.match(/[=][\da-f]{0,1}$/i))&&(e=e.substr(0,e.length-c[0].length));e.length>3&&e.length<g-f&&!e.match(/^(?:=[\da-f]{2}){1,4}$/i)&&(c=e.match(/[=][\da-f]{2}$/gi))&&!((d=parseInt(c[0].substr(1,2),16))<128)&&(e=e.substr(0,e.length-3),!(d>=192)););e.length||(e=a.substr(f,b)),f+e.length<g&&"\n"!==e.substr(-1)?(e.length===b&&e.match(/[=][\da-f]{2}$/i)?e=e.substr(0,e.length-3):e.length===b&&(e=e.substr(0,e.length-1)),f+=e.length,e+="=\r\n"):f+=e.length,i+=e}return i}(this._curLine+az(a,b,this.options.binary,this._lastByte),this.options.lineLength)).lastIndexOf("\n");this._curLine=c.substring(d+1),(c=c.substring(0,d+1))&&(this.outputBytes+=c.length,this.push(c,"ascii"))}else c=az(a,b,this.options.binary,this._lastByte),this.outputBytes+=c.length,this.push(c,"ascii")}}function aB(a,b,c){let d,e;a=(a||"").toString(),b=b||76;let f=0,g=a.length,h="";for(;f<g;){if((d=a.substr(f,b)).length<b){h+=d;break}if(e=d.match(/^[^\n\r]*(\r?\n|\r)/)){h+=d=e[0],f+=d.length;continue}(e=d.match(/(\s+)[^\s]*$/))&&e[0].length-(c?(e[1]||"").length:0)<d.length?d=d.substr(0,d.length-(e[0].length-(c?(e[1]||"").length:0))):(e=a.substr(f+d.length).match(/^[^\s]+(\s*)/))&&(d+=e[0].substr(0,e[0].length-(c?0:(e[1]||"").length))),h+=d,(f+=d.length)<g&&(h+="\r\n")}return h}let aC=new Uint8Array(128);for(let a=33;a<127;a++)aC[a]=+(0>'()<>[]:;@\\,."'.indexOf(String.fromCharCode(a)));var aD=F;class aE extends aD.Transform{constructor(){super(),this.lastByte=!1}_transform(a,b,c){a.length&&(this.lastByte=a[a.length-1]),this.push(a),c()}_flush(a){return 10===this.lastByte||(13===this.lastByte?this.push(Buffer.from("\n")):this.push(Buffer.from("\r\n"))),a()}}var aF=F;class aG extends aF.Transform{constructor(a){super(a),this.lastByte=!1}_transform(a,b,c){let d,e=0;for(let b=0,c=a.length;b<c;b++)10===a[b]&&(b&&13!==a[b-1]||!b&&13!==this.lastByte)&&(b>e&&(d=a.slice(e,b),this.push(d)),this.push(Buffer.from("\r\n")),e=b+1);e&&e<a.length?(d=a.slice(e),this.push(d)):e||this.push(a),this.lastByte=a[a.length-1],c()}}var aH=F;class aI extends aH.Transform{constructor(a){super(a)}_transform(a,b,c){let d,e=0;for(let b=0,c=a.length;b<c;b++)13===a[b]&&(d=a.slice(e,b),e=b+1,this.push(d));e&&e<a.length?(d=a.slice(e),this.push(d)):e||this.push(a),c()}}let aJ="[A-Za-z0-9!#$%&'*+\\-/=?^_`{|}~\\x80-\\uFFFF]",aK=RegExp("^"+aJ+"+(?:\\."+aJ+"+)*$");var aL=F;class aM extends aL.Transform{constructor(a){super(a),this.lastBytes=Buffer.alloc(4),this.headersParsed=!1,this.headerBytes=0,this.headerChunks=[],this.rawHeaders=!1,this.bodySize=0}updateLastBytes(a){let b=this.lastBytes.length,c=Math.min(a.length,b);for(let a=0,d=b-c;a<d;a++)this.lastBytes[a]=this.lastBytes[a+c];for(let d=1;d<=c;d++)this.lastBytes[b-d]=a[a.length-d]}checkHeaders(a){if(this.headersParsed)return!0;let b=this.lastBytes.length,c=0;for(let d=0,e=this.lastBytes.length+a.length;d<e;d++)if(10===(d<b?this.lastBytes[d]:a[d-b])&&d){let e=d-1<b?this.lastBytes[d-1]:a[d-1-b],f=d>1&&(d-2<b?this.lastBytes[d-2]:a[d-2-b]);if(10===e||13===e&&10===f){this.headersParsed=!0,c=d-b+1,this.headerBytes+=c;break}}if(this.headersParsed){if(this.headerChunks.push(a.slice(0,c)),this.rawHeaders=Buffer.concat(this.headerChunks,this.headerBytes),this.headerChunks=null,this.emit("headers",this.parseHeaders()),a.length>c){let b=a.slice(c);this.bodySize+=b.length,this.push(b)}return!1}return this.headerBytes+=a.length,this.headerChunks.push(a),this.updateLastBytes(a),!1}_transform(a,b,c){let d;if(!a||!a.length)return c();"string"==typeof a&&(a=Buffer.from(a,b));try{d=this.checkHeaders(a)}catch(a){return c(a)}d&&(this.bodySize+=a.length,this.push(a)),c()}_flush(a){this.headerChunks&&(this.rawHeaders=Buffer.concat(this.headerChunks,this.headerBytes),this.headerChunks=null,this.emit("headers",this.parseHeaders())),a()}parseHeaders(){let a=(this.rawHeaders||Buffer.alloc(0)).toString("binary").split(/\r?\n/),b=[];for(let c of a)b.length&&/^[ \t]/.test(c)?b[b.length-1]+="\n"+c:b.push(c);return b.filter(a=>/[^ \t\r]/.test(a)).map(a=>({key:(function(a){let b=0,c=a.length;for(;b<c&&(32===a.charCodeAt(b)||9===a.charCodeAt(b));)b++;for(;c>b&&(32===a.charCodeAt(c-1)||9===a.charCodeAt(c-1));)c--;return a.slice(b,c)})(a.substr(0,a.indexOf(":"))).toLowerCase(),line:a}))}}var aN=F;let aO=Buffer.from("\r\n"),aP=Buffer.alloc(4096,aO);class aQ extends aN.Transform{constructor(a){super(),a=a||{},this.bodyHash=aq.default.createHash(a.hashAlgo||"sha256"),this.byteLength=0,this.debug=a.debug,this._debugBody=!!a.debug&&[],this._lineHasContent=!1,this._pendingWsp=!1,this._pendingCr=!1,this._pendingEmptyLines=0}_hashCanonical(a){a.length&&(this.bodyHash.update(a),this._debugBody&&this._debugBody.push(Buffer.from(a)))}_hashEmptyLines(){for(;this._pendingEmptyLines>0;){let a=Math.min(this._pendingEmptyLines,aP.length/2);this._hashCanonical(aP.subarray(0,2*a)),this._pendingEmptyLines-=a}}_emitContent(a,b,c){return this._lineHasContent||(this._pendingEmptyLines&&(this._hashCanonical(a.subarray(0,b)),b=0,this._hashEmptyLines()),this._lineHasContent=!0),this._pendingWsp&&(a[b++]=32,this._pendingWsp=!1),a[b++]=c,b}updateHash(a,b){let c=Buffer.allocUnsafe(2*a.length+2),d=0;for(let b=0;b<a.length;b++){let e=a[b];if(10===e){this._lineHasContent?(c[d++]=13,c[d++]=10,this._lineHasContent=!1):this._pendingEmptyLines++,this._pendingWsp=!1,this._pendingCr=!1;continue}this._pendingCr&&(d=this._emitContent(c,d,13),this._pendingCr=!1),13===e?this._pendingCr=!0:32===e||9===e?this._pendingWsp=!0:d=this._emitContent(c,d,e)}b&&this._pendingCr&&(d=this._emitContent(c,d,13),this._pendingCr=!1),this._hashCanonical(c.subarray(0,d))}_transform(a,b,c){if(!a||!a.length)return c();"string"==typeof a&&(a=Buffer.from(a,b)),this.updateHash(a),this.byteLength+=a.length,this.push(a),c()}_flush(a){this.updateHash(Buffer.alloc(0),!0),this._lineHasContent&&this._hashCanonical(aO),this.emit("hash",this.bodyHash.digest("base64"),!!this.debug&&Buffer.concat(this._debugBody)),a()}}function aR(a){let b=Error('Unsupported DKIM hash algorithm "'+a+'"');return b.code=S,b}function aS(a,b,c,d){var e,f,g,h,i;let j,k,l,m=aT(a,(d=d||{}).headerFieldNames||"From:Sender:Reply-To:Subject:Date:Message-ID:To:Cc:MIME-Version:Content-Type:Content-Transfer-Encoding:Content-ID:Content-Description:Resent-Date:Resent-From:Resent-Sender:Resent-To:Resent-Cc:Resent-Message-ID:In-Reply-To:References:List-Id:List-Help:List-Unsubscribe:List-Unsubscribe-Post:List-Subscribe:List-Post:List-Owner:List-Archive:OTP-Token",d.skipFields),n=(e=d.domainName,f=d.keySelector,g=m.fieldNames,h=b,i=c,aB("DKIM-Signature: "+["v=1","a=rsa-"+h,"c=relaxed/relaxed","d="+ap((l=a=>(a||"").toString().replace(/[\x00-\x1f\x7f;=]/g,""))(e),!1),"q=dns/txt","s="+l(f),"bh="+i,"h="+l(g)].join("; "),76)+";\r\n b=");m.headers+="dkim-signature:"+aU(n);try{j=aq.default.createSign(("rsa-"+b).toUpperCase())}catch(a){throw aR(b)}j.update(m.headers,"latin1");try{k=j.sign(d.privateKey,"base64")}catch(a){return!1}return n+k.replace(/(^.{73}|.{75}(?!\r?\n|\r))/g,"$&\r\n ").trim()}function aT(a,b,c){let d=new Set,e=new Set,f=new Map;(c||"").toLowerCase().split(":").forEach(a=>{e.add(a.trim())}),(b||"").toLowerCase().split(":").filter(a=>!e.has(a.trim())).forEach(a=>{d.add(a.trim())});for(let b=a.length-1;b>=0;b--){let c=a[b];d.has(c.key)&&!f.has(c.key)&&f.set(c.key,aU(c.line))}let g=[],h=[];return d.forEach(a=>{f.has(a)&&(h.push(a),g.push(a+":"+f.get(a)))}),{headers:g.join("\r\n")+"\r\n",fieldNames:h.join(":")}}function aU(a){return a.substr(a.indexOf(":")+1).replace(/\r?\n/g,"").replace(/[ \t]+/g," ").replace(/^ | $/g,"")}aS.relaxedHeaders=aT,aS.unsupportedHashAlgoError=aR;var aV=a.i(85560);c.EventEmitter;var aW=c,aX=c,aY=F;let aZ=Buffer.from("\n"),a$=Buffer.from("\n."),a_=Buffer.from("\r"),a0=Buffer.from(".");class a1 extends aY.Transform{constructor(a){super(a),this.options=a||{},this.inByteCount=0,this.outByteCount=0,this.lastByte=!1}_transform(a,b,c){let d,e=[],f=0,g,h,i=0;if(!a||!a.length)return c();for("string"==typeof a&&(a=Buffer.from(a)),this.inByteCount+=a.length,g=0,h=a.length;g<h;g++){let b=a[g],c=g?a[g-1]:this.lastByte,h=!1;13===c&&10!==b?h=46===b?a$:aZ:10===b&&13!==c?h=a_:46===b&&(10===c||!1===c)&&(h=a0),h&&(g>i&&(d=a.slice(i,g),e.push(d),f+=d.length),e.push(h),f+=h.length,i=g)}e.length?(i<a.length&&(d=a.slice(i),e.push(d),f+=d.length),this.outByteCount+=f,this.push(Buffer.concat(e,f))):(this.outByteCount+=a.length,this.push(a)),this.lastByte=a[a.length-1],c()}_flush(a){let b;b=10===this.lastByte?Buffer.from(".\r\n"):13===this.lastByte?Buffer.from("\n.\r\n"):Buffer.from("\r\n.\r\n"),this.outByteCount+=b.length,this.push(b),a()}}let a2=/^250 2\.0\.0 OK (<[^<>\s]+\.prod\.outlook\.com>)/i,a3=/^250 Ok ([0-9a-f]+(?:-[0-9a-f]+)+)$/i,a4=/^[a-z]{2}(?:-[a-z]+)+-\d+$/,a5=()=>{};function a6(a){let b=a.slice();for(let a=b.length-1;a>0;a--){let c=Math.floor(Math.random()*(a+1));[b[a],b[c]]=[b[c],b[a]]}return b}function a7(a,b){let c=Error(a);return c.timeoutType=b,c}function a8(a){if(!a)return a;let b=Buffer.from(a,"binary").toString("utf8");return b.includes("�")?a:b}function a9(a){return ba(a.slice(a.lastIndexOf("\n")+1))}function ba(a){return/^\d+-/.test(a)}class bb extends aX.EventEmitter{constructor(a){for(let b of(super(a),this.id=aq.default.randomBytes(8).toString("base64").replace(/\W/g,""),this.stage="init",this.options=a||{},this.options.requireTLS&&(this.options.ignoreTLS||this.options.opportunisticTLS)&&(this.options=Object.assign({},this.options,{ignoreTLS:!1,opportunisticTLS:!1})),this.secureConnection=!!this.options.secure,this.alreadySecured=!!this.options.secured,this.port=Number(this.options.port)||(this.secureConnection?465:587),this.host=this.options.host||"localhost",this.servername=this.options.servername?this.options.servername:!d.default.isIP(this.host)&&this.host,this.allowInternalNetworkInterfaces=this.options.allowInternalNetworkInterfaces||!1,void 0===this.options.secure&&465===this.port&&(this.secureConnection=!0),this.name=(this.options.name||this._getHostname()).toString().replace(/[\r\n]+/g,""),this.logger=aj(this.options,{component:this.options.component||"smtp-connection",sid:this.id}),this.customAuth=new Map,Object.keys(this.options.customAuth||{}))){let a=(b||"").toString().trim().toUpperCase();a&&this.customAuth.set(a,this.options.customAuth[b])}this.version=N,this.authenticated=!1,this.destroyed=!1,this.secure=!!this.secureConnection,this._remainder="",this._responseQueue=[],this._responsePartial=!1,this.lastServerResponse=!1,this._socket=!1,this._supportedAuth=[],this.allowsAuth=!1,this._envelope=!1,this._supportedExtensions=[],this._maxAllowedSize=0,this._responseActions=[],this._recipientQueue=[],this._phaseTimer=!1,this._plaintextEhlo=!1,this._destroyed=!1,this._closing=!1,this._currentDataStream=!1,this._pendingSend=!1,this._connectCallback=!1,this._onSocketData=a=>this._onData(a),this._onSocketError=a=>{this._drainResponseQueue(),this._onError(a,"ESOCKET",!1,"CONN")},this._onSocketClose=()=>this._onClose(),this._onSocketEnd=()=>this._onEnd(),this._onSocketTimeout=()=>this._onTimeout(),this._onConnectionSocketError=a=>this._onError(a,"ESOCKET",!1,"CONN")}connect(a){if(this._connectCalled&&!this._destroyed){let b=this._formatError("Cannot connect - connect() was already called for this connection","ECONNECTION",!1,"API");return"function"==typeof a?void setImmediate(()=>a(b)):void this.logger.warn({tnx:"smtp"},"%s",b.message)}if(this._connectCalled=!0,"function"==typeof a){this._connectCallback=a,this.once("connect",()=>{this._connectCallback=!1,this.logger.debug({tnx:"smtp"},"SMTP handshake finished"),a()});let b=this._isDestroyedMessage("connect");if(b)return a(this._formatError(b,"ECONNECTION",!1,"CONN"))}let b=this.options.connectionTimeout||12e4;this._connectionDeadline=(this._connectStartedAt||Date.now())+b;let c={port:this.port,host:this.host,allowInternalNetworkInterfaces:this.allowInternalNetworkInterfaces,timeout:Math.min(this.options.dnsTimeout||3e4,b)};if(this.options.localAddress&&(c.localAddress=this.options.localAddress),this.options.connection){this._socket=this.options.connection,this._setupConnectionHandlers(),this.secureConnection&&!this.alreadySecured?setImmediate(()=>this._upgradeConnection(a=>{a?this._onError(Error("Error initiating TLS - "+(a.message||a)),"ETLS",!1,"CONN"):this._onConnect()})):setImmediate(()=>this._onConnect());return}return this.options.socket?(this._socket=this.options.socket,this._resolveAndConnect(c,a=>{if(!this._destroyed&&!this._closing)try{this._socket.connect(this.port,this.host,()=>{if(this.secureConnection&&!this.alreadySecured)return this._upgradeConnection(a=>{a?this._onError(Error("Error initiating TLS - "+(a.message||a)),"ETLS",!1,"CONN"):this._onConnect()});this._onConnect()}),this._setupConnectionHandlers()}catch(a){setImmediate(()=>this._onError(a,"ECONNECTION",!1,"CONN"));return}})):(this.secureConnection&&(Object.assign(c,this.options.tls||{}),this.servername&&!c.servername&&(c.servername=this.servername)),this._resolveAndConnect(c,a=>{let b=a._addresses||[];if(c.localAddress){let a=d.default.isIPv6(c.localAddress)?6:4,e=b.filter(b=>d.default.isIP(b)===a);b=e.length?e:b}if(b.length>1){let a=b.filter(a=>d.default.isIPv6(a)),e=b.filter(a=>!d.default.isIPv6(a)),f=a6(a).concat(a6(e));c.host=this.host,c.autoSelectFamily=!0,a.length&&e.length||(c.autoSelectFamilyAttemptTimeout=Math.max(Math.floor((this._connectionDeadline-Date.now())/f.length),10)),c.lookup=(a,b,c)=>{if(b&&b.all){let a=f.map(a=>({address:a,family:d.default.isIPv6(a)?6:4}));return setImmediate(()=>c(null,a))}setImmediate(()=>c(null,f[0],d.default.isIPv6(f[0])?6:4))}}else b.length&&(c.host=b[0]);this._connectToHost(c,this.secureConnection)}))}_resolveAndConnect(a,b){return((a,b)=>{let c,e;if(!(a=a||{}).host&&a.servername&&(a.host=a.servername),!a.host||d.default.isIP(a.host))return b(null,ai({addresses:[a.host]},{servername:a.servername||!1,cached:!1}));let f=a.host,g=a.servername||f;if(ah.has(a.host)){c=ah.get(a.host);let d=Date.now();if(d-ad>3e4){for(let[a,b]of(ad=d,ah.entries()))b.expires&&b.expires<d&&ah.delete(a);ah.size>1e3&&Array.from(ah.keys()).slice(0,100).forEach(a=>ah.delete(a))}if(!c.expires||c.expires>=d)return b(null,ai(c.value,{servername:g,cached:!0}))}let h=!1,i=(a,c)=>{h||(h=!0,clearTimeout(e),b(a,c))},j=b=>!!c&&(ah.set(f,{value:c.value,expires:Date.now()+(a.dnsTtl||3e5)}),i(null,ai(c.value,{servername:g,cached:!0,error:b})),!0),k=[],l=Number(a.timeout)||0;l>0&&(e=setTimeout(()=>{for(let a of k)"function"==typeof a.cancel&&a.cancel();let a=Error("DNS lookup for "+f+" timed out");a.code=ab.default.TIMEOUT,j(a)||i(a)},l));let m=[],n=[],o=null,p=null,q=2,r=()=>{if(--q||h)return;let b=m.concat(n);if(b.length){let c={addresses:b};return ah.set(f,{value:c,expires:Date.now()+(a.dnsTtl||3e5)}),i(null,ai(c,{servername:g,cached:!1}))}if(!(o&&p&&j(o)))try{ab.default.lookup(f,{all:!0},(b,d)=>{if(b){if(j(b))return;return i(b)}let e=d?d.filter(a=>af(a.family)).map(a=>a.address):[];if(d&&d.length&&!e.length&&console.warn(`Failed to resolve IPv${d[0].family} addresses with current network`),!e.length&&c)return i(null,ai(c.value,{servername:g,cached:!0}));let h={addresses:e.length?e:[f]};return ah.set(f,{value:h,expires:Date.now()+(a.dnsTtl||3e5)}),i(null,ai(h,{servername:g,cached:!1}))})}catch(a){if(j(a))return;return i(o||p||a)}};for(let b of[4,6]){let c=ag(b,f,a,(a,c)=>{4===b?(o=a,m=c||[]):(p=a,n=c||[]),r()});c&&k.push(c)}})(a,(c,d)=>{if(c)return setImmediate(()=>this._onError(c,"EDNS",!1,"CONN"));for(let b of(this.logger.debug({tnx:"dns",source:a.host,resolved:d.host,cached:!!d.cached},"Resolved %s as %s [cache %s]",a.host,d.host,d.cached?"hit":"miss"),Object.keys(d)))"_"!==b.charAt(0)&&d[b]&&(a[b]=d[b]);b(d)})}_connectToHost(a,b){if(this._destroyed||this._closing)return;let c=b?aV.default.connect:d.default.connect;try{this._socket=c(a,()=>this._onConnect()),this._setupConnectionHandlers()}catch(a){setImmediate(()=>this._onError(a,"ECONNECTION",!1,"CONN"));return}}_setupConnectionHandlers(){this._startPhase(Math.max((this._connectionDeadline||Date.now())-Date.now(),0),a7("Connection timeout","CONNECT_TIMEOUT")),this._socket.on("error",this._onConnectionSocketError)}_startPhase(a,b){this._clearPhase(),this._phaseTimer=setTimeout(()=>{this._phaseTimer=!1,this._onError(b,"ETIMEDOUT",!1,"CONN")},a)}_remainingSetupTime(){return Math.min(this.options.greetingTimeout||3e4,Math.max((this._connectionDeadline||1/0)-Date.now(),1))}_clearPhase(){clearTimeout(this._phaseTimer),this._phaseTimer=!1}quit(){this._sendCommand("QUIT"),this._responseActions.push(this.close)}close(){if(this._clearPhase(),this._responseActions=[],this._closing)return;this._closing=!0;let a=this.options.socketCloseTimeout,b="number"==typeof a&&Number.isFinite(a)&&a>=0?a:5e3,c="init"===this.stage||0===b?"destroy":"end";this.logger.debug({tnx:"smtp"},'Closing connection to the server using "%s"',c);let d=this._socket;if(this._currentDataStream){try{this._currentDataStream.unpipe(this._socket)}catch(a){}this._currentDataStream=!1}if(this._pendingSend){let{stream:a,onStreamError:b}=this._pendingSend;a&&(a.removeListener("error",b),a.on("error",a5),a.destroy()),this._pendingSend=!1}if(d&&!d.destroyed)try{if(d.setTimeout(0),d.removeListener("data",this._onSocketData),d.removeListener("timeout",this._onSocketTimeout),d.removeListener("close",this._onSocketClose),d.removeListener("end",this._onSocketEnd),d.removeListener("error",this._onSocketError),d.removeListener("error",this._onConnectionSocketError),d.on("error",a5),d[c](),"end"===c){let a=setTimeout(()=>d.destroy(),b);"function"==typeof a.unref&&a.unref(),d.once("close",()=>clearTimeout(a))}}catch(a){}this._destroy()}login(a,b){let c=this._isDestroyedMessage("login");if(c)return b(this._formatError(c,"ECONNECTION",!1,"API"));this._auth=a||{},this._authMethod=(this._auth.method||"").toString().trim().toUpperCase()||!1;let d=!!this._auth.oauth2||this.customAuth.has("XOAUTH2");if(this._authMethod||!this._auth.oauth2||this._auth.credentials){if(!this._authMethod||"XOAUTH2"===this._authMethod&&!this._auth.oauth2){let a=this._supportedAuth.find(a=>"XOAUTH2"!==a||d);this._authMethod=(a||"PLAIN").toUpperCase().trim()}}else this._authMethod="XOAUTH2";if(("XOAUTH2"!==this._authMethod||this.customAuth.has("XOAUTH2"))&&(!this._auth.credentials||!this._auth.credentials.user||!this._auth.credentials.pass))if(!(this._auth.user&&this._auth.pass||this.customAuth.has(this._authMethod)))return b(this._formatError('Missing credentials for "'+this._authMethod+'"',"EAUTH",!1,"API"));else this._auth.credentials={user:this._auth.user,pass:this._auth.pass,options:this._auth.options};if(this.customAuth.has(this._authMethod)){let a,c=this.customAuth.get(this._authMethod),d=!1,e=()=>{d||(d=!0,this.logger.info({tnx:"smtp",username:this._auth.user,action:"authenticated",method:this._authMethod},"User %s authenticated",JSON.stringify(this._auth.user)),this.authenticated=!0,b(null,!0))},f=c=>{d||(d=!0,b(this._formatError(c,"EAUTH",a,"AUTH "+this._authMethod)))},g=(b,c)=>{let d;return c||(d=new Promise((a,b)=>{c=ak(a,b)})),this._responseActions.push(d=>{a=d;let e=d.match(/^(\d+)(?:\s(\d+\.\d+\.\d+))?\s/),f={command:b,response:d};e?(f.status=Number(e[1])||0,e[2]&&(f.code=e[2]),f.text=d.substr(e[0].length)):(f.text=d,f.status=0),c(null,f)}),setImmediate(()=>{let a;return this._sendCommand(b,(a=(b||"").toString().match(/^AUTH\s+[^\s]+/i))?a[0].length===b.length?b:a[0]+" /* secret */":"/* secret */")}),d},h=c({auth:this._auth,method:this._authMethod,extensions:[].concat(this._supportedExtensions),authMethods:[].concat(this._supportedAuth),maxAllowedSize:this._maxAllowedSize||!1,sendCommand:g,resolve:e,reject:f});h&&"function"==typeof h.catch&&h.then(e).catch(f);return}switch(this._authMethod){case"XOAUTH2":this._handleXOauth2Token(!1,b);return;case"LOGIN":this._responseActions.push(a=>{this._actionAUTH_LOGIN_USER(a,b)}),this._sendCommand("AUTH LOGIN");return;case"PLAIN":this._responseActions.push(a=>{this._actionAUTHComplete(a,b)}),this._sendCommand("AUTH PLAIN "+Buffer.from("\0"+this._auth.credentials.user+"\0"+this._auth.credentials.pass,"utf-8").toString("base64"),"AUTH PLAIN "+Buffer.from("\0"+this._auth.credentials.user+"\0/* secret */","utf-8").toString("base64"));return;case"CRAM-MD5":this._responseActions.push(a=>{this._actionAUTH_CRAM_MD5(a,b)}),this._sendCommand("AUTH CRAM-MD5");return}return b(this._formatError('Unknown authentication method "'+this._authMethod+'"',"EAUTH",!1,"API"))}send(a,b,c){let d=!1,e=(a,b)=>{d||(d=!0,this._pendingSend&&this._pendingSend.callback===e&&(this._pendingSend=!1),c(a,b))};if(!b)return e(this._formatError("Empty message","EMESSAGE",!1,"API"));let f=this._isDestroyedMessage("send message");if(f)return e(this._formatError(f,"ECONNECTION",!1,"API"));if(this._maxAllowedSize&&a.size>this._maxAllowedSize)return void setImmediate(()=>{e(this._formatError("Message size larger than allowed "+this._maxAllowedSize,"EMESSAGE",!1,"MAIL FROM"))});let g={callback:e,stream:!1,onStreamError:a=>e(this._formatError(a,"ESTREAM",!1,"API"))};"function"==typeof b.on&&(g.stream=b,g.stream.on("error",g.onStreamError)),this._pendingSend=g;let h=Date.now();this._setEnvelope(a,(a,c)=>{if(a)return"function"==typeof b.destroy&&b.destroy(),e(a);let d=Date.now(),f=this._createSendStream((a,b)=>{if(a)return e(a);c.envelopeTime=d-h,c.messageTime=Date.now()-d,c.messageSize=f.outByteCount,c.response=b;let g=function(a,b){let c=(a||"").toString().trim(),d=c.match(a2);if(d)return d[1];let e=c.match(a3);if(e&&b){let a=function(a){let b=a.toLowerCase().replace(/\.$/,"").split("."),c=b.slice(-2).join(".");if("amazonaws.com"===c||"awsapps.com"===c)return b.slice(0,-2).find(a=>a4.test(a))}(b);if(a)return"<"+e[1].toLowerCase()+"@"+("us-east-1"===a?"email":a)+".amazonses.com>"}}(c.response,this.options.host);g&&(c.serverMessageId=g);let i=this._envelope?.rejectedErrors;return!c.rejectedErrors&&i&&i.length&&(c.rejectedErrors=i),e(null,c)});"function"==typeof b.pipe?b.pipe(f):(f.write(b),f.end())})}reset(a){let b=this._isDestroyedMessage("reset");if(b)return a(this._formatError(b,"ECONNECTION",!1,"API"));this._sendCommand("RSET"),this._responseActions.push(b=>"2"!==b.charAt(0)?a(this._formatError("Could not reset session state. response="+b,"EPROTOCOL",b,"RSET")):(this._envelope=!1,a(null,!0)))}_onConnect(){let a=this._socket;(this._clearPhase(),this.logger.info({tnx:"network",localAddress:a.localAddress,localPort:a.localPort,remoteAddress:a.remoteAddress,remotePort:a.remotePort},"%s established to %s:%s",this.secure?"Secure connection":"Connection",a.remoteAddress,a.remotePort),this._destroyed)?this.close():(this.stage="connected",a.removeListener("data",this._onSocketData),a.removeListener("timeout",this._onSocketTimeout),a.removeListener("close",this._onSocketClose),a.removeListener("end",this._onSocketEnd),a.removeListener("error",this._onConnectionSocketError),a.removeListener("error",this._onSocketError),a.on("error",this._onSocketError),a.on("data",this._onSocketData),a.once("close",this._onSocketClose),a.once("end",this._onSocketEnd),a.setTimeout(this.options.socketTimeout||6e5),a.on("timeout",this._onSocketTimeout),"function"==typeof a.setKeepAlive&&a.setKeepAlive(!0,3e4),"function"==typeof a.setNoDelay&&a.setNoDelay(!0),this._startPhase(this._remainingSetupTime(),a7("Greeting never received","GREETING_TIMEOUT")),this._responseActions.push(this._actionGreeting),a.resume())}_onServerClosing(a){if(this._destroyed)return;let b=this._pendingSend;this._responseActions=[],this.close(),b&&b.callback(this._pipelinedRefusal()||this._formatError("Server closed the connection","ECONNECTION",a,"CONN"))}_pipelinedRefusal(){let a=this._envelope;return a&&a.pipelined&&(a.mailError||!this._recipientQueue.length&&a.rejected.length)?this._envelopeError(""):null}_onData(a){if(this._destroyed||!a||!a.length)return;let b=this.options.maxResponseSize||1048576,c=a.toString("binary");if(!c.includes("\n"))return(this._remainder+=c,this._remainder.length>b)?this._onResponseTooLarge():void 0;let d=(this._remainder+c).split(/\r?\n/);this._remainder=d.pop();for(let a=0,c=d.length;a<c;a++)if(this._responsePartial?this._responseQueue[this._responseQueue.length-1]+="\n"+d[a]:this._responseQueue.push(d[a]),this._responsePartial=ba(d[a]),this._responsePartial&&this._responseQueue[this._responseQueue.length-1].length>b)return this._onResponseTooLarge();if(this._remainder.length>b)return this._onResponseTooLarge();this._responsePartial||this._processResponse()}_onResponseTooLarge(){this._remainder="",this._responseQueue=[],this._responsePartial=!1,this._onError(Error("Server response exceeds maximum allowed size"),"EPROTOCOL",!1,"CONN")}_onError(a,b,c,d){if(this._clearPhase(),this._destroyed)return;U(a=this._formatError(a,b,c,d))?this.logger.warn({tnx:"smtp",err:a},"%s",a.message):this.logger.error({tnx:"smtp",err:a},"%s",a.message);let e=this._pendingSend,f=e&&this._pipelinedRefusal()||a;this.emit("error",f),this.close(),e&&e.callback(f)}_formatError(a,b,c,d){let e;e=/Error\]$/i.test(Object.prototype.toString.call(a))?a:Error(a),b&&"Error"!==b&&e.code!==V&&(e.code&&e.code!==b&&!e.originalCode&&(e.originalCode=e.code),e.code=b),c&&(e.response=c,e.message+=": "+c);let f="string"==typeof c&&Number((c.match(/^\d+/)||[])[0])||!1;f&&(e.responseCode=f,e.permanent=f>=500&&f<600&&503!==f);return d&&(e.command=d),e}_onClose(){let a=!1;this._drainResponseQueue(),this._remainder&&this._remainder.trim()&&(this.lastServerResponse=a=a8(this._remainder.trim()),(this.options.debug||this.options.transactionLog)&&this.logger.debug({tnx:"server"},a)),this.logger.info({tnx:"network"},"Connection closed");let b=!!("string"==typeof a&&/^[45]\d{2}[ -]/.test(a))&&a;if(this.upgrading&&!this._destroyed)return this._onError(Error("Connection closed unexpectedly"),"ETLS",b,"CONN");if(!b&&this._responseActions[0]===this._actionGreeting&&this._connectCallback&&!this._destroyed){let a=this._connectCallback;this._connectCallback=!1;let b=this._formatError(Error("Connection closed unexpectedly"),"ECONNECTION",!1,"CONN");this.logger.warn({tnx:"network"},b.message),a(b),this.close();return}return b||"connected"!==this.stage||this._responseActions.length||this._pendingSend||this._destroyed||this._closing?b||this._responseActions[0]!==this.close&&!this._destroyed?this._onError(Error("Connection closed unexpectedly"),"ECONNECTION",b,"CONN"):void this._destroy():(this.logger.info({tnx:"network"},"Server closed the idle connection"),this._destroy())}_onEnd(){this._socket&&!this._socket.destroyed&&this._socket.end()}_onTimeout(){return this._onError(a7("Timeout","SOCKET_TIMEOUT"),"ETIMEDOUT",!1,"CONN")}_destroy(){this._destroyed||(this._destroyed=!0,this.destroyed=!0,this._clearPhase(),this.emit("end"))}_upgradeConnection(a){if(this._destroyed||this._closing)return;let b=this._remainder.length+this._responseQueue.reduce((a,b)=>a+b.length,0);b&&this.logger.warn({tnx:"smtp",discarded:b},"Discarded %s bytes received in plaintext after the STARTTLS response",b),this._plaintextEhlo=!1,this._remainder="",this._responseQueue=[],this._responsePartial=!1;let c=this._socket;c.removeListener("data",this._onSocketData),c.removeListener("timeout",this._onSocketTimeout),c.setTimeout(0);let d=Object.assign({socket:c,host:this.host},this.options.tls||{});this.servername&&!d.servername&&(d.servername=this.servername);let e=()=>{c.removeListener("close",this._onSocketClose),c.removeListener("end",this._onSocketEnd),c.removeListener("error",this._onSocketError),c.removeListener("error",this._onConnectionSocketError)};this.upgrading=!0,this._startPhase(this._remainingSetupTime(),a7("TLS handshake timed out","UPGRADE_TIMEOUT"));try{this._socket=aV.default.connect(d,()=>(this._clearPhase(),this.secure=!0,this.upgrading=!1,this._socket.on("data",this._onSocketData),e(),a(null,!0)))}catch(b){return this._clearPhase(),e(),a(b)}this._socket.on("error",this._onSocketError),this._socket.once("close",this._onSocketClose),this._socket.once("end",this._onSocketEnd),this._socket.setTimeout(this.options.socketTimeout||6e5),this._socket.on("timeout",this._onSocketTimeout),c.resume()}_drainResponseQueue(){for(;this._pendingSend&&!this._destroyed&&this._responseQueue.length&&!a9(this._responseQueue[0]);)this._processResponse()}_processResponse(){if(!this._responseQueue.length)return!1;let a=(this._responseQueue.shift()||"").toString();if(!a.trim())return void setImmediate(()=>this._processResponse());if(a9(a))return void this._responseQueue.unshift(a);let b=this.lastServerResponse=a8(a);(this.options.debug||this.options.transactionLog)&&this.logger.debug({tnx:"server"},b.replace(/\r?\n$/,""));let c=this._responseActions.shift(),d=/^421[ -]/.test(b);if("function"==typeof c){if(c.call(this,b),d)return this._onServerClosing(b);setImmediate(()=>this._processResponse())}else{if(!d||this._pendingSend||"connected"!==this.stage)return this._onError(Error("Unexpected Response"),"EPROTOCOL",b,"CONN");this.logger.info({tnx:"smtp"},"Server closed the idle connection: %s",b),this.close()}}_sendCommand(a,b){if(this._destroyed)return;let c=this._socket;if(c.destroyed)return this._pendingSend?this._onError(Error("Connection closed unexpectedly"),"ECONNECTION",!1,"CONN"):this.close();(this.options.debug||this.options.transactionLog)&&this.logger.debug({tnx:"client"},(b||a||"").toString().replace(/\r?\n$/,"")),c.write(Buffer.from(a+"\r\n","utf-8"))}_setEnvelope(a,b){let c=[],d=!1;if(this._envelope=a||{},this._envelope.from=(this._envelope.from&&this._envelope.from.address||this._envelope.from||"").toString().trim(),this._envelope.to=[].concat(this._envelope.to||[]).map(a=>(a&&a.address||a||"").toString().trim()),!this._envelope.to.length)return b(this._formatError("No recipients defined","EENVELOPE",!1,"API"));if(this._envelope.from&&/[\r\n<>]/.test(this._envelope.from))return b(this._formatError("Invalid sender "+JSON.stringify(this._envelope.from),"EENVELOPE",!1,"API"));/[\x80-\uFFFF]/.test(this._envelope.from)&&(d=!0);for(let a=0,c=this._envelope.to.length;a<c;a++){if(!this._envelope.to[a]||/[\r\n<>]/.test(this._envelope.to[a]))return b(this._formatError("Invalid recipient "+JSON.stringify(this._envelope.to[a]),"EENVELOPE",!1,"API"));/[\x80-\uFFFF]/.test(this._envelope.to[a])&&(d=!0)}if(this._envelope.rcptQueue=[].concat(this._envelope.to||[]),this._envelope.rejected=[],this._envelope.rejectedErrors=[],this._envelope.accepted=[],this._envelope.dsn)try{this._envelope.dsn=this._setDsnEnvelope(this._envelope.dsn)}catch(a){return b(this._formatError("Invalid DSN "+a.message,"EENVELOPE",!1,"API"))}if(this._envelope.requireTLSExtensionEnabled){if(!this.secure)return b(this._formatError("REQUIRETLS can only be used over TLS connections (RFC 8689)","EREQUIRETLS",!1,"MAIL FROM"));if(!this._supportedExtensions.includes("REQUIRETLS"))return b(this._formatError("Server does not support REQUIRETLS extension (RFC 8689)","EREQUIRETLS",!1,"MAIL FROM"))}if(this._envelope.pipelined=this._supportedExtensions.includes("PIPELINING"),this._responseActions.push(a=>{this._actionMAIL(a,b)}),d&&this._supportedExtensions.includes("SMTPUTF8")&&(c.push("SMTPUTF8"),this._usingSmtpUtf8=!0),this._envelope.use8BitMime&&this._supportedExtensions.includes("8BITMIME")&&(c.push("BODY=8BITMIME"),this._using8BitMime=!0),this._envelope.size&&this._supportedExtensions.includes("SIZE")){let a=Number(this._envelope.size)||0;a>0&&c.push("SIZE="+a)}this._envelope.dsn&&this._supportedExtensions.includes("DSN")&&(this._envelope.dsn.ret&&c.push("RET="+am(this._envelope.dsn.ret)),this._envelope.dsn.envid&&c.push("ENVID="+am(this._envelope.dsn.envid))),this._envelope.requireTLSExtensionEnabled&&c.push("REQUIRETLS");let e="MAIL FROM:<"+this._envelope.from+">"+(c.length?" "+c.join(" "):"");if(this._recipientQueue=[],!this._envelope.pipelined)return void this._sendCommand(e);let f=this._socket;for(f.cork(),this._sendCommand(e);this._envelope.rcptQueue.length;)this._sendRcpt(this._envelope.rcptQueue.shift(),b);this._responseActions.push(a=>{this._actionDATA(a,b)}),this._sendCommand("DATA"),f.uncork()}_sendRcpt(a,b){this._recipientQueue.push(a),this._responseActions.push(a=>{this._actionRCPT(a,b)}),this._sendCommand("RCPT TO:<"+a+">"+this._getDsnRcptToArgs())}_setDsnEnvelope(a){let b=(a.ret||a.return||"").toString().toUpperCase()||null;if(b)switch(b){case"HDRS":case"HEADERS":b="HDRS";break;case"FULL":case"BODY":b="FULL"}if(b&&!["FULL","HDRS"].includes(b))throw Error("ret: "+JSON.stringify(b));let c=(a.envid||a.id||"").toString()||null,d=a.notify||null;if(d){"string"==typeof d&&(d=d.split(","));let a=["NEVER","SUCCESS","FAILURE","DELAY"];if((d=d.map(a=>a.trim().toUpperCase())).filter(b=>!a.includes(b)).length||d.length>1&&d.includes("NEVER"))throw Error("notify: "+JSON.stringify(d.join(",")));d=d.join(",")}let e=(a.recipient||a.orcpt||"").toString()||null;return e&&0>e.indexOf(";")&&(e="rfc822;"+e),{ret:b,envid:c,notify:d,orcpt:e}}_getDsnRcptToArgs(){let a=this._envelope,b=[];return a.dsn&&this._supportedExtensions.includes("DSN")&&(a.dsn.notify&&b.push("NOTIFY="+am(a.dsn.notify)),a.dsn.orcpt&&b.push("ORCPT="+am(a.dsn.orcpt))),b.length?" "+b.join(" "):""}_createSendStream(a){let b=this._envelope,c=new a1;if(this.options.lmtp?b.accepted.forEach((c,d)=>{let e=d===b.accepted.length-1;this._responseActions.push(b=>{this._actionLMTPStream(c,e,b,a)})}):this._responseActions.push(b=>{this._actionSMTPStream(b,a)}),this._currentDataStream=c,c.pipe(this._socket,{end:!1}),this.options.debug){let a=new F.PassThrough;a.on("readable",()=>{let b;for(;b=a.read();)this.logger.debug({tnx:"message"},b.toString("binary").replace(/\r?\n$/,""))}),c.pipe(a)}return c.once("end",()=>{this._currentDataStream===c&&(this._currentDataStream=!1),this.logger.info({tnx:"message",inByteCount:c.inByteCount,outByteCount:c.outByteCount},"<%s bytes encoded mime message (source size %s bytes)>",c.outByteCount,c.inByteCount)}),c}_actionGreeting(a){(this._clearPhase(),"220"!==a.substr(0,3))?this._onError(Error("Invalid greeting. response="+a),"EPROTOCOL",a,"CONN"):this.options.lmtp?(this._responseActions.push(this._actionLHLO),this._sendCommand("LHLO "+this.name)):(this._responseActions.push(this._actionEHLO),this._sendCommand("EHLO "+this.name))}_actionLHLO(a){"2"!==a.charAt(0)?this._onError(Error("Invalid LHLO. response="+a),"EPROTOCOL",a,"LHLO"):this._actionEHLO(a)}_actionEHLO(a){if("421"===a.substr(0,3))return void this._onError(Error("Server terminates connection. response="+a),"ECONNECTION",a,"EHLO");if("2"!==a.charAt(0))return this.options.requireTLS?void this._onError(Error("EHLO failed but HELO does not support required STARTTLS. response="+a),"ECONNECTION",a,"EHLO"):(this._responseActions.push(this._actionHELO),void this._sendCommand("HELO "+this.name));if(!this.secure&&!this.options.ignoreTLS&&(/[ -]STARTTLS\b/im.test(a)||this.options.requireTLS)){this._plaintextEhlo=a,this._sendCommand("STARTTLS"),this._responseActions.push(this._actionSTARTTLS);return}this._parseEhloExtensions(a),this.emit("connect")}_parseEhloExtensions(a){let b;this._ehloLines=a.split(/\r?\n/).map(a=>a.replace(/^\d+[ -]/,"").trim()).filter(a=>a).slice(1),/[ -]SMTPUTF8\b/im.test(a)&&this._supportedExtensions.push("SMTPUTF8"),/[ -]DSN\b/im.test(a)&&this._supportedExtensions.push("DSN"),/[ -]8BITMIME\b/im.test(a)&&this._supportedExtensions.push("8BITMIME"),/[ -]REQUIRETLS\b/im.test(a)&&this._supportedExtensions.push("REQUIRETLS"),/[ -]PIPELINING\b/im.test(a)&&this._supportedExtensions.push("PIPELINING"),/[ -]AUTH\b/i.test(a)&&(this.allowsAuth=!0);let c=new Set;for(let a of this._ehloLines){let b=/^AUTH[\s=](.*)/i.exec(a);if(b)for(let a of b[1].split(/[\s=]+/))c.add(a.toUpperCase())}for(let a of["PLAIN","LOGIN","CRAM-MD5","XOAUTH2"])c.has(a)&&this._supportedAuth.push(a);(b=a.match(/[ -]SIZE(?:[ \t]+(\d+))?/im))&&(this._supportedExtensions.push("SIZE"),this._maxAllowedSize=Number(b[1])||0)}_actionHELO(a){"2"!==a.charAt(0)?this._onError(Error("Invalid HELO. response="+a),"EPROTOCOL",a,"HELO"):(this.allowsAuth=!0,this.emit("connect"))}_actionSTARTTLS(a){if("2"!==a.charAt(0)){if(this.options.opportunisticTLS){this.logger.info({tnx:"smtp"},"Failed STARTTLS upgrade, continuing unencrypted"),this._plaintextEhlo&&(this._parseEhloExtensions(this._plaintextEhlo),this._plaintextEhlo=!1,this.allowsAuth=!1,this._supportedAuth=[]),this.emit("connect");return}this._onError(Error("Error upgrading connection with STARTTLS"),"ETLS",a,"STARTTLS");return}this._upgradeConnection((a,b)=>{a?this._onError(Error("Error initiating TLS - "+(a.message||a)),"ETLS",!1,"STARTTLS"):(this.logger.info({tnx:"smtp"},"Connection upgraded with STARTTLS"),b?this.options.lmtp?(this._responseActions.push(this._actionLHLO),this._sendCommand("LHLO "+this.name)):(this._responseActions.push(this._actionEHLO),this._sendCommand("EHLO "+this.name)):this.emit("connect"))})}_actionAUTH_LOGIN_USER(a,b){/^334[ -]/.test(a)?(this._responseActions.push(a=>{this._actionAUTH_LOGIN_PASS(a,b)}),this._sendCommand(Buffer.from(this._auth.credentials.user+"","utf-8").toString("base64"))):b(this._formatError('Invalid login sequence while waiting for "334 VXNlcm5hbWU6"',"EAUTH",a,"AUTH LOGIN"))}_actionAUTH_CRAM_MD5(a,b){let c=a.match(/^334\s+(.+)$/);if(!c)return b(this._formatError("Invalid login sequence while waiting for server challenge string","EAUTH",a,"AUTH CRAM-MD5"));let d=Buffer.from(c[1],"base64").toString("ascii"),e=aq.default.createHmac("md5",this._auth.credentials.pass);e.update(d);let f=this._auth.credentials.user+" "+e.digest("hex");this._responseActions.push(a=>{this._actionAUTH_CRAM_MD5_PASS(a,b)}),this._sendCommand(Buffer.from(f).toString("base64"),Buffer.from(this._auth.credentials.user+" /* secret */").toString("base64"))}_actionAUTH_CRAM_MD5_PASS(a,b){if(!a.match(/^235\s+/))return b(this._formatError('Invalid login sequence while waiting for "235"',"EAUTH",a,"AUTH CRAM-MD5"));this.logger.info({tnx:"smtp",username:this._auth.user,action:"authenticated",method:this._authMethod},"User %s authenticated",JSON.stringify(this._auth.user)),this.authenticated=!0,b(null,!0)}_actionAUTH_LOGIN_PASS(a,b){if(!/^334[ -]/.test(a))return b(this._formatError('Invalid login sequence while waiting for "334 UGFzc3dvcmQ6"',"EAUTH",a,"AUTH LOGIN"));this._responseActions.push(a=>{this._actionAUTHComplete(a,b)}),this._sendCommand(Buffer.from((this._auth.credentials.pass||"").toString(),"utf-8").toString("base64"),Buffer.from("/* secret */","utf-8").toString("base64"))}_actionAUTHComplete(a,b,c){if(c||"function"!=typeof b||(c=b,b=!1),"334"===a.substr(0,3)){this._responseActions.push(a=>{b||"XOAUTH2"!==this._authMethod?this._actionAUTHComplete(a,!0,c):setImmediate(()=>this._handleXOauth2Token(!0,c))}),this._sendCommand("");return}if("2"!==a.charAt(0))return this.logger.info({tnx:"smtp",username:this._auth.user,action:"authfail",method:this._authMethod},"User %s failed to authenticate",JSON.stringify(this._auth.user)),c(this._formatError("Invalid login","EAUTH",a,"AUTH "+this._authMethod));this.logger.info({tnx:"smtp",username:this._auth.user,action:"authenticated",method:this._authMethod},"User %s authenticated",JSON.stringify(this._auth.user)),this.authenticated=!0,c(null,!0)}_actionMAIL(a,b){let c=this._envelope;if(2!==Number(a.charAt(0))){let b=this._usingSmtpUtf8&&/^550 /.test(a)&&/[\x80-\uFFFF]/.test(c.from)?"Internationalized mailbox name not allowed":"Mail command failed";c.mailError=this._formatError(b,"EENVELOPE",a,"MAIL FROM")}this._advanceEnvelope(a,b)}_actionRCPT(a,b){let c,d=this._envelope,e=this._recipientQueue.shift();if(2!==Number(a.charAt(0))){let b=this._usingSmtpUtf8&&/^553 /.test(a)&&/[\x80-\uFFFF]/.test(e)?"Internationalized mailbox name not allowed":"Recipient command failed";d.rejected.push(e),(c=this._formatError(b,"EENVELOPE",a,"RCPT TO")).recipient=e,d.rejectedErrors.push(c)}else d.accepted.push(e);this._advanceEnvelope(a,b)}_advanceEnvelope(a,b){let c=this._envelope;if(c.pipelined)return;if(c.mailError)return b(c.mailError);if(c.rcptQueue.length)return this._sendRcpt(c.rcptQueue.shift(),b);if(this._recipientQueue.length)return;let d=this._envelopeError(a);if(d)return b(d);this._responseActions.push(a=>{this._actionDATA(a,b)}),this._sendCommand("DATA")}_envelopeError(a){let b=this._envelope;if(b.mailError)return b.mailError;if(b.accepted.length)return null;let c=b.rejectedErrors.find(a=>a.responseCode&&a.responseCode<500),d=b.rejectedErrors[b.rejectedErrors.length-1],e=c?.response??(b.pipelined&&d?d.response:a),f=this._formatError("Can't send mail - all recipients were rejected","EENVELOPE",e,"RCPT TO");return f.rejected=b.rejected,f.rejectedErrors=b.rejectedErrors,f}_actionDATA(a,b){let c=this._envelope;if(c.pipelined){let d=this._envelopeError(a);if(d)return/^3/.test(a)?c.mailError?(this.close(),b(d)):(this._responseActions.push(()=>b(d)),void this._sendCommand(".")):b(d)}if(!/^[23]/.test(a))return b(this._formatError("Data command failed","EENVELOPE",a,"DATA"));let d={accepted:c.accepted,rejected:c.rejected};this._ehloLines&&this._ehloLines.length&&(d.ehlo=this._ehloLines),c.rejectedErrors.length&&(d.rejectedErrors=c.rejectedErrors),b(null,d)}_actionSMTPStream(a,b){return 2!==Number(a.charAt(0))?b(this._formatError("Message failed","EMESSAGE",a,"DATA")):b(null,a)}_actionLMTPStream(a,b,c,d){let e,f=this._envelope;if(2!==Number(c.charAt(0))){(e=this._formatError("Message failed for recipient "+a,"EMESSAGE",c,"DATA")).recipient=a,f.rejected.push(a),f.rejectedErrors.push(e);for(let b=0,c=f.accepted.length;b<c;b++)f.accepted[b]===a&&f.accepted.splice(b,1)}if(b)return d(null,c)}_handleXOauth2Token(a,b){this._auth.oauth2.getToken(a,(c,d)=>{if(c)return this.logger.info({tnx:"smtp",username:this._auth.user,action:"authfail",method:this._authMethod},"User %s failed to authenticate",JSON.stringify(this._auth.user)),b(this._formatError(c,"EAUTH",!1,"AUTH XOAUTH2"));this._responseActions.push(c=>{this._actionAUTHComplete(c,a,b)}),this._sendCommand("AUTH XOAUTH2 "+this._auth.oauth2.buildXOAuth2Token(d),"AUTH XOAUTH2 "+this._auth.oauth2.buildXOAuth2Token("/* secret */"))})}_isDestroyedMessage(a){if(this._destroyed)return"Cannot "+a+" - smtp connection is already destroyed.";if(this._socket){if(this._socket.destroyed)return"Cannot "+a+" - smtp connection socket is already destroyed.";if(!this._socket.writable)return"Cannot "+a+" - smtp connection socket is already half-closed."}}_getHostname(){let a;try{a=ac.default.hostname()||""}catch(b){a="localhost"}return(!a||0>a.indexOf("."))&&(a="[127.0.0.1]"),a.match(/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/)&&(a="["+a+"]"),a}}var bc=F;class bd extends bc.Stream{constructor(a,b){if(super(),this.options=a||{},this.configError=!1,a&&a.serviceClient){if(!a.privateKey||!a.user){let a=Error('Options "privateKey" and "user" are required for service account!');a.code=Q,this.configError=a}let b=Math.min(Math.max(Number(this.options.serviceRequestTimeout)||0,0),3600);this.options.serviceRequestTimeout=b||300}if(this.logger=aj({logger:b},{component:this.options.component||"OAuth2"}),this.provisionCallback="function"==typeof this.options.provisionCallback&&this.options.provisionCallback,this.options.accessUrl=this.options.accessUrl||"https://accounts.google.com/o/oauth2/token",this.options.customHeaders=this.options.customHeaders||{},this.options.customParams=this.options.customParams||{},this.accessToken=this.options.accessToken||!1,this.options.expires&&Number(this.options.expires))this.expires=this.options.expires;else{let a=Math.max(Number(this.options.timeout)||0,0);this.expires=a&&Date.now()+1e3*a||0}this.renewing=!1,this.renewalQueue=[]}getToken(a,b){if(this.configError)return b(this.configError);if(!a&&this.accessToken&&(!this.expires||this.expires>Date.now()))return this.logger.debug({tnx:"OAUTH2",user:this.options.user,action:"reuse"},"Reusing existing access token for %s",this.options.user),b(null,this.accessToken);if(!this.provisionCallback&&!this.options.refreshToken&&!this.options.serviceClient){if(this.accessToken)return this.logger.debug({tnx:"OAUTH2",user:this.options.user,action:"reuse"},"Reusing existing access token (no refresh capability) for %s",this.options.user),b(null,this.accessToken);this.logger.error({tnx:"OAUTH2",user:this.options.user,action:"renew"},"Cannot renew access token for %s: No refresh mechanism available",this.options.user);let a=Error("Can't create new access token for user");return a.code=Q,b(a)}if(this.renewing)return void this.renewalQueue.push({renew:a,callback:b});this.renewing=!0;let c=(a,c)=>{this.renewalQueue.forEach(b=>b.callback(a,c)),this.renewalQueue=[],this.renewing=!1,a?this.logger.error({err:a,tnx:"OAUTH2",user:this.options.user,action:"renew"},"Failed generating new Access Token for %s",this.options.user):this.logger.info({tnx:"OAUTH2",user:this.options.user,action:"renew"},"Generated new Access Token for %s",this.options.user),b(a,c)};this.provisionCallback?this.provisionCallback(this.options.user,!!a,(a,b,d)=>{!a&&b&&(this.accessToken=b,this.expires=d||0),c(a,b)}):this.generateToken(c)}updateToken(a,b){this.accessToken=a,b=Math.max(Number(b)||0,0),this.expires=b&&Date.now()+1e3*b||0,this.emit("token",{user:this.options.user,accessToken:a||"",expires:this.expires})}generateToken(a){let b,c;if(this.options.serviceClient){let d,e=Math.floor(Date.now()/1e3),f={iss:this.options.serviceClient,scope:this.options.scope||"https://mail.google.com/",sub:this.options.user,aud:this.options.accessUrl,iat:e,exp:e+this.options.serviceRequestTimeout};try{d=this.jwtSignRS256(f)}catch(c){let b=Error("Can't generate token. Check your auth options");return b.code=Q,a(b)}b={grant_type:"urn:ietf:params:oauth:grant-type:jwt-bearer",assertion:d},c={grant_type:"urn:ietf:params:oauth:grant-type:jwt-bearer",assertion:f}}else{if(!this.options.refreshToken){let b=Error("Can't create new access token for user");return b.code=Q,a(b)}b={client_id:this.options.clientId||"",client_secret:this.options.clientSecret||"",refresh_token:this.options.refreshToken,grant_type:"refresh_token"},c={client_id:this.options.clientId||"",client_secret:(this.options.clientSecret||"").substr(0,6)+"...",refresh_token:(this.options.refreshToken||"").substr(0,6)+"...",grant_type:"refresh_token"}}let d=this.options.customParams||{};for(let a of(Object.assign(b,d),Object.keys(d))){let b=d[a];c[a]=(null==b?"":String(b)).substr(0,6)+"..."}this.logger.debug({tnx:"OAUTH2",user:this.options.user,action:"generate"},"Requesting token using: %s",JSON.stringify(c)),this.postRequest(this.options.accessUrl,b,this.options,(b,c)=>{let d;if(b)return a(b);try{d=JSON.parse(c.toString())}catch(b){return a(b)}if(!d||"object"!=typeof d){this.logger.debug({tnx:"OAUTH2",user:this.options.user,action:"post"},"Response: %s",(c||"").toString());let b=Error("Invalid authentication response");return b.code=Q,a(b)}let e=Object.assign({},d);if(e.access_token&&(e.access_token=(e.access_token||"").toString().substr(0,6)+"..."),this.logger.debug({tnx:"OAUTH2",user:this.options.user,action:"post"},"Response: %s",JSON.stringify(e)),d.error){let b=d.error;d.error_description&&(b+=": "+d.error_description),d.error_uri&&(b+=" ("+d.error_uri+")");let c=Error(b);return c.code=Q,a(c)}if(d.access_token)return this.updateToken(d.access_token,d.expires_in),a(null,this.accessToken);let f=Error("No access token");return f.code=Q,a(f)})}buildXOAuth2Token(a){let b=["user="+(this.options.user||""),"auth=Bearer "+(a||this.accessToken),"",""];return Buffer.from(b.join("\x01"),"utf-8").toString("base64")}postRequest(a,b,c,d){let e=!1,f=[],g=0,h={method:"post",headers:c.customHeaders,body:b,allowErrorResponse:!0,timeout:c.requestTimeout};/^https:/i.test(a)&&(h.tls=Object.assign({rejectUnauthorized:!0},c.tls||{}));let i=aa(a,h);i.on("readable",()=>{let a;for(;null!==(a=i.read());)f.push(a),g+=a.length}),i.once("error",a=>{if(!e)return e=!0,d(a)}),i.once("end",()=>{if(!e)return e=!0,d(null,Buffer.concat(f,g))})}toBase64URL(a){return"string"==typeof a&&(a=Buffer.from(a)),a.toString("base64").replace(/[=]+/g,"").replace(/\+/g,"-").replace(/\//g,"_")}jwtSignRS256(a){let b=['{"alg":"RS256","typ":"JWT"}',JSON.stringify(a)].map(a=>this.toBase64URL(a)).join("."),c=aq.default.createSign("RSA-SHA256").update(b).sign(this.options.privateKey);return b+"."+this.toBase64URL(c)}}var be=c;class bf extends be.EventEmitter{constructor(a){if(super(),this.pool=a,this.options=a.options,this.logger=this.pool.logger,this.options.auth)switch((this.options.auth.type||"").toString().toUpperCase()){case"OAUTH2":{let a=new bd(this.options.auth,this.logger);a.provisionCallback=this.pool.mailer&&this.pool.mailer.get("oauth2_provision_cb")||a.provisionCallback,this.auth={type:"OAUTH2",user:this.options.auth.user,oauth2:a,method:"XOAUTH2"},a.on("token",a=>this.pool.mailer.emit("token",a)),a.on("error",a=>this._fail(a));break}default:if(!this.options.auth.user&&!this.options.auth.pass)break;this.auth={type:(this.options.auth.type||"").toString().toUpperCase()||"LOGIN",user:this.options.auth.user,credentials:{user:this.options.auth.user||"",pass:this.options.auth.pass,options:this.options.auth.options},method:(this.options.auth.method||"").trim().toUpperCase()||this.options.authMethod||!1}}this._connection=!1,this._connected=!1,this._closed=!1,this.messages=0,this.available=!0,this._failed=!1,this._sending=!1,this._idleTimer=!1}_fail(a){this._failed||(this._failed=!0,this.emit("error",a))}connect(a){let b=Date.now();this.pool.getSocket(Object.assign({},this.options,{connectStartedAt:b}),(c,d)=>{if(this._closed){d&&d.connection?.destroy();return}if(c)return this._fail(c),a(c);let e=!1,f=this.options;d&&d.connection&&(this.logger.info({tnx:"proxy",remoteAddress:d.connection.remoteAddress,remotePort:d.connection.remotePort,destHost:f.host||"",destPort:f.port||"",action:"connected"},"Using proxied socket from %s:%s to %s:%s",d.connection.remoteAddress,d.connection.remotePort,f.host||"",f.port||""),f=Object.assign(al(!1,f),d)),this.connection=new bb(f),this.connection._connectStartedAt=b,this.connection.on("error",b=>this._closed||this._sending?void 0:this._connected&&U(b)?void this.logger.info({tnx:"pool",cid:this.id},"Connection #%s was closed by the server: %s",this.id,b.message):(this._fail(b),e||this._closed)?void 0:(e=!0,a(b))),this.connection.once("end",()=>{this.close(),e=!0}),this.connection.connect(b=>{if(!e&&!this._closed){if(b){e=!0;return}if(!this.auth||!this.connection.allowsAuth&&!f.forceAuth)return e=!0,this._connected=!0,a(null,!0);this.connection.login(this.auth,b=>{if(!e&&!this._closed){if(e=!0,b)return this.connection.close(),this._fail(b),a(b);this._connected=!0,a(null,!0)}})}})})}send(a,b){if(this._closed)return;if(!this._connected)return this.connect(c=>c?b(c):this.send(a,b));let c=a.message.getEnvelope(),d=a.message.messageId(),e=[].concat(c.to||[]);e.length>3&&e.push("...and "+e.splice(2).length+" more"),this.logger.info({tnx:"send",messageId:d,cid:this.id},"Sending message %s using #%s to <%s>",d,this.id,e.join(", ")),a.data.dsn&&(c.dsn=a.data.dsn),a.data.requireTLSExtensionEnabled&&(c.requireTLSExtensionEnabled=a.data.requireTLSExtensionEnabled),this._sending=!0;let f=this.messages>0,g=a.message.createReadStream();this.connection.send(c,g,(e,h)=>{if(!a.data.signal?.aborted){if(this._sending=!1,this.messages++,e){if(f&&!1===g.readableDidRead&&U(e)){this.logger.info({tnx:"pool",cid:this.id,messageId:d},"Connection #%s was closed by the server before message %s was sent: %s",this.id,d,e.message),this.connection.close();return}return"EENVELOPE"!==e.code&&"EMESSAGE"!==e.code||421===e.responseCode||this.connection._destroyed?(this.connection.close(),this._fail(e)):this.connection.reset(a=>{a?this.connection.close():this._release()}),b(e)}h.envelope={from:c.from,to:c.to},h.messageId=d,setImmediate(()=>this._release()),b(null,h)}})}_release(){if(!this._closed){if(this.messages>=this.options.maxMessages){let a=Error("Resource exhausted");a.code=R,this.connection.close(),this._fail(a);return}this.pool._checkRateLimit(()=>{this._closed||(this.available=!0,this._startIdleTimer(),this.emit("available"))})}}_startIdleTimer(){if(this.options.idleTimeout&&!(this.options.idleTimeout<0)){if(this._idleTimer&&"function"==typeof this._idleTimer.refresh)return void this._idleTimer.refresh();clearTimeout(this._idleTimer),this._idleTimer=setTimeout(()=>{this.available&&(this.logger.debug({tnx:"pool",cid:this.id},"Closing connection #%s after it was idle for %sms",this.id,this.options.idleTimeout),this.available=!1,this.connection.quit())},this.options.idleTimeout),"function"==typeof this._idleTimer.unref&&this._idleTimer.unref()}}_stopIdleTimer(){clearTimeout(this._idleTimer),this._idleTimer=!1}close(){this._closed||(this._closed=!0,this.available=!1,this._connected=!1,this._stopIdleTimer(),this.auth&&this.auth.oauth2&&this.auth.oauth2.removeAllListeners(),this.connection&&this.connection.close(),this.emit("close"))}}let bg={126:{description:"126 Mail (NetEase)",host:"smtp.126.com",port:465,secure:!0},163:{description:"163 Mail (NetEase)",host:"smtp.163.com",port:465,secure:!0},"1und1":{description:"1&1 Mail (German hosting provider)",host:"smtp.1und1.de",port:465,secure:!0,authMethod:"LOGIN"},Aliyun:{description:"Alibaba Cloud Mail",domains:["aliyun.com"],host:"smtp.aliyun.com",port:465,secure:!0},AliyunQiye:{description:"Alibaba Cloud Enterprise Mail",host:"smtp.qiye.aliyun.com",port:465,secure:!0},AOL:{description:"AOL Mail",domains:["aol.com"],host:"smtp.aol.com",port:587},Aruba:{description:"Aruba PEC (Italian email provider)",domains:["aruba.it","pec.aruba.it"],aliases:["Aruba PEC"],host:"smtps.aruba.it",port:465,secure:!0,authMethod:"LOGIN"},Bluewin:{description:"Bluewin (Swiss email provider)",host:"smtpauths.bluewin.ch",domains:["bluewin.ch"],port:465},BOL:{description:"BOL Mail (Brazilian provider)",domains:["bol.com.br"],host:"smtps.bol.com.br",port:587,requireTLS:!0},Bulko:{description:"Bulko SMTP relay",host:"smtp.bulko.io",port:587,requireTLS:!0},Coss:{description:"coss.com",host:"smtp.coss.com",port:465,secure:!0},DebugMail:{description:"DebugMail (email testing service)",host:"debugmail.io",port:25},Disroot:{description:"Disroot (privacy-focused provider)",domains:["disroot.org"],host:"disroot.org",port:587,secure:!1,authMethod:"LOGIN"},DynectEmail:{description:"Dyn Email Delivery",aliases:["Dynect"],host:"smtp.dynect.net",port:25},ElasticEmail:{description:"Elastic Email",aliases:["Elastic Email"],host:"smtp.elasticemail.com",port:465,secure:!0},Ethereal:{description:"Ethereal Email (email testing service)",aliases:["ethereal.email"],host:"smtp.ethereal.email",port:587},eusend:{description:"eusend",host:"smtp.eusend.dev",port:465,secure:!0},FastMail:{description:"FastMail",domains:["fastmail.com","fastmail.fm"],host:"smtp.fastmail.com",port:465,secure:!0},"Feishu Mail":{description:"Feishu Mail (Lark)",aliases:["Feishu","FeishuMail"],domains:["www.feishu.cn"],host:"smtp.feishu.cn",port:465,secure:!0},"Forward Email":{description:"Forward Email (email forwarding service)",aliases:["FE","ForwardEmail"],domains:["forwardemail.net"],host:"smtp.forwardemail.net",port:465,secure:!0},GandiMail:{description:"Gandi Mail",aliases:["Gandi","Gandi Mail"],host:"mail.gandi.net",port:587},Gmail:{description:"Gmail",aliases:["Google Mail"],domains:["gmail.com","googlemail.com"],host:"smtp.gmail.com",port:465,secure:!0},GmailWorkspace:{description:"Gmail Workspace",aliases:["Google Workspace Mail"],host:"smtp-relay.gmail.com",port:465,secure:!0},GMX:{description:"GMX Mail",domains:["gmx.com","gmx.net","gmx.de"],host:"mail.gmx.com",port:587},Godaddy:{description:"GoDaddy Email (US)",host:"smtpout.secureserver.net",port:465,secure:!0},GodaddyAsia:{description:"GoDaddy Email (Asia)",host:"smtpout.asia.secureserver.net",port:465,secure:!0},GodaddyEurope:{description:"GoDaddy Email (Europe)",host:"smtpout.europe.secureserver.net",port:465,secure:!0},Groundmail:{description:"Groundmail",host:"smtp.groundmail.dev",port:587,secure:!1,requireTLS:!0},"hot.ee":{description:"Hot.ee (Estonian email provider)",host:"mail.hot.ee"},Hotmail:{description:"Outlook.com / Hotmail",aliases:["Outlook","Outlook.com","Hotmail.com"],domains:["hotmail.com","outlook.com"],host:"smtp-mail.outlook.com",port:587},iCloud:{description:"iCloud Mail",aliases:["Me","Mac"],domains:["icloud.com","me.com","mac.com"],host:"smtp.mail.me.com",port:587},Infomaniak:{description:"Infomaniak Mail (Swiss hosting provider)",host:"mail.infomaniak.com",domains:["ik.me","ikmail.com","etik.com"],port:587},KolabNow:{description:"KolabNow (secure email service)",domains:["kolabnow.com"],aliases:["Kolab"],host:"smtp.kolabnow.com",port:465,secure:!0,authMethod:"LOGIN"},Loopia:{description:"Loopia (Swedish hosting provider)",host:"mailcluster.loopia.se",port:465},Loops:{description:"Loops",host:"smtp.loops.so",port:587},"mail.ee":{description:"Mail.ee (Estonian email provider)",host:"smtp.mail.ee"},"Mail.ru":{description:"Mail.ru",host:"smtp.mail.ru",port:465,secure:!0},"Mailcatch.app":{description:"Mailcatch (email testing service)",host:"sandbox-smtp.mailcatch.app",port:2525},Maildev:{description:"MailDev (local email testing)",port:1025,ignoreTLS:!0},MailerSend:{description:"MailerSend",host:"smtp.mailersend.net",port:587},Mailgun:{description:"Mailgun",host:"smtp.mailgun.org",port:465,secure:!0},Mailjet:{description:"Mailjet",host:"in.mailjet.com",port:587},Mailosaur:{description:"Mailosaur (email testing service)",host:"mailosaur.io",port:25},MailSenpai:{description:"MailSenpai (SMTP Senpai, EU)",host:"relay.mailsenpai.com",port:2525,secure:!1},Mailtrap:{description:"Mailtrap",host:"live.smtp.mailtrap.io",port:587},Mandrill:{description:"Mandrill (by Mailchimp)",host:"smtp.mandrillapp.com",port:587},Naver:{description:"Naver Mail (Korean email provider)",host:"smtp.naver.com",port:587},OhMySMTP:{description:"OhMySMTP (email delivery service)",host:"smtp.ohmysmtp.com",port:587,secure:!1},One:{description:"One.com Email",host:"send.one.com",port:465,secure:!0},Outlook365:{description:"Microsoft 365 / Office 365",host:"smtp.office365.com",port:587,secure:!1},Oveyon:{description:"Oveyon",host:"smtp.oveyon.com",port:587,secure:!1,requireTLS:!0},Postmark:{description:"Postmark",aliases:["PostmarkApp"],host:"smtp.postmarkapp.com",port:2525},Proton:{description:"Proton Mail",aliases:["ProtonMail","Proton.me","Protonmail.com","Protonmail.ch"],domains:["proton.me","protonmail.com","pm.me","protonmail.ch"],host:"smtp.protonmail.ch",port:587,requireTLS:!0},"qiye.aliyun":{description:"Alibaba Mail Enterprise Edition",host:"smtp.mxhichina.com",port:"465",secure:!0},QQ:{description:"QQ Mail",domains:["qq.com"],host:"smtp.qq.com",port:465,secure:!0},QQex:{description:"QQ Enterprise Mail",aliases:["QQ Enterprise"],domains:["exmail.qq.com"],host:"smtp.exmail.qq.com",port:465,secure:!0},Rasket:{description:"Rasket",host:"smtp.rasket.com",port:465,secure:!0},Resend:{description:"Resend",host:"smtp.resend.com",port:465,secure:!0},Runbox:{description:"Runbox (Norwegian email provider)",domains:["runbox.com"],host:"smtp.runbox.com",port:465,secure:!0},SendCloud:{description:"SendCloud (Chinese email delivery)",host:"smtp.sendcloud.net",port:2525},SendGrid:{description:"SendGrid",host:"smtp.sendgrid.net",port:587},SendinBlue:{description:"Brevo (formerly Sendinblue)",aliases:["Brevo"],host:"smtp-relay.brevo.com",port:587},Sendora:{description:"Sendora",host:"smtp.sendora.se",port:465,secure:!0},SendPulse:{description:"SendPulse",host:"smtp-pulse.com",port:465,secure:!0},SES:{description:"AWS SES US East (N. Virginia)",host:"email-smtp.us-east-1.amazonaws.com",port:465,secure:!0},"SES-AP-NORTHEAST-1":{description:"AWS SES Asia Pacific (Tokyo)",host:"email-smtp.ap-northeast-1.amazonaws.com",port:465,secure:!0},"SES-AP-NORTHEAST-2":{description:"AWS SES Asia Pacific (Seoul)",host:"email-smtp.ap-northeast-2.amazonaws.com",port:465,secure:!0},"SES-AP-NORTHEAST-3":{description:"AWS SES Asia Pacific (Osaka)",host:"email-smtp.ap-northeast-3.amazonaws.com",port:465,secure:!0},"SES-AP-SOUTH-1":{description:"AWS SES Asia Pacific (Mumbai)",host:"email-smtp.ap-south-1.amazonaws.com",port:465,secure:!0},"SES-AP-SOUTHEAST-1":{description:"AWS SES Asia Pacific (Singapore)",host:"email-smtp.ap-southeast-1.amazonaws.com",port:465,secure:!0},"SES-AP-SOUTHEAST-2":{description:"AWS SES Asia Pacific (Sydney)",host:"email-smtp.ap-southeast-2.amazonaws.com",port:465,secure:!0},"SES-CA-CENTRAL-1":{description:"AWS SES Canada (Central)",host:"email-smtp.ca-central-1.amazonaws.com",port:465,secure:!0},"SES-EU-CENTRAL-1":{description:"AWS SES Europe (Frankfurt)",host:"email-smtp.eu-central-1.amazonaws.com",port:465,secure:!0},"SES-EU-NORTH-1":{description:"AWS SES Europe (Stockholm)",host:"email-smtp.eu-north-1.amazonaws.com",port:465,secure:!0},"SES-EU-WEST-1":{description:"AWS SES Europe (Ireland)",host:"email-smtp.eu-west-1.amazonaws.com",port:465,secure:!0},"SES-EU-WEST-2":{description:"AWS SES Europe (London)",host:"email-smtp.eu-west-2.amazonaws.com",port:465,secure:!0},"SES-EU-WEST-3":{description:"AWS SES Europe (Paris)",host:"email-smtp.eu-west-3.amazonaws.com",port:465,secure:!0},"SES-SA-EAST-1":{description:"AWS SES South America (São Paulo)",host:"email-smtp.sa-east-1.amazonaws.com",port:465,secure:!0},"SES-US-EAST-1":{description:"AWS SES US East (N. Virginia)",host:"email-smtp.us-east-1.amazonaws.com",port:465,secure:!0},"SES-US-EAST-2":{description:"AWS SES US East (Ohio)",host:"email-smtp.us-east-2.amazonaws.com",port:465,secure:!0},"SES-US-GOV-EAST-1":{description:"AWS SES GovCloud (US-East)",host:"email-smtp.us-gov-east-1.amazonaws.com",port:465,secure:!0},"SES-US-GOV-WEST-1":{description:"AWS SES GovCloud (US-West)",host:"email-smtp.us-gov-west-1.amazonaws.com",port:465,secure:!0},"SES-US-WEST-1":{description:"AWS SES US West (N. California)",host:"email-smtp.us-west-1.amazonaws.com",port:465,secure:!0},"SES-US-WEST-2":{description:"AWS SES US West (Oregon)",host:"email-smtp.us-west-2.amazonaws.com",port:465,secure:!0},Seznam:{description:"Seznam Email (Czech email provider)",aliases:["Seznam Email"],domains:["seznam.cz","email.cz","post.cz","spoluzaci.cz"],host:"smtp.seznam.cz",port:465,secure:!0},SMTP2GO:{description:"SMTP2GO",host:"mail.smtp2go.com",port:2525},SpacePost:{description:"SpacePost",host:"smtp.spacepost.dev",port:25976,secure:!1,requireTLS:!0},Sparkpost:{description:"SparkPost",aliases:["SparkPost","SparkPost Mail"],domains:["sparkpost.com"],host:"smtp.sparkpostmail.com",port:587,secure:!1},Teneo:{description:"Teneo (SMTP relay service)",host:"tlsrelay.teneo.be",port:587,requireTLS:!0},Tipimail:{description:"Tipimail (email delivery service)",host:"smtp.tipimail.com",port:587},TurboSMTP:{description:"TurboSMTP",host:"pro.turbo-smtp.com",port:465,secure:!0},"TurboSMTP-EU":{description:"TurboSMTP (EU region)",host:"pro.eu.turbo-smtp.com",port:465,secure:!0},Yahoo:{description:"Yahoo Mail",domains:["yahoo.com"],host:"smtp.mail.yahoo.com",port:465,secure:!0},Yandex:{description:"Yandex Mail",domains:["yandex.ru"],host:"smtp.yandex.ru",port:465,secure:!0},Zoho:{description:"Zoho Mail",host:"smtp.zoho.com",port:465,secure:!0,authMethod:"LOGIN"}},bh={};function bi(a){return a.replace(/[^a-zA-Z0-9.-]/g,"").toLowerCase()}Object.keys(bg).forEach(a=>{var b;let c,d=bg[a],e=(c={},Object.keys(b=d).forEach(a=>{["domains","aliases"].includes(a)||(c[a]=b[a])}),c);bh[bi(a)]=e,[].concat(d.aliases||[]).forEach(a=>{bh[bi(a)]=e}),[].concat(d.domains||[]).forEach(a=>{bh[bi(a)]=e})}),aW.EventEmitter;var bj=c;bj.EventEmitter;a.i(74533);var bk=c;bk.default;a.i(18916),a.i(17883),a.i(92707),a.i(47499),a.i(59776),a.s([],41635)},67142,a=>{return a.a(async(b,c)=>{try{var d=a.i(4883),e=b([d]);[d]=e.then?(await e)():e,a.s([]),c()}catch(a){c(a)}},!1)},12189,a=>{return a.a(async(b,c)=>{try{var d=a.i(14503),e=a.i(4883);a.i(41635),a.i(50057);var f=a.i(56486),g=a.i(47499),h=a.i(99525),i=b([d,e,f,h]);[d,e,f,h]=i.then?(await i)():i;let j={tick:"ahun.tick",ingest:"ahun.ingest"},k=globalThis;a.s(["enqueueIngest",0,async function(a,b){let c=b?.length?`sources:${[...b].sort((a,b)=>a-b).join(",")}`:"all",e=b?.length?{trigger:a,sourceIds:b}:{trigger:a};return(await (k.__ahunBoss??=(async()=>{let a,b=((a=new d.f({connectionString:(0,g.f)().databaseUrl,schema:"pgboss"})).on("error",a=>console.error("[ahun] job queue error:",a.message)),a);return await b.start(),await async function(a){let b=new Set((await a.getQueues()).map(a=>a.name));for(let c of Object.values(j))b.has(c)||await a.createQueue(c,{policy:"exclusive"})}(b),b})(),k.__ahunBoss)).send(j.ingest,e,{singletonKey:c})}]),c()}catch(a){c(a)}},!1)},99525,a=>{return a.a(async(b,c)=>{try{a.i(41635);var d=a.i(67142);a.i(47499),a.i(59776),a.i(18916);var e=b([d]);[d]=e.then?(await e)():e,a.s([]),c()}catch(a){c(a)}},!1)}];})()

//# sourceMappingURL=_0k01x5iz6m5fm._.js.map