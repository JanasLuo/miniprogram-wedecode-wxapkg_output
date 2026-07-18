$gwx42_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_22 || [];
function gz$gwx42_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_22=true;
var x=['./pages/xuanfa/component/celebrity-booking-modal/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_22_1()
var cRQ=_v()
_(r,cRQ)
if(_oz(z,0,e,s,gg)){cRQ.wxVkey=1
}
cRQ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/celebrity-booking-modal/_index.wxml'] = [$gwx42_XC_22, './pages/xuanfa/component/celebrity-booking-modal/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/celebrity-booking-modal/_index.wxml'] = $gwx42_XC_22( './pages/xuanfa/component/celebrity-booking-modal/_index.wxml' );
	;__wxRoute = "pages/xuanfa/component/celebrity-booking-modal/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/component/celebrity-booking-modal/_index.js";define("pages/xuanfa/component/celebrity-booking-modal/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(t[a]=i[a])}return t},e=require("../../constant/_image"),i=require("../../constant/_celebrity"),a=require("../../_utils"),o=require("../../_celebrity"),r=getApp();r.MovieComponent({data:{closeIcon:e.closeIcon,isShow:!1,isShowActivityInfoView:!1,isShowTimeoutView:!1},methods:{showModal:function(e){var o=this,s=e.findShowStatus,c=e.lockSubmitOrderStatus,n=e.remainSecond,S=e.findShowCount,u=e.movieName,l=e.roleName,d=e.roleModifier,T=e.condition,m=e.celebrityAvatar,f=T||{},v=f.cityName,_=f.showTimeType,h=f.dateRangeStart,I=f.dateRangeEnd,D=!1,C="";if(s===i.FIND_SHOW_STATUS.WILL_START||s===i.FIND_SHOW_STATUS.FINDING)e.leftStatusDesc="正在为您搜索最优场次，是否继续包场",C="巡场中";else{if(s!==i.FIND_SHOW_STATUS.SUCCESS)return;0===S?(e.leftStatusDesc="正在为您搜索最优场次，是否继续包场",C="巡场中"):D=!0}if(D)if(c===i.LOCK_SUBMIT_STATUS.WILL_START||c===i.LOCK_SUBMIT_STATUS.LOCKING)e.leftStatusDesc="已为您找到",e.centerStatusDesc=(S||0)+"个最优场次，",e.RightStatusDesc="是否继续包场",C="锁座中，已有场次";else{if(c!==i.LOCK_SUBMIT_STATUS.LOCK_SUCCESS)return;if(n<=0)return;e.leftStatusDesc="已为您锁定场次座位，请在",e.centerStatusDesc=(0,a.formatCountdownTime)(n,!1),e.RightStatusDesc="内支付完成",C="锁座完成，待支付"}if(e.movieNameDesc="《"+u+"》",e.conditionDesc=i.SHOW_TIME_TYPE_DESC[_],l&&(e.movieNameDesc="《"+u+"》"+(d||"")+" "+(l||"")),v&&(e.conditionDesc=v+"/"+i.SHOW_TIME_TYPE_DESC[_]),h&&I){var w=h+"~"+I;h===I&&(w=h),e.conditionDesc=e.conditionDesc+"/"+w}m&&(e.celebrityAvatarUrl=r.img(m,110,110)),this.stats("view","b_movie_netrtjwd_mv",{status:C}),this.setData(t({isShow:!0,isShowActivityInfoView:!0},e),(function(){o.updatePayTime()}))},updatePayTime:function(){var t=this;this.timer&&(clearInterval(this.timer),this.timer=null),this.timer=setInterval((function(e){var o=t.data,r=o.lockSubmitOrderStatus,s=o.remainSecond,c=o.centerStatusDesc;r===i.LOCK_SUBMIT_STATUS.LOCK_SUCCESS&&(s>0?(s-=1,c=(0,a.formatCountdownTime)(s,!1),t.setData({remainSecond:s,centerStatusDesc:c})):(clearInterval(t.timer),t.setData({isShowActivityInfoView:!1,isShowTimeoutView:!0,lockSubmitOrderStatus:i.LOCK_SUBMIT_STATUS.LOCK_FAIL})))}),1e3)},onCancelActivityClick:function(){var t=this.data.activityCode;this.closeModal(),(0,o.cancelActivity)(t)},gotoActivityDetail:function(){var t=this.data,e=t.activityCode,i=t.orderId,a=t.dealId,o=t.totalTicketNumber;if(this.closeModal(),i)r.goto("/pages/xuanfa/celebrity/order-detail?orderId="+i);else{var s="activityCode="+e+"&dealId="+a+"&ticketNumber="+o;r.goto("/pages/xuanfa/celebrity/order-page?"+s)}},closeModal:function(){this.setData({isShow:!1,isShowActivityInfoView:!1,activityInfo:{}})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/xuanfa/component/celebrity-booking-modal/_index.js'});require("pages/xuanfa/component/celebrity-booking-modal/_index.js");