$gwx_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_2 || [];
function gz$gwx_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_2=true;
var x=['./components/deal-coupon-modal/index.wxml'];d_[x[0]]={}
d_[x[0]]["coupon-item"]=function(e,s,r,gg){
var z=gz$gwx_XC_2_1()
var b=x[0]+':coupon-item'
r.wxVkey=b
gg.f=$gdc(f_["./components/deal-coupon-modal/index.wxml"],"",1)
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
var z=gz$gwx_XC_2_1()
var o8D=_v()
_(r,o8D)
if(_oz(z,0,e,s,gg)){o8D.wxVkey=1
var x9D=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var o0D=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',3,'class',1],[],e,s,gg)
var fAE=_v()
_(o0D,fAE)
if(_oz(z,5,e,s,gg)){fAE.wxVkey=1
var hCE=_v()
_(fAE,hCE)
var oDE=function(oFE,cEE,lGE,gg){
var tIE=_v()
_(lGE,tIE)
var eJE=_oz(z,9,oFE,cEE,gg)
var bKE=_gd(x[0],eJE,e_,d_)
if(bKE){
var oLE=_1z(z,8,oFE,cEE,gg) || {}
var cur_globalf=gg.f
tIE.wxXCkey=3
bKE(oLE,oLE,tIE,gg)
gg.f=cur_globalf
}
else _w(eJE,x[0],1,544)
return lGE
}
hCE.wxXCkey=2
_2z(z,6,oDE,e,s,gg,hCE,'item','index','item')
}
var cBE=_v()
_(o0D,cBE)
if(_oz(z,10,e,s,gg)){cBE.wxVkey=1
var xME=_v()
_(cBE,xME)
var oNE=function(cPE,fOE,hQE,gg){
var cSE=_v()
_(hQE,cSE)
var oTE=_oz(z,14,cPE,fOE,gg)
var lUE=_gd(x[0],oTE,e_,d_)
if(lUE){
var aVE=_1z(z,13,cPE,fOE,gg) || {}
var cur_globalf=gg.f
cSE.wxXCkey=3
lUE(aVE,aVE,cSE,gg)
gg.f=cur_globalf
}
else _w(oTE,x[0],1,824)
return hQE
}
xME.wxXCkey=2
_2z(z,11,oNE,e,s,gg,xME,'item','index','item')
}
fAE.wxXCkey=1
cBE.wxXCkey=1
_(x9D,o0D)
_(o8D,x9D)
}
o8D.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/deal-coupon-modal/index.wxml'] = [$gwx_XC_2, './components/deal-coupon-modal/index.wxml'];else __wxAppCode__['components/deal-coupon-modal/index.wxml'] = $gwx_XC_2( './components/deal-coupon-modal/index.wxml' );
	;__wxRoute = "components/deal-coupon-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/deal-coupon-modal/index.js";define("components/deal-coupon-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(e[o]=n[o])}return e},n=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var n=[],o=!0,i=!1,r=void 0;try{for(var a,s=e[Symbol.iterator]();!(o=(a=s.next()).done)&&(n.push(a.value),!t||n.length!==t);o=!0);}catch(e){i=!0,r=e}finally{try{!o&&s.return&&s.return()}finally{if(i)throw r}}return n}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},o=getApp(),i=o.version.split("wallet-v")[1];o.MovieComponent({properties:{cinemaId:Number,movieId:Number,show:Boolean,cid:String,bidMv:String,bidSuccess:String,bidToUse:String,couponItemMv:String,couponInfoList:Array},data:{undrawnCoupons:void 0,myCoupons:void 0,hasReportMv:{}},attached:function(){var e=this;wx.getNetworkType({success:function(t){"none"!=t.networkType?e.fetchCouponsData():(e.showToastThrottled("网络异常，请检查网络"),e.onHide())},fail:function(){e.showToastThrottled("网络异常，请检查网络"),e.onHide()}})},methods:{fetchCouponsData:function(){var e=this,t=this,o=t.properties,i=o.movieId,r=o.cinemaId,a=o.bidMv;Promise.all([t.fetchUndrawnCoupons(),t.fetchMyCoupons()]).then((function(e){var o=n(e,2),s=o[0],u=void 0===s?[]:s,c=o[1],d=void 0===c?[]:c;u.length||d.length?t.setData({undrawnCoupons:u,myCoupons:d},(function(){a&&t.statsCoupon("view",a,{movie_id:i,cinemaid:r}),t.couponListScroll(),t.startCountDown()})):t.onHide()})).catch((function(t){e.reportError({message:"deal-coupon-modal - 领券: "+t.name,err:t},{report:!0})}))},setPriceDisplay:function(e){var t=this;return e.map((function(e){var n=(""+(e=function(e){return e.value=parseFloat((.01*e.couponAmountValue).toFixed(2)),e}(e)).value).length;4===n?e.priceDisplaySize="m":n>=5&&(e.priceDisplaySize="s"),e.valueIsLong=!1,e.codeValueDesc.toString().length>3&&(e.valueIsLong=!0);var o=e.endTimeInfo;if([1,2].includes(o.endTimeType))e.endTimeStr=o.endTimeDesc;else if(3===o.endTimeType){var i=e.endTime-Date.now();if(i<864e5&&i>432e5)e.endTimeStr="今天到期";else if(i<432e5&&i>36e5){var r=t.getEndTimeStr(i,!0).str;e.endTimeStr=r}else if(i<36e5&&i>0){var a=t.getEndTimeStr(i).str;e.endTimeStr=a}else{var s=t.getEndTimeStr(0).str;e.endTimeStr=s}}return e}))},onHide:function(e){this.triggerEvent("dealCouponModalHide",{jumpToAnchor:e},{}),this.clearCountDown()},onTapDrawButton:function(n){var i=this,r=this,a=n.currentTarget.dataset,s=a.activityId,u=a.activityCode,c=a.couponId,d=a.index,p=this.properties,l=p.movieId,m=p.cinemaId,h=p.cid,v=p.bidToUse,f=o&&o.page(),g=f.val_cid||f.route;g="pages/order/buy"===h?"c_mini_order_buy":"pages/cinemasub/cinema"===h?"c_mini_cinema_schedule":g,v&&(this.setTag("movie",e({},g,{bid:"b_movie_a96g4k4s_mc",movie_id:l,coupon_id:c,cinemaid:m,status:"未领取"})),this.statsCoupon(v,{coupon_id:c,couponId:c,movie_id:l,cinemaid:m,source:"",status:"未领取"})),o.request().post("/market/user/center/draw.json").send({activityId:s,activityCode:u,token:o.$user.token,channelId:o.channelId,ci:o.$location.city?o.$location.city.id:1,clientType:9}).header({uuid:o.$uuid}).host("api").ta().end().then((function(e){var n=e.body;if(n.success){var o=r.data.undrawnCoupons;o[d].drawn=!0,r.showToastThrottled("领取成功"),r.setData({undrawnCoupons:o});var a=r.properties,u=a.cinemaId,p=a.couponInfoList.map((function(e){return e.activityId===s?t({},e,{status:!0}):e}));i.triggerEvent("dealCouponDataUpdate",{couponInfoList:p},{}),i.statsCoupon("view","b_movie_b5n2x7fq_mv",{coupon_id:c,cinemaid:u}),i.onHide()}else r.showToastThrottled("抱歉，优惠券领取失败，请稍后重试"),r.fetchCouponsData(),i.reportError({message:"deal-coupon-modal - 领券: "+n.errMsg,res:JSON.stringify(e)},{report:!0})})).catch((function(e){r.showToastThrottled("抱歉，出现未知错误，请稍后重试"),i.reportError({message:"deal-coupon-modal - 领券: "+e.name,err:e},{report:!0})}))},goToUse:function(t){this.onHide(!0);var n=t.currentTarget.dataset,i=n.drawn,r=n.couponId,a=this.properties,s=a.movieId,u=a.cinemaId,c=a.bidToUse,d=a.cid,p=o&&o.page(),l=p.val_cid||p.route;l="pages/order/buy"===d?"c_mini_order_buy":"pages/cinemasub/cinema"===d?"c_mini_cinema_schedule":l,c&&(this.setTag("movie",e({},l,{bid:"b_movie_a96g4k4s_mc",movie_id:s,coupon_id:r,cinemaid:u,status:i?"已领取":"未领取"})),this.statsCoupon(c,{coupon_id:r,couponId:r,movie_id:s,cinemaid:u,source:"",status:i?"已领取":"未领取"}))},fetchUndrawnCoupons:function(e){var t=this,n=wx.getSystemInfoSync(),r="ios"===(n&&n.platform)?1:0,a="pages/order/buy"===this.properties.cid,s="/market/coupon/center"+(a?"":"/cinema")+"/list.json";return o.request().get(s).send({channelId:o.channelId,ci:o.$location.city?o.$location.city.id:1,cinemaId:t.properties.cinemaId,platformType:r,enterType:a?14:11,pageNum:e||1,version_name:i,clientType:9}).header({token:o.$user.token}).host("api").end().then((function(n){var o=n.body;if(o&&o.success&&o.data){var i=o.data,r=i.lastPage,a=i.list,s=void 0;return Array.isArray(a)&&a.length?(s=t.setPriceDisplay(a),e&&(s=[].concat(function(e){if(Array.isArray(e)){for(var t=0,n=Array(e.length);t<e.length;t++)n[t]=e[t];return n}return Array.from(e)}(t.data.undrawnCoupons)).concat(s),t.setData({undrawnCoupons:s}))):e||t.setData({undrawnCoupons:null}),!1===r&&t.fetchUndrawnCoupons(e?e+1:2),s}})).catch((function(e){t.showToastThrottled("抱歉，出现未知错误，请稍后重试"),t.reportError(Object.assign(e,{message:"deal-coupon-modal - 请求待领取的券: 初始请求失败: "+e.message}),{report:!0})}))},fetchMyCoupons:function(){var e=this;return o.request().get("/coupon/user/cinema/coupon/list.json").send({clientType:"ios"===wx.getSystemInfoSync().platform?"ios":"android",channelId:o.channelId,cinemaId:e.properties.cinemaId,productType:2}).header({token:o.$user.token}).host("api").ta().end().then((function(t){var n=t.body;if(n&&n.success&&n.data){var o=n.data.list;if(Array.isArray(o)){var i=e.setPriceDisplay(o);return i.forEach((function(e){e.drawn=!0})),i}}})).catch((function(t){e.showToastThrottled("我的优惠券 网络请求失败"),e.reportError(Object.assign(t,{message:"deal-coupon-modal - 请求我的券: 初始请求失败"}),{report:!0})}))},onUpdateCouponsData:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];if(e.length||t.length){var n=e.map((function(e){return{value:2===e.couponType?"通兑券":e.value,useRule:e.minUsedDesc||"无门槛",status:e.drawn||!1,couponType:e.couponType}})).concat(t.map((function(e){return{value:2===e.couponType?"通兑券":e.value,useRule:e.minUsedDesc||"无门槛",status:!0,couponType:e.couponType}})));this.triggerEvent("dealCouponDataUpdate",{couponInfoList:n},{})}},statsCoupon:function(){if("pages/order/buy"===this.properties.cid||"pages/cinemasub/cinema"===this.properties.cid){for(var e=arguments.length,t=Array(e),n=0;n<e;n++)t[n]=arguments[n];this.stats.apply(this,t)}},couponListScroll:function(){var e=this,t=e.properties,n=t.couponItemMv,o=t.movieId,i=t.cinemaId;n&&wx.getSystemInfo({success:function(t){var r=t.windowHeight,a=e.data.hasReportMv;wx.createSelectorQuery().in(e).selectAll(".deal-coupon-list-item").boundingClientRect((function(t){t.forEach((function(t){var s=t.dataset;a[s.couponId]||r>t.top&&(e.statsCoupon("view",n,{movie_id:o,cinemaid:i,coupon_id:s.couponId,status:s.drawn?"已领取":"未领取"}),a[s.couponId]=!0)})),e.setData({hasReportMv:a})})).exec()}})},doNothing:function(){},couponLimit:function(e){var t=e.currentTarget.dataset,n=t.index,o=t.tag,i=this.data,r=i.myCoupons,a=i.undrawnCoupons,s=o?r:a;s[n]&&(s[n].showRules=!s[n].showRules),o?this.setData({myCoupons:s}):this.setData({undrawnCoupons:s})},getEndTimeStr:function(e,t){var n=Math.floor(e/60/60/1e3),o=Math.floor(e/60/1e3%60),i=Math.floor(e/1e3%60);return{isMinuteCountDown:n>0&&o>0,end:0===n&&0===o&&0===i,str:t?n+"小时"+o+"分钟后过期":o+"分钟"+i+"秒后过期",hour:n,minute:o,second:i}},startCountDown:function(){var e=this.data,t=e.myCoupons,n=e.undrawnCoupons,o=t.concat(n);if(o&&o.length>0)for(var i=0;i<o.length;++i){if(3===o[i].endTimeInfo.endTimeType){var r=o[i].endTime-Date.now();if(r<0)break;r<432e5&&r>36e5?this.countDown(i,r,6e4,!0):r<36e5&&this.countDown(i,r,1e3)}}},countDown:function(e,t,n,o){var i=this,r=e,a=t,s=0,u=Date.now(),c=this.data,d=c.myCoupons,p=c.undrawnCoupons,l=d.concat(p),m=this.getEndTimeStr(a,o),h=m.minute,v=m.second,f=n;o&&(f=h>0?n+1e3*v:1e3*v,a-=1e3*v),l[r].timer=setTimeout((function e(){s++;var t=Date.now(),c=n-(t-(u+s*n)),p=i.getEndTimeStr(a,o),m=p.isMinuteCountDown,h=p.str,v=p.end;if(o&&!m)return clearInterval(l[r].timer),a-=1e3,void(l[r].timer=i.countDown(r,a,1e3));l[r].endTimeStr=h,i.setData({myCoupons:l.slice(0,d.length),undrawnCoupons:l.slice(d.length,l.length)}),v||(l[r].timer=setTimeout(e,c)),a-=n}),f)},clearCountDown:function(){var e=this.data,t=e.myCoupons,n=e.undrawnCoupons,o=t.concat(n);o&&o.length>0&&(o.forEach((function(e){e.timer&&(clearInterval(e.timer),e.timer=null)})),this.setData({myCoupons:o.slice(0,t.length),undrawnCoupons:o.slice(t.length,o.length)}))}}})}();
},{isPage:false,isComponent:true,currentFile:'components/deal-coupon-modal/index.js'});require("components/deal-coupon-modal/index.js");