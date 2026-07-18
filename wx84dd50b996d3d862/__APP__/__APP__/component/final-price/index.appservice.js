$gwx_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_54 || [];
function gz$gwx_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'cardObj']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_54=true;
var x=['./component/final-price/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_54_1()
var a4K=_v()
_(r,a4K)
if(_oz(z,0,e,s,gg)){a4K.wxVkey=1
}
a4K.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/final-price/index.wxml'] = [$gwx_XC_54, './component/final-price/index.wxml'];else __wxAppCode__['component/final-price/index.wxml'] = $gwx_XC_54( './component/final-price/index.wxml' );
	;__wxRoute = "component/final-price/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/final-price/index.js";define("component/final-price/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),i=(e=require("../../requests/request.js"))&&e.__esModule?e:{default:e};var n,a=require("../../service/location");function s(e){return new Promise((function(t,r){i.default.getClubSeriesInfo(e).then((function(e){0==e.returncode&&e.result.dealerInfo?t(e.result):r("发生错误")})).catch((function(e){r(e)}))}))}Component({properties:{cityname:String,eventid:String,cityName:String,seriesid:Number,linkId:String},data:{cityInfo:{}},lifetimes:{attached:(n=r(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:this.getBaseInfo();case 1:case"end":return e.stop()}}),e,this)}))),function(){return n.apply(this,arguments)}),detached:function(){this.__observerCard&&this.__observerCard.disconnect()}},pageLifetimes:{show:function(){this.getBaseInfo()}},methods:{getBaseInfo:function(){var e=this;return r(t().mark((function r(){var i,n,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=e,t.prev=1,t.next=4,a.getArea();case 4:if((n=t.sent).cityid!==e.data.cityInfo.cityid){t.next=7;break}return t.abrupt("return");case 7:i.data.cityInfo=JSON.parse(JSON.stringify(n)),c=n.cityid,s({data:{bbsId:i.data.seriesid,seriesId:i.data.seriesid,cityId:c||110100}}).then((function(e){var t=e.dealerInfo;i.setData({cardObj:{maintitle:t.mainTitle,lastprice:t.lastMonthDealPriceFormat.replace(/起/,""),subtitle:t.subTitle}},(function(){i.observerInquiry()})),i.triggerEvent("handleDisTop")})).catch((function(e){i.setData({cardObj:!1})})),t.next=16;break;case 13:t.prev=13,t.t0=t.catch(1),console.log(t.t0);case 16:case"end":return t.stop()}}),r,null,[[1,13]])})))()},observerInquiry:function(){var e=this;this.__observerCard=wx.createIntersectionObserver(this),this.__observerCard.relativeToViewport({top:-80,bottom:-80}).observe(".inquiry-box",(function(t){if(0!=t.intersectionRatio){var r=e.data,i=r.seriesid,n=r.linkId;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:n,seriesid:i})}}))},toJiSuan:function(e){var t=e.currentTarget.dataset.seriesid,r=this.data.linkId;getApp().inquiry({windowType:-1,seriesid:t,linkid:r}),function(e,t){try{getApp().ah_stat().Event.stat("evt","click","".concat(t),"".concat(e))}catch(e){console.warn(e)}}("".concat(t),"chexi_cjj_click"),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:r,seriesid:t})}}});
},{isPage:false,isComponent:true,currentFile:'component/final-price/index.js'});require("component/final-price/index.js");