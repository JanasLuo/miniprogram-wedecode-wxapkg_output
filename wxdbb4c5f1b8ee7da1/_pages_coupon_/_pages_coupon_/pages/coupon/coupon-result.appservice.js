$gwx12_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_2 || [];
function gz$gwx12_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'status']],[1,'00']])
Z([3,'coupon-result'])
Z([[2,'==='],[[7],[3,'guideType']],[[6],[[7],[3,'GUIDE_TYPE']],[3,'MOVIECARD']]])
Z([[9],[[8],'movie',[[7],[3,'movie']]],[[8],'isUnWish',[[7],[3,'isUnWish']]]])
Z([3,'movieTipsCard'])
Z([[2,'!=='],[[7],[3,'guideType']],[[6],[[7],[3,'GUIDE_TYPE']],[3,'MOVIECARD']]])
Z([[8],'show',[[7],[3,'isPopWish']]])
Z([3,'guideB'])
Z([3,'initData'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'status']],[1,'01']],[1,1],[1,2]])
Z([[2,'||'],[[2,'=='],[[7],[3,'status']],[1,'01']],[[2,'=='],[[7],[3,'status']],[1,'02']]])
Z([[2,'=='],[[7],[3,'status']],[1,'03']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_2=true;
var x=['./pages/coupon/coupon-result.wxml','template/_pop_want-see.wxml','template/_movie-card.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_2_1()
var aDB=e_[x[0]].i
var tEB=e_[x[0]].j
_ai(aDB,x[1],e_,x[0],1,1)
_ai(aDB,x[2],e_,x[0],1,44)
var eFB=_v()
_(r,eFB)
if(_oz(z,0,e,s,gg)){eFB.wxVkey=1
var bGB=_n('view')
_rz(z,bGB,'class',1,e,s,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,2,e,s,gg)){oHB.wxVkey=1
var oJB=_v()
_(oHB,oJB)
var fKB=_oz(z,4,e,s,gg)
var cLB=_gd(x[0],fKB,e_,d_)
if(cLB){
var hMB=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
oJB.wxXCkey=3
cLB(hMB,hMB,oJB,gg)
gg.f=cur_globalf
}
else _w(fKB,x[0],1,1764)
}
var xIB=_v()
_(bGB,xIB)
if(_oz(z,5,e,s,gg)){xIB.wxVkey=1
}
oHB.wxXCkey=1
xIB.wxXCkey=1
_(eFB,bGB)
}
var oNB=_v()
_(r,oNB)
var cOB=_oz(z,7,e,s,gg)
var oPB=_gd(x[0],cOB,e_,d_)
if(oPB){
var lQB=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
oNB.wxXCkey=3
oPB(lQB,lQB,oNB,gg)
gg.f=cur_globalf
}
else _w(cOB,x[0],1,2679)
var aRB=_mz(z,'exception',['bindrefresh',8,'type',1,'visible',2],[],e,s,gg)
_(r,aRB)
var tSB=_n('loading')
_rz(z,tSB,'visible',11,e,s,gg)
_(r,tSB)
_ic(x[3],e_,x[0],e,s,r,gg);
eFB.wxXCkey=1
aDB.pop()
aDB.pop()
tEB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/coupon/coupon-result.wxml'] = [$gwx12_XC_2, './pages/coupon/coupon-result.wxml'];else __wxAppCode__['pages/coupon/coupon-result.wxml'] = $gwx12_XC_2( './pages/coupon/coupon-result.wxml' );
	;__wxRoute = "pages/coupon/coupon-result";__wxRouteBegin = true;__wxAppCurrentFile__="pages/coupon/coupon-result.js";define("pages/coupon/coupon-result.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var o in i)Object.prototype.hasOwnProperty.call(i,o)&&(t[o]=i[o])}return t},e=require("./_constant"),i=require("../../scripts/movie"),o=getApp(),s=require("../../scripts/utils"),n=s.getTodayLastSecond,a=s.formatDate;o.MoviePage({val_cid:"c_movie_wxsearchtanchuang",data:{SUB_ICON:e.SUB_ICON,MODAL_TIPS:e.MODAL_TIPS,status:"03",isPopWish:!1,GUIDE_TYPE:e.GUIDE_TYPE},onLoad:function(t){this.options=t,this.initData()},initData:function(){var t=this.options,i=t.movieId,s=void 0===i?"":i,n=t.guideType,a=void 0===n?e.GUIDE_TYPE.NUll:n,r=(a=parseInt(a))===e.GUIDE_TYPE.POP,c=o.store.get("coupon-subscribe-success-"+s);this.setData({subSuccess:c,isPopWish:r,guideType:a,movieId:s}),this.loadMovie(),this.drawCoupon()},drawCoupon:function(){var i=this,s=this.options,n=s.activityId,r=s.activityCode;n||r?o.checkLogin({success:function(){var s={channel_id:o.channelId,token:o.$user.token,uuid:o.$uuid,ci:o.getPropSafely("$location.city",o,1),cityId:o.getPropSafely("$location.city",o,1)};if(n&&(s.activityId=n),r&&(s.activityCode=r),i.options.authorization){var c=i.options;s=t({},s,{randKey:c.randKey,bizSource:c.bizSource,date:c.date,uniqueNo:c.uniqueNo,authorization:c.authorization})}o.request().post("/market/user/center/draw.json").header({uuid:o.$uuid}).send(s).host("api").end().then((function(t){return t.body})).then((function(t){var o=t.success,s=t.code,n=t.data,r=void 0===n?{}:n,c=[];if(o&&r.couponList){var u=!0,h=!1,d=void 0;try{for(var v,p=r.couponList[Symbol.iterator]();!(u=(v=p.next()).done);u=!0){var f=v.value;if(0===f.soldStatus){var l=a(new Date(f.beginTime),"yyyy.MM.dd"),m=a(new Date(f.endTime),"yyyy.MM.dd"),_=+new Date;l.slice(0,4)===m.slice(0,4)&&(m=m.slice(5)),f.expireTime="有效期"+l+"-"+m,_<f.beginTime?(f.status=0,f.buttonUrl=f.toCheckUrl):_>=f.beginTime&&_<f.endTime?(f.status=1,f.buttonUrl=f.toUseUrl):f.status=2,f.value=f.value/(4===f.type?1e3:100),f.priceLimit=f.priceLimit?"满"+f.priceLimit/100+"元可用":"无门槛",c.push(f)}}}catch(t){h=!0,d=t}finally{try{!u&&p.return&&p.return()}finally{if(h)throw d}}}0!==s||o||(s=99),i.setData({status:"00",couponList:c,message:e.MESSAGE_MAP[s]||e.MESSAGE_MAP[99]})})).catch((function(t){i.setData({status:"00",message_icon:e.MESSAGE_MAP[99]})}))}}):this.setData({status:"01"})},loadMovie:function(){var o=this,s=this.options,n=s.movieId,a=s.jumpUrl,r=s.btnText;n?(0,i.movie)(n).then((function(i){var s=i.wishst,c=i.onSale,u=!s,h=e.BTN_TYPES.DETAIL;a?h=t({},e.BTN_TYPES.CUSTOM,{url:decodeURIComponent(a)}):c&&(h=e.BTN_TYPES.BUY),r&&(h=t({},h,{text:r})),o.setData({movieId:n,movie:i,isUnWish:u,btn_info:h})})):this.setData({btn_info:e.BTN_TYPES.HOTLIST})},toBuy:function(){var t=this.options.movieId,i=this.data.btn_info,s=i.url,n=(void 0===s?"":s).replace("${id}",t);o.goto(n),i.status===e.BTN_TYPES.HOTLIST.status&&(o.$cinema_activeTab=1)},subscribeMessage:function(){var t=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,i){return function o(s,n){try{var a=e[s](n),r=a.value}catch(t){return void i(t)}if(!a.done)return Promise.resolve(r).then((function(t){o("next",t)}),(function(t){o("throw",t)}));t(r)}("next")}))}}(regeneratorRuntime.mark((function i(){var s;return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return i.next=2,t.requestSubscribeMessage({tplKey:"search_coupon",biz:"other",scene:"",isShowGuide:!0,isShowReOpenGuide:!0,guideText:"设置提醒，不错过任何优惠"}).catch((function(t){return t}));case 2:(s=i.sent).success?t.getAlwaysSubscribe("module").then((function(i){if(i&&i.mainSwitch){var a=[],r=[],c=!1;if(e.TPLS.forEach((function(t){i[t]&&(1===i[t]?a.push(t):2===i[t]&&r.push(t),c=!0)})),!c&&s.oneMoreAccept||c&&a.length>0){t.toast("订阅成功"),t.setData({subSuccess:!0});var u=t.options.movieId,h=void 0===u?"":u,d=n();o.store.set("coupon-subscribe-success-"+h,!0,{expires:d})}else c||s.oneMoreAccept?r.length&&t.showSubscribeMessageGuide(1,"您需要开启订阅设置，才可接受消息哦！",!1):t.toast("订阅失败")}})).catch((function(e){return t.toast("订阅失败")})):s.errCode&&20004===s.errCode&&t.toast("订阅失败");case 4:case"end":return i.stop()}}),i,t)})))()},cancelWishTap:function(){this.setData({isPopWish:!1,isAutoWish:!1})},wishTap:function(){this.wish("b_movie_popupwant_mc"),this.setData({isPopWish:!1})},wish:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"b_movie_couponwant_mc",s=this.options.movieId,n=void 0===s?"":s;n&&(this.stats(e,{movie_id:n},"c_movie_wxsearchtanchuang"),o.checkLogin({success:function(){(0,i.movieWish)({method:"post",movieId:n,bid:e,pageCid:"c_movie_wxsearchtanchuang"}).then((function(e){e.data.id>0&&t.setData({isUnWish:!1})})).catch((function(e){return t.reportError(e)}))}}))},wishAndSubscribe:function(){this.wish("b_movie_activitycardwant_mc"),this.subscribeMessage()},cancelToast:function(){wx.hideToast(),wx.showToast({title:"已经标记想看啦，不能再点啦",icon:"success",duration:1e3})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/coupon/coupon-result.js'});require("pages/coupon/coupon-result.js");