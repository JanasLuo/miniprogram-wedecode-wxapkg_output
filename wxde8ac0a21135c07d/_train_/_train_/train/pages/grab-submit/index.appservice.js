$gwx97_XC_64=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_64 || [];
function gz$gwx97_XC_64_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_64_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_64_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_64_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'full-page bg grab-submit-page'])
Z([3,'scroll-box'])
Z([[7],[3,'ticketDates']])
Z([[7],[3,'isStudent']])
Z([[7],[3,'ticketInfo']])
Z([3,'handleLogin'])
Z([[7],[3,'account12306']])
Z(z[6])
Z([3,'handlePassengerSelect'])
Z([3,'handlePassengerNeedRefresh'])
Z([[6],[[7],[3,'studentChildrenTips']],[3,'childrenAddAdultTip']])
Z([[7],[3,'isNotStudentDiscountSeat']])
Z(z[3])
Z([[7],[3,'selectedPassengers']])
Z(z[4])
Z([3,'handleSpeedUpLevelChange'])
Z([[2,'||'],[[2,'||'],[[2,'!'],[[6],[[7],[3,'selectedPassengers']],[3,'length']]],[[6],[[7],[3,'speedTraceInfo']],[3,'name']]],[[2,'!=='],[[6],[[7],[3,'payWay']],[3,'type']],[1,2]]])
Z([[7],[3,'speedUpLevel']])
Z([[7],[3,'speedUpPackConfig']])
Z([[7],[3,'speedUpPackItems']])
Z([[7],[3,'speedUpPackLevels']])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'selectedPassengers']],[3,'length']]],[[2,'!'],[[6],[[7],[3,'speedTraceInfo']],[3,'name']]]])
Z([[7],[3,'speedTraceInfo']])
Z([[2,'||'],[[6],[[7],[3,'speedUpLevel']],[3,'name']],[1,'']])
Z([3,'handlePayWayChange'])
Z([[7],[3,'payChannel']])
Z([[7],[3,'payWay']])
Z([3,'handleVoucherTap'])
Z([[7],[3,'voucherFlag']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'vouchers']],[3,'length']],[1,0]],[[2,'==='],[[6],[[7],[3,'selectedPassengers']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'voucherType']],[3,'typeTitle']])
Z([[2,'>='],[[2,'*'],[[7],[3,'ticketsPrice']],[1,100]],[[2,'||'],[[6],[[7],[3,'voucher']],[3,'minMoney']],[1,0]]])
Z([[7],[3,'voucher']])
Z([3,'handleSubmit'])
Z([[7],[3,'hasStudentTicket']])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'selectedPassengers']],[3,'length']]]])
Z([[2,'==='],[[6],[[7],[3,'payWay']],[3,'type']],[1,2]])
Z([[7],[3,'payDetail']])
Z([[7],[3,'payPrice']])
Z([[6],[[7],[3,'studentChildrenTips']],[3,'studentHighPriceTip']])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'voucher']],[3,'value']],[[2,'>='],[[2,'*'],[[7],[3,'ticketsPrice']],[1,100]],[[6],[[7],[3,'voucher']],[3,'minMoney']]]],[[6],[[7],[3,'voucher']],[3,'value_f']]],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_64_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_64_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_64=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_64=true;
var x=['./train/pages/grab-submit/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_64_1()
var t3M=_n('view')
_rz(z,t3M,'class',0,e,s,gg)
var e4M=_n('view')
_rz(z,e4M,'class',1,e,s,gg)
var b5M=_mz(z,'submit-header',['dates',2,'isStudent',1,'ticketInfo',2],[],e,s,gg)
_(e4M,b5M)
var o6M=_mz(z,'submit-12306',['bind:login',5,'username',1],[],e,s,gg)
_(e4M,o6M)
var x7M=_mz(z,'submit-passenger',['account12306',7,'bind:change',1,'bind:refresh',2,'childrenAddAdultTip',3,'isNotStudentDiscountSeat',4,'isStudent',5,'selectedPassengers',6,'ticketInfo',7],[],e,s,gg)
_(e4M,x7M)
var o8M=_mz(z,'submit-acceleration',['bind:change',15,'hidden',1,'speedUpLevel',2,'speedUpPackConfig',3,'speedUpPackItems',4,'speedUpPackLevels',5],[],e,s,gg)
_(e4M,o8M)
var f9M=_mz(z,'submit-speed-trace',['hidden',21,'speedTraceInfo',1,'speedUpLevelName',2],[],e,s,gg)
_(e4M,f9M)
var c0M=_mz(z,'submit-pay-way',['bind:change',24,'payChannel',1,'payWay',2],[],e,s,gg)
_(e4M,c0M)
var hAN=_mz(z,'submit-voucher',['bind:ontap',27,'flag',1,'hidden',2,'typeTitle',3,'validate',4,'voucher',5],[],e,s,gg)
_(e4M,hAN)
_(t3M,e4M)
var oBN=_mz(z,'submit-btn',['bind:submit',33,'hasStudentTicket',1,'hasTicket',2,'isPayFirst',3,'payDetail',4,'payPrice',5,'studentHighPriceTip',6,'voucherPrice',7],[],e,s,gg)
_(t3M,oBN)
_(r,t3M)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_64";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_64();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-submit/index.wxml'] = [$gwx97_XC_64, './train/pages/grab-submit/index.wxml'];else __wxAppCode__['train/pages/grab-submit/index.wxml'] = $gwx97_XC_64( './train/pages/grab-submit/index.wxml' );
	;__wxRoute = "train/pages/grab-submit/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-submit/index.js";define("train/pages/grab-submit/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/toConsumableArray");require("../../../@babel/runtime/helpers/Arrayincludes");var r,n,i=require("../../../@babel/runtime/helpers/regeneratorRuntime"),s=require("../../../@babel/runtime/helpers/asyncToGenerator"),c=e(require("../../../npm/date-fns/format/index.js")),o=require("./xproduct"),d=e(require("../../npm/@hfe/utils/lib/check.js")),u=require("./api"),p=require("../../common/navigate"),l=e(require("../../common/lx")),f=require("./utils"),h=require("../../common/types"),m=require("../../common/pay"),y=require("../../common/withhold-sign"),v=e(require("../../utils/owlPage")),g=e(require("../../common/storage")),P=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),_=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,k=[1,2,4];(0,v.default)(Object.assign({behaviors:[],data:{ticketInfo:{fromStationName:"--",toStationName:"--"},maxTicketPrice:0,ticketDates:[],account12306:"",selectedPassengers:[],phone:"",speedUpPackLevels:[],speedUpLevel:{},speedUpPackItems:[],speedUpPackConfig:{},speedUpPackPrice:0,speedTraceInfo:{},matchedXProductList:[],xProductGiftLevels:[],vouchers:[],voucher:{},voucherFlag:0,voucherType:{},payChannel:[],payWay:{},order:{},ticketsPrice:0,isStudent:!1,hasStudentTicket:!1,studentChildrenTips:{},isNotStudentDiscountSeat:!1},noop:function(){},calcPayPrice:function(){var e=this.data,t=(e.maxTicketPrice,e.payWay),a=void 0===t?{}:t,r=e.selectedPassengers,n=void 0===r?[]:r,i=e.speedUpPackPrice,s=void 0===i?0:i,c=e.ticketsPrice,o=e.voucher,d=void 0===o?{}:o;if(0===n.length)return 0;var u=c;return 2===a.type&&(u+=s,d.value&&d.minMoney<=100*c&&(u-=d.value_f)),u>0?u:0},calcPayDetail:function(){var e=this.data,t=e.maxTicketPrice,a=void 0===t?0:t,r=e.selectedPassengers,n=void 0===r?[]:r,i=e.speedUpPackPrice,s=void 0===i?0:i,c=e.voucher,o=void 0===c?{}:c,d=e.voucherType,u=void 0===d?{}:d,p=[{label:"最高票价",text:"¥".concat(a,"×").concat(n.length,"张")}],l=a*n.length;return s&&p.push({label:"加速礼包",text:"¥".concat(s)}),o.value_f&&o.minMoney<=l&&p.push({label:u.typeTitle||"优惠",text:"-¥".concat(o.value_f,"×1张")}),p},resolveSelectedVoucher:function(e,t,a,r){r=r||[];var n={};n.voucherFlag=e,n.voucherType=t,n.vouchers=r;var i={};return(i=r.length&&2!==e?1===e?r.find((function(e){return e.code=a.code}))||{}:r.find((function(e){return 0===e.expired&&0===e.used&&1===e.promotionType&&Boolean(e.optimal)}))||{}:{}).value&&Object.assign(i,{value_f:Math.round(i.value)/100,minMoney_f:(i.minMoney/100).toFixed(2)}),n.voucher=i,n},initPageData:(n=s(i().mark((function e(){var t,a,r,n,s,c,d,p;return i().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,P.showLoading({mask:!0}),t={},a=this.data.ticketInfo,e.next=6,(0,u.fetchSubmitInfo)({fromStationTelecode:a.fromStationTelecode,toStationTelecode:a.toStationTelecode,startDates:a.startDates||[],optionalDates:a.optionalDates||[],trainCodes:a.trainCodes||[],seatType:a.seatType||[],traceId:a.traceId||""});case 6:return r=e.sent,n=this.data,r.account12306!==n.account12306&&(t.selectedPassengers=[]),t.account12306=r.account12306,t.payChannel=r.payChannel.data.filter((function(e){return k.includes(e.type)})),t.payWay=n.payWay.type&&n.payWay||t.payChannel[0],t.phone=n.phone||r.mobilePhoneNumber,t.speedUpPackLevels=r.speedUpPackLevels&&r.speedUpPackLevels.data||[],t.speedUpLevel=t.speedUpPackLevels[0]||{},t.speedUpPackItems=r.speedUpPackItems.map((function(e){return Object.assign({},e,{__isSelected:!1})})),t.speedUpPackConfig=r.speedUpPackConfig,t.speedUpPackPrice=0,t.speedTraceInfo=r.speedTraceInfo||{},t.typeList=r.typeList||[],t.xProductGiftLevels=r.xProductGiftLevels||[],t.studentChildrenTips=r.studentChildrenTips,s=n.speedUpPackItems.filter((function(e){return e.__isSelected})).reduce((function(e,t){return e+t.packNum}),0)||0,t.matchedXProductList=(0,o.getXProductList)(s*t.speedUpPackConfig.unitPrice,t.xProductGiftLevels),t.speedUpPackLevels&&t.speedTraceInfo?t.speedUpLevel=t.speedUpPackLevels.find((function(e){var a=t.speedTraceInfo&&t.speedTraceInfo.speedUpPackageNum||0;return a>=e.begin&&a<=e.end})):t.speedUpLevel={},e.next=27,(0,u.fetchVouchers)({grab:!0});case 27:c=e.sent,Object.assign(t,this.resolveSelectedVoucher(this.data.voucherFlag,this.data.voucherType,this.data.voucher,c)),this.setData(t),d=this.calcPayDetail(),p=this.calcPayPrice(),this.setData({payDetail:d,payPrice:p}),P.hideLoading(),e.next=40;break;case 36:e.prev=36,e.t0=e.catch(0),console.log(e.t0),P.hideLoading();case 40:case"end":return e.stop()}}),e,this,[[0,36]])}))),function(){return n.apply(this,arguments)}),getSubmitOrderBody:function(){var e=this.data,t=e.selectedPassengers,a=e.ticketInfo,r=e.ticketsPrice,n=e.maxTicketPrice,i=e.account12306,s=e.phone,o=e.payWay,d=e.speedUpLevel,u=e.speedUpPackItems,p=e.voucher,l=e.matchedXProductList,f=e.speedTraceInfo,h=void 0===f?{}:f,m=2===o.type,y=a.trainCodes||[],v=(a.seatType||[]).sort((function(e,t){return t.seatPrice-e.seatPrice}))[0]||{},g=y.find((function(e){return(e.seats||[]).find((function(e){return e.seatPrice===v.seatPrice}))}))||{},P=[],_=d.begin||0;if(h.traceId&&_===h.speedUpPackageNum)_=0,P=[];else{var k=u.filter((function(e){return e.__isSelected})).reduce((function(e,t){return e+t.packNum}),0);_=Math.max(0,_-k),P=u.filter((function(e){return e.__isSelected})).map((function(e){return e.packItemId}))}return{from_station_telecode:a.fromStationTelecode,to_station_telecode:a.toStationTelecode,start_dates:(a.startDates||[]).map((function(e){return(0,c.default)(e,"YYYYMMDD")})),optionalDates:(a.optionalDates||[]).map((function(e){return(0,c.default)(e,"YYYYMMDD")})),seat_type:(a.seatType||[]).map((function(e){return e.seatTypeName})),train_codes:y.map((function(e){return{sale_time:e.saleTime,control_day:e.controlDay,start_time:e.startTime,train_code:e.trainCode,from_station_name:e.fromStationName,to_station_name:e.toStationName,from_station_telecode:e.fromStationTelecode,to_station_telecode:e.toStationTelecode}})),high_price_seat_type:v.seatTypeName,high_price_train_code:g.trainCode,booking_ticket_price:n,booking_total_price:r,mobile_phone_number:s,user_name_12306:i,is_pay_first:m,passengers:t,speed_up_pack_num:m?_:0,speed_up_pack_item_ids:m?P:[],qorder_id:0,enter_type:"adult",promotionInfo:m&&p.code&&p.minMoney<=100*r?{activeIds:[p.code],is_promotion:!0}:{},type:"meituan",xProductList:l.map((function(e){return{id:e.id,type:e.type,price:e.sale_price_fen,rule_id:e.rule_id}})),vipSpeedUpPackNum:h&&h.speedUpPackageNum||0,traceId:h&&h.traceId||"",payChannelId:o.type}},doSubmitOrder:function(){var e=this;return s(i().mark((function t(){var r,n,s,c,o,f,h,v,g,_,k,b,S,T,I,x,D,U,L,C,q,w,N,O,M,W,j,E;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data,n=r.payWay,s=void 0===n?{}:n,c=r.selectedPassengers,o=void 0===c?[]:c,f=r.phone,h=void 0===f?"":f,v=r.order,(void 0===v?{}:v).orderId){t.next=39;break}if(g=function(e){return P.showToast({title:e,duration:2e3,icon:"none"})},o.length){t.next=6;break}return g("请选择乘车人"),t.abrupt("return");case 6:if(!((_=o.length)>5)){t.next=10;break}return g("每张订单最多可购买".concat(5,"张票，超过").concat(_,"张请分开多张订单购买")),t.abrupt("return");case 10:if((k=h.trim()).length){t.next=14;break}return g("请输入联系人电话"),t.abrupt("return");case 14:if((0,d.default)(k,"phone")){t.next=17;break}return g("请输入正确的手机号码"),t.abrupt("return");case 17:if(4!==s.type){t.next=23;break}return t.next=20,(0,y.wxSignWithhold)({isNeedSign:!0});case 20:if((b=t.sent)&&"SUCCESS"===b.status){t.next=23;break}return t.abrupt("return");case 23:if(!e.data.ticketInfo){t.next=32;break}if(S=e.data.ticketInfo||{},T=S.optionalDates,I=void 0===T?[]:T,x=S.startDates,D=void 0===x?[]:x,U=S.trainCodes,L=void 0===U?[]:U,C=(new Date).getTime(),I.length||!D.length||!L.length){t.next=32;break}if(!(q=L.filter((function(e){var t="".concat(D[0].replace(/\-/g,"/")," ").concat(e.startTime,":00");return new Date(t).getTime()-C<15e5})).map((function(e){return e.trainCode}))).length){t.next=32;break}return P.showModal({title:"温馨提示",content:"您选择的".concat(a(new Set(q)).join("、"),"车次距离发车时间已不足25分钟，网上购票已关闭，请更换其他车次重新下单。"),showCancel:!1,confirmText:"好的",success:function(){return P.navigateBack()}}),t.abrupt("return");case 32:return t.next=34,(0,u.submitGrabTicketTask)(e.getSubmitOrderBody());case 34:w=t.sent,e.setData({order:w}),N={custom:{qorder_id:"q_"+(w.qorderId||""),sub_business_line:"抢票"}},O=w.isPayFirst?"b_rpn05qsx":"b_a03bam5r",l.default.order(O,w.orderId,N);case 39:if(t.prev=39,M=e.data.order,W=M.orderId,j=M.qorderId,2!==e.data.payWay.type){t.next=48;break}return t.next=44,(0,m.PayForGrabTicket)(W);case 44:E=t.sent,j&&(0,p.goToPageGrabOrderStatus)({qorderId:j,pagesource:E?"paySuccess":"payFail"},!0),t.next=49;break;case 48:j&&(0,p.goToPageGrabOrderStatus)({qorderId:j,pagesource:"submitOrder"},!0);case 49:t.next=54;break;case 51:t.prev=51,t.t0=t.catch(39),console.log(t.t0);case 54:case"end":return t.stop()}}),t,null,[[39,51]])})))()},handlePassengerSelect:function(e){var t=e.detail.selectedPassengers,a=this.data.maxTicketPrice,r=!1;t.forEach((function(e){"2"===e.passenger_type&&(r=!0)})),this.setData({selectedPassengers:t,ticketsPrice:t.length*a||0,hasStudentTicket:r}),this.setData({payPrice:this.calcPayPrice(),payDetail:this.calcPayDetail()})},handlePhoneInput:function(e){var t=e.detail.value;this.setData({phone:t})},handleSpeedUpLevelChange:function(e){var t=e.detail,r=t.speedUpLevel,n=void 0===r?{}:r,i=t.price,s=void 0===i?0:i,c=t.speedUpPackItems,o=this.data,d=o.speedUpPackLevels,u=o.speedUpPackItems,p=d.find((function(e){return e.begin===n.begin&&e.end===n.end}))||{};u.forEach((function(e){var t=c.find((function(t){return t.packItemId===e.packItemId}))||{};e.__isSelected=Boolean(t.__isSelected)})),this.setData({speedUpLevel:p,speedUpPackItems:a(u),speedUpPackPrice:s}),this.setData({payPrice:this.calcPayPrice(),payDetail:this.calcPayDetail()})},handlePayWayChange:function(e){var t=e.detail.payWay,a=void 0===t?{}:t,r=this.data.payChannel.find((function(e){return e.type===a.type}))||{};this.setData({payWay:r}),this.setData({payPrice:this.calcPayPrice()})},handleLogin:function(e){var t=e.detail.account12306;this.setData({account12306:t})},handleVoucherTap:function(){var e=this;return s(i().mark((function t(){var a,r,n,s,c,o,d,u;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data.selectedPassengers.map((function(e){return{is12306AccountOwner:"1"===e.isUserSelf,passengerIdNo:e.passenger_id_no.substr(-4,3),passengerIdTypeCode:e.passenger_id_type_code,passengerIdTypeName:e.passenger_id_type_name,passengerName:e.passenger_name,passengerType:e.passenger_type,passengerTypeName:e.passenger_type_name}})),r={account12306:e.data.account12306,fromStationCode:e.data.ticketInfo.fromStationTelecode,toStationCode:e.data.ticketInfo.toStationTelecode,ticketPrice:e.data.ticketsPrice,grab:!0,paper:!1,student:!1,passengerInfoList:a},l.default.moduleClick("b_en3q8jm9"),n=e.data.voucher&&e.data.voucher.code||"",t.next=6,(0,p.selectVoucher)({code:n,params:r});case 6:s=t.sent,o=(c=s||{}).flag,d=c.type,u=c.voucher,e.setData(e.resolveSelectedVoucher(o,d,u,e.data.vouchers)),e.setData({payPrice:e.calcPayPrice(),payDetail:e.calcPayDetail()});case 10:case"end":return t.stop()}}),t)})))()},handleSubmit:function(){this.doSubmitOrder()},onLoad:function(e){P.removeStorageSync(h.STORE.SELECTED_VOUCHER),P.hideShareMenu();var a=P.getStorageSync("/train/account12306")||"",r=e.q||"{}",n=function(){try{return JSON.parse(r)}catch(e){return{}}}(),i=!0;n&&n.seatType&&n.seatType.length>0&&n.seatType.map((function(e){e&&e.supportStudent&&(i=!1)})),this.setData({account12306:a,selectedPassengers:[],ticketInfo:t(t({},n),{},{trainCodes:Array.from(new Set(n.trainCodes||[]).values())}),maxTicketPrice:(0,f.getMaxTicketPrice)(n.seatType),ticketDates:(n.startDates||[]).concat(n.optionalDates||[]).sort().map((function(e){return(0,c.default)(e,"M月DD日")})),isStudent:n.isStudent,isNotStudentDiscountSeat:i})},onShow:(r=s(i().mark((function e(){var t;return i().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return l.default.pageView("c_hptg8fwm"),e.next=3,this.initPageData();case 3:if(t=P.getStorageSync("NEED_WITHHOLD_SIGN")||0,P.removeStorageSync("NEED_WITHHOLD_SIGN"),2!==t){e.next=11;break}return e.next=8,this.doSubmitOrder();case 8:(0,p.goToPageGrabOrderStatus)({qorderId:this.data.order.qorderId,pagesource:"submitOrder"},!0),e.next=12;break;case 11:1===t&&P.showToast({title:"享受代扣需先签署代扣协议",duration:2e3,icon:"none"});case 12:case"end":return e.stop()}}),e,this)}))),function(){return r.apply(this,arguments)}),onUnload:function(){var e=this.data,t=e.account12306,a=e.order;P.removeStorageSync("/train/pageSubmit/cachePassenger"),t&&g.default.set("/train/account12306",t),a&&a.qorderId||l.default.moduleClick("b_d4ng31xj")}},{}),_);
},{isPage:true,isComponent:true,currentFile:'train/pages/grab-submit/index.js'});require("train/pages/grab-submit/index.js");