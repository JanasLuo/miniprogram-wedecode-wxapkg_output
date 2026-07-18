$gwx_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_30 || [];
function gz$gwx_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hideClick'])
Z([[7],[3,'safeArea']])
Z([[7],[3,'popupShow']])
Z([3,'获取底价'])
Z([[7],[3,'zIndex']])
Z([[6],[[7],[3,'rcmList']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_30=true;
var x=['./component/app-inquiry-presell/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_30_1()
var hOG=_mz(z,'auto-popup',['bind:close',0,'safeArea',1,'show',1,'title',2,'zIndex',3],[],e,s,gg)
var oPG=_v()
_(hOG,oPG)
if(_oz(z,5,e,s,gg)){oPG.wxVkey=1
}
oPG.wxXCkey=1
_(r,hOG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/app-inquiry-presell/index.wxml'] = [$gwx_XC_30, './component/app-inquiry-presell/index.wxml'];else __wxAppCode__['component/app-inquiry-presell/index.wxml'] = $gwx_XC_30( './component/app-inquiry-presell/index.wxml' );
	;__wxRoute = "component/app-inquiry-presell/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/app-inquiry-presell/index.js";define("component/app-inquiry-presell/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/objectSpread2"),r=require("../../@babel/runtime/helpers/toConsumableArray"),t=require("../../@babel/runtime/helpers/regeneratorRuntime"),s=require("../../@babel/runtime/helpers/asyncToGenerator"),i=u(require("../../service/location.js")),n=u(require("../../utils/debounce.js")),a=u(require("../../requests/request.js")),c=u(require("../app-inquiry-merge/inquiry.js")),o=require("../../utils/ImageCommon.js");function u(e){return e&&e.__esModule?e:{default:e}}var d=[{cityId:0,seriesId:110,specId:62096,seriesName:"凯美瑞",seriesLogo:"https://car2.autoimg.cn/cardfs/series/g10/M0B/7F/E2/144x108_c42_autohomecar__ChsE8WA0sDaARvQBAAcUKTifqbk418.png",seriesPrice:"14.38万起"},{cityId:0,seriesId:5761,specId:49505,seriesName:"宋PLUS新能源",seriesLogo:"https://car2.autoimg.cn/cardfs/series/g28/M0B/96/30/144x108_c42_autohomecar__CjIFVGSC0dmAMqPnAAjIiSN4DZg254.png",seriesPrice:"13.88万起"},{cityId:0,seriesId:6643,specId:64496,seriesName:"问界M7",seriesLogo:"https://car2.autoimg.cn/cardfs/series/g30/M00/21/44/144x108_c42_autohomecar__ChwFlGLHmjeAJovFAAkEQ10kLUc891.png",seriesPrice:"24.98万起"}];Component({behaviors:[c.default],options:{addGlobalClass:!0,pureDataPattern:/^_/},properties:{zIndex:{type:Number,value:2e3}},data:{linkid:"",popupShow:!1,seriesInfo:null,rcmList:[]},lifetimes:{attached:function(){var e=this;return s(t().mark((function r(){var s;return t().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:s=getCurrentPages(),e._page=s[s.length-1];case 2:case"end":return r.stop()}}),r)})))()}},pageLifetimes:{show:function(){this.data.popupShow&&this.compPageShow&&this.compPageShow()}},methods:{showClick:function(){var e=arguments,r=this;return s(t().mark((function s(){var n,a,c,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.length>0&&void 0!==e[0]?e[0]:null,console.log("getCurrent询价弹窗展示: ",n),t.next=4,i.default.getArea();case 4:a=t.sent,c=a.cityid,(o=n.seriesInfo?n.seriesInfo.seriesId:n.seriesid||0)||console.warn("车系id不能为空"),r.setData({popupShow:!0,seriesInfo:n.seriesInfo?n.seriesInfo:null,linkid:n.linkid}),n.seriesInfo||r.getSeriesInfo(c,o),r.data.rcmList.length&&r.data.rcmList[0].cityId==c?r.inquiryButtonShow():r.getRcmList(c,o);case 11:case"end":return t.stop()}}),s)})))()},hideClick:(0,n.default)((function(){this.setData({popupShow:!1})})),seriesTap:(0,n.default)((function(e){var r=e.currentTarget.dataset.index,t=this.data.rcmList[r];getApp().AH_STAT.Event.stat("evt","click","auto_selection_series_presale_price_recommend_click",{seriesid:t.seriesId,specid:t.specId}),wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(t.seriesId)})})),inquiryTap:(0,n.default)((function(e){var r=e.currentTarget.dataset.index,t=this.data.rcmList[r];getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{seriesid:t.seriesId,specid:t.specId,linkid:this.data.linkid}),this.hideClick(),getApp().inquiry({linkid:this.data.linkid,seriesid:t.seriesId,specid:t.specId})})),getSeriesInfo:function(e,r){var i=this;return s(t().mark((function s(){var n,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,a.default.getSeriesInfoById({data:{seriesid:r,cityId:e}});case 3:if(!(n=t.sent).returncode){t.next=6;break}throw n;case 6:c=n.result,i.setData({seriesInfo:{seriesId:c.id,seriesName:c.name,seriesPrice:c.price,seriesLogo:c.transparentphone}}),t.next=12;break;case 10:t.prev=10,t.t0=t.catch(0);case 12:case"end":return t.stop()}}),s,null,[[0,10]])})))()},getRcmList:function(i,n){var c=this;return s(t().mark((function s(){var u,p;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return u=[],t.prev=1,t.next=4,a.default.getRcmSeriesList({data:{cityId:i,seriesId:n,_appId:"miniprogram",windowType:12,returnCount:3}});case 4:if(!(p=t.sent).returncode&&p.result&&p.result.recommedList&&p.result.recommedList.length){t.next=7;break}throw p;case 7:u=r(p.result.recommedList),t.next=13;break;case 10:t.prev=10,t.t0=t.catch(1),console.error("获取推荐车失败: ",t.t0);case 13:console.log("获取推荐车: ",u),c.setData({rcmList:u.length?u.map((function(e){return{cityId:i,seriesId:e.seriesId,specId:e.specId,seriesName:e.seriesName,seriesLogo:o.ImageCommon.ConvartImage(e.seriesLogo,"144x108_c42_"),seriesPrice:e.priceFormat}})):d.map((function(r){return e(e({},r),{},{cityId:i})}))},(function(){c.inquiryButtonShow()}));case 15:case"end":return t.stop()}}),s,null,[[1,10]])})))()},inquiryButtonShow:function(){var e=this;this.data.rcmList.map((function(r,t){getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{position:t,seriesid:r.seriesId,linkid:e.data.linkid})}))}}});
},{isPage:false,isComponent:true,currentFile:'component/app-inquiry-presell/index.js'});require("component/app-inquiry-presell/index.js");