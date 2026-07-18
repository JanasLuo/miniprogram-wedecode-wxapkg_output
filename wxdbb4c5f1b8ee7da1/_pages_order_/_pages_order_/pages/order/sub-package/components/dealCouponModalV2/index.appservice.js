$gwx8_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_15 || [];
function gz$gwx8_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'undrawnCoupons']],[[7],[3,'myCoupons']]])
Z([3,'doNothing'])
Z([3,'deal-coupon-modal'])
Z([3,'couponListScroll'])
Z([3,'coupon-list scroll-view-stats'])
Z([[6],[[7],[3,'undrawnCoupons']],[3,'length']])
Z([[7],[3,'undrawnCoupons']])
Z([3,'item'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'movieId',[[7],[3,'movieId']]]],[[8],'cinemaId',[[7],[3,'cinemaId']]]],[[8],'index',[[7],[3,'index']]]],[[8],'business',[1,'movie']]],[[8],'tag',[1,0]]],[[8],'drawn',[[6],[[7],[3,'item']],[3,'drawn']]]])
Z([3,'coupon-item'])
Z([[6],[[7],[3,'myCoupons']],[3,'length']])
Z([[7],[3,'myCoupons']])
Z(z[7])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'movieId',[[7],[3,'movieId']]]],[[8],'cinemaId',[[7],[3,'cinemaId']]]],[[8],'index',[[7],[3,'index']]]],[[8],'business',[1,'movie']]],[[8],'tag',[1,1]]],[[8],'drawn',[1,true]]])
Z(z[9])
Z(z[9])
Z([3,'deal-coupon-list-item coupon-item flex'])
Z([3,'batchId'])
Z([[7],[3,'drawn']])
Z([[7],[3,'labelType']])
Z([[2,'==='],[[7],[3,'tag']],[1,1]])
Z([[7],[3,'showRules']])
Z(z[21])
Z([[7],[3,'rules']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'displayType']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_15=true;
var x=['./pages/order/sub-package/components/dealCouponModalV2/index.wxml'];d_[x[0]]={}
d_[x[0]]["coupon-item"]=function(e,s,r,gg){
var z=gz$gwx8_XC_15_1()
var b=x[0]+':coupon-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/sub-package/components/dealCouponModalV2/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oD=_mz(z,'view',['class',16,'data-coupon-id',1,'data-drawn',2],[],e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,19,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,20,e,s,gg)){cF.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(r,oD)
var oB=_v()
_(r,oB)
if(_oz(z,21,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,22,e,s,gg)){xC.wxVkey=1
var hG=_v()
_(xC,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_v()
_(lK,tM)
if(_oz(z,24,oJ,cI,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
return lK
}
hG.wxXCkey=2
_2z(z,23,oH,e,s,gg,hG,'item','index','')
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_15_1()
var tUN=_v()
_(r,tUN)
if(_oz(z,0,e,s,gg)){tUN.wxVkey=1
var eVN=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var bWN=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',3,'class',1],[],e,s,gg)
var oXN=_v()
_(bWN,oXN)
if(_oz(z,5,e,s,gg)){oXN.wxVkey=1
var oZN=_v()
_(oXN,oZN)
var f1N=function(h3N,c2N,o4N,gg){
var o6N=_v()
_(o4N,o6N)
var l7N=_oz(z,9,h3N,c2N,gg)
var a8N=_gd(x[0],l7N,e_,d_)
if(a8N){
var t9N=_1z(z,8,h3N,c2N,gg) || {}
var cur_globalf=gg.f
o6N.wxXCkey=3
a8N(t9N,t9N,o6N,gg)
gg.f=cur_globalf
}
else _w(l7N,x[0],1,544)
return o4N
}
oZN.wxXCkey=2
_2z(z,6,f1N,e,s,gg,oZN,'item','index','item')
}
var xYN=_v()
_(bWN,xYN)
if(_oz(z,10,e,s,gg)){xYN.wxVkey=1
var e0N=_v()
_(xYN,e0N)
var bAO=function(xCO,oBO,oDO,gg){
var cFO=_v()
_(oDO,cFO)
var hGO=_oz(z,14,xCO,oBO,gg)
var oHO=_gd(x[0],hGO,e_,d_)
if(oHO){
var cIO=_1z(z,13,xCO,oBO,gg) || {}
var cur_globalf=gg.f
cFO.wxXCkey=3
oHO(cIO,cIO,cFO,gg)
gg.f=cur_globalf
}
else _w(hGO,x[0],1,824)
return oDO
}
e0N.wxXCkey=2
_2z(z,11,bAO,e,s,gg,e0N,'item','index','item')
}
oXN.wxXCkey=1
xYN.wxXCkey=1
_(eVN,bWN)
_(tUN,eVN)
}
tUN.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/sub-package/components/dealCouponModalV2/index.wxml'] = [$gwx8_XC_15, './pages/order/sub-package/components/dealCouponModalV2/index.wxml'];else __wxAppCode__['pages/order/sub-package/components/dealCouponModalV2/index.wxml'] = $gwx8_XC_15( './pages/order/sub-package/components/dealCouponModalV2/index.wxml' );
	;__wxRoute = "pages/order/sub-package/components/dealCouponModalV2/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/sub-package/components/dealCouponModalV2/index.js";define("pages/order/sub-package/components/dealCouponModalV2/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var t=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var n=[],o=!0,i=!1,a=void 0;try{for(var r,s=e[Symbol.iterator]();!(o=(r=s.next()).done)&&(n.push(r.value),!t||n.length!==t);o=!0);}catch(e){i=!0,a=e}finally{try{!o&&s.return&&s.return()}finally{if(i)throw a}}return n}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},n=getApp(),o=n.version.split("wallet-v")[1];n.MovieComponent({properties:{cinemaId:Number,movieId:Number,show:Boolean,cid:String,bidMv:String,bidSuccess:String,bidToUse:String,couponItemMv:String},data:{undrawnCoupons:void 0,myCoupons:void 0,hasReportMv:{}},attached:function(){var e=this;wx.getNetworkType({success:function(t){"none"!=t.networkType?e.fetchCouponsData():(e.toast("网络异常，请检查网络"),e.onHide())},fail:function(){e.toast("网络异常，请检查网络"),e.onHide()}})},methods:{fetchCouponsData:function(){var e=this,n=this,o=n.properties,i=o.movieId,a=o.cinemaId,r=o.bidMv;Promise.all([n.fetchUndrawnCoupons(),n.fetchMyCoupons()]).then((function(e){var o=t(e,2),s=o[0],u=void 0===s?[]:s,c=o[1],d=void 0===c?[]:c;u.length||d.length?n.setData({undrawnCoupons:u,myCoupons:d},(function(){r&&n.statsCoupon("view",r,{movie_id:i,cinemaid:a}),n.couponListScroll(),n.startCountDown()})):n.onHide()})).catch((function(t){e.reportError({message:"deal-coupon-modal - 领券: "+t.name,err:t},{report:!0})}))},setPriceDisplay:function(e){var t=this;return e.map((function(e){var n=(""+(e=function(e){return e.value=parseFloat((.01*e.couponAmountValue).toFixed(2)),e}(e)).value).length;4===n?e.priceDisplaySize="m":n>=5&&(e.priceDisplaySize="s"),e.valueIsLong=!1,e.codeValueDesc.toString().length>3&&(e.valueIsLong=!0);var o=e.endTimeInfo;if([1,2].includes(o.endTimeType))e.endTimeStr=o.endTimeDesc;else if(3===o.endTimeType){var i=e.endTime-Date.now();if(i<864e5&&i>432e5)e.endTimeStr="今天到期";else if(i<432e5&&i>36e5){var a=t.getEndTimeStr(i,!0).str;e.endTimeStr=a}else if(i<36e5&&i>0){var r=t.getEndTimeStr(i).str;e.endTimeStr=r}else{var s=t.getEndTimeStr(0).str;e.endTimeStr=s}}return e}))},onHide:function(e){this.triggerEvent("dealCouponModalHide",{jumpToAnchor:e},{}),this.clearCountDown()},onTapDrawButton:function(t){var o=this,i=this,a=t.currentTarget.dataset,r=a.activityId,s=a.activityCode,u=a.couponId,c=a.index,d=this.properties,p=d.movieId,m=d.cinemaId,l=d.cid,h=d.bidToUse,v=n&&n.page(),f=v.val_cid||v.route;f="pages/order/buy"===l?"c_mini_order_buy":"pages/cinemasub/cinema"===l?"c_mini_cinema_schedule":f,h&&(this.setTag("movie",e({},f,{bid:"b_movie_a96g4k4s_mc",movie_id:p,coupon_id:u,cinemaid:m,status:"未领取"})),this.statsCoupon(h,{coupon_id:u,couponId:u,movie_id:p,cinemaid:m,source:"",status:"未领取"})),n.request().post("/market/user/center/draw.json").send({activityId:r,activityCode:s,token:n.$user.token,channelId:n.channelId,ci:n.$location.city?n.$location.city.id:1,clientType:9}).header({uuid:n.$uuid}).host("api").ta().end().then((function(e){var t=e.body;if(t.success){var n=i.data.undrawnCoupons;n[c].drawn=!0,i.toast("领取成功"),i.setData({undrawnCoupons:n}),i.onUpdateCouponsData(n,o.data.myCoupons);var a=i.properties.cinemaId;o.statsCoupon("view","b_movie_b5n2x7fq_mv",{coupon_id:u,cinemaid:a}),o.onHide()}else i.toast("抱歉，优惠券领取失败，请稍后重试"),i.fetchCouponsData(),o.reportError({message:"deal-coupon-modal - 领券: "+t.errMsg,res:JSON.stringify(e)},{report:!0})})).catch((function(e){i.toast("抱歉，出现未知错误，请稍后重试"),o.reportError({message:"deal-coupon-modal - 领券: "+e.name,err:e},{report:!0})}))},goToUse:function(t){this.onHide(!0);var o=t.currentTarget.dataset,i=o.drawn,a=o.couponId,r=this.properties,s=r.movieId,u=r.cinemaId,c=r.bidToUse,d=r.cid,p=n&&n.page(),m=p.val_cid||p.route;m="pages/order/buy"===d?"c_mini_order_buy":"pages/cinemasub/cinema"===d?"c_mini_cinema_schedule":m,c&&(this.setTag("movie",e({},m,{bid:"b_movie_a96g4k4s_mc",movie_id:s,coupon_id:a,cinemaid:u,status:i?"已领取":"未领取"})),this.statsCoupon(c,{coupon_id:a,couponId:a,movie_id:s,cinemaid:u,source:"",status:i?"已领取":"未领取"}))},fetchUndrawnCoupons:function(e){var t=this,i=wx.getSystemInfoSync(),a="ios"===(i&&i.platform)?1:0,r="pages/order/buy"===this.properties.cid,s="/market/coupon/center"+(r?"":"/cinema")+"/list.json";return n.request().get(s).send({channelId:n.channelId,ci:n.$location.city?n.$location.city.id:1,cinemaId:t.properties.cinemaId,platformType:a,enterType:r?14:11,pageNum:e||1,version_name:o,clientType:9}).header({token:n.$user.token}).host("api").end().then((function(n){var o=n.body;if(o&&o.success&&o.data){var i=o.data,a=i.lastPage,r=i.list,s=void 0;return Array.isArray(r)&&r.length?(s=t.setPriceDisplay(r),e&&(s=[].concat(function(e){if(Array.isArray(e)){for(var t=0,n=Array(e.length);t<e.length;t++)n[t]=e[t];return n}return Array.from(e)}(t.data.undrawnCoupons)).concat(s),t.setData({undrawnCoupons:s}))):e||t.setData({undrawnCoupons:null}),!1===a&&t.fetchUndrawnCoupons(e?e+1:2),s}})).catch((function(e){t.toast("抱歉，出现未知错误，请稍后重试"),t.reportError(Object.assign(e,{message:"deal-coupon-modal - 请求待领取的券: 初始请求失败: "+e.message}),{report:!0})}))},fetchMyCoupons:function(){var e=this;return n.request().get("/coupon/user/cinema/coupon/list.json").send({clientType:"ios"===wx.getSystemInfoSync().platform?"ios":"android",channelId:n.channelId,cinemaId:e.properties.cinemaId,productType:2}).header({token:n.$user.token}).host("api").ta().end().then((function(t){var n=t.body;if(n&&n.success&&n.data){var o=n.data.list;if(Array.isArray(o)){var i=e.setPriceDisplay(o);return i.forEach((function(e){e.drawn=!0})),i}}})).catch((function(t){e.toast("我的优惠券 网络请求失败"),e.reportError(Object.assign(t,{message:"deal-coupon-modal - 请求我的券: 初始请求失败"}),{report:!0})}))},onUpdateCouponsData:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];if(e.length||t.length){var n=e.map((function(e){return{value:e.codeValueDesc,useRule:e.minUsedDesc||"无门槛",status:e.drawn||!1,couponType:e.couponType}})).concat(t.map((function(e){return{value:e.codeValueDesc,useRule:e.minUsedDesc||"无门槛",status:!0,couponType:e.couponType}})));this.triggerEvent("dealCouponDataUpdate",{couponInfoList:n},{})}},statsCoupon:function(){if("pages/order/buy"===this.properties.cid||"pages/cinemasub/cinema"===this.properties.cid){for(var e=arguments.length,t=Array(e),n=0;n<e;n++)t[n]=arguments[n];this.stats.apply(this,t)}},couponListScroll:function(){var e=this,t=e.properties,n=t.couponItemMv,o=t.movieId,i=t.cinemaId;n&&wx.getSystemInfo({success:function(t){var a=t.windowHeight,r=e.data.hasReportMv;wx.createSelectorQuery().in(e).selectAll(".deal-coupon-list-item").boundingClientRect((function(t){t.forEach((function(t){var s=t.dataset;r[s.couponId]||a>t.top&&(e.statsCoupon("view",n,{movie_id:o,cinemaid:i,coupon_id:s.couponId,status:s.drawn?"已领取":"未领取"}),r[s.couponId]=!0)})),e.setData({hasReportMv:r})})).exec()}})},doNothing:function(){},couponLimit:function(e){var t=e.currentTarget.dataset,n=t.index,o=t.tag,i=this.data,a=i.myCoupons,r=i.undrawnCoupons,s=o?a:r;s[n]&&(s[n].showRules=!s[n].showRules),o?this.setData({myCoupons:s}):this.setData({undrawnCoupons:s})},getEndTimeStr:function(e,t){var n=Math.floor(e/60/60/1e3),o=Math.floor(e/60/1e3%60),i=Math.floor(e/1e3%60);return{isMinuteCountDown:n>0&&o>0,end:0===n&&0===o&&0===i,str:t?n+"小时"+o+"分钟后过期":o+"分钟"+i+"秒后过期",hour:n,minute:o,second:i}},startCountDown:function(){var e=this.data,t=e.myCoupons,n=e.undrawnCoupons,o=t.concat(n);if(o&&o.length>0)for(var i=0;i<o.length;++i){if(3===o[i].endTimeInfo.endTimeType){var a=o[i].endTime-Date.now();if(a<0)break;a<432e5&&a>36e5?this.countDown(i,a,6e4,!0):a<36e5&&this.countDown(i,a,1e3)}}},countDown:function(e,t,n,o){var i=this,a=e,r=t,s=0,u=Date.now(),c=this.data,d=c.myCoupons,p=c.undrawnCoupons,m=d.concat(p),l=this.getEndTimeStr(r,o),h=l.minute,v=l.second,f=n;o&&(f=h>0?n+1e3*v:1e3*v,r-=1e3*v),m[a].timer=setTimeout((function e(){s++;var t=Date.now(),c=n-(t-(u+s*n)),p=i.getEndTimeStr(r,o),l=p.isMinuteCountDown,h=p.str,v=p.end;if(o&&!l)return clearInterval(m[a].timer),r-=1e3,void(m[a].timer=i.countDown(a,r,1e3));m[a].endTimeStr=h,i.setData({myCoupons:m.slice(0,d.length),undrawnCoupons:m.slice(d.length,m.length)}),v||(m[a].timer=setTimeout(e,c)),r-=n}),f)},clearCountDown:function(){var e=this.data,t=e.myCoupons,n=e.undrawnCoupons,o=t.concat(n);o&&o.length>0&&(o.forEach((function(e){e.timer&&(clearInterval(e.timer),e.timer=null)})),this.setData({myCoupons:o.slice(0,t.length),undrawnCoupons:o.slice(t.length,o.length)}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/order/sub-package/components/dealCouponModalV2/index.js'});require("pages/order/sub-package/components/dealCouponModalV2/index.js");