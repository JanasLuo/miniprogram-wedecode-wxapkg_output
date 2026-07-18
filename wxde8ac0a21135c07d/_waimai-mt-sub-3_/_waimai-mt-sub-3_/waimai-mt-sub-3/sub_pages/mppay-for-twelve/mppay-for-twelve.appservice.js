$gwx68_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx68_XC_51 || [];
function gz$gwx68_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx68_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx68_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx68_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx68_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx68_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx68_XC_51=true;
var x=['./waimai-mt-sub-3/sub_pages/mppay-for-twelve/mppay-for-twelve.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx68_XC_51_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx68_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx68_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-3/sub_pages/mppay-for-twelve/mppay-for-twelve.wxml'] = [$gwx68_XC_51, './waimai-mt-sub-3/sub_pages/mppay-for-twelve/mppay-for-twelve.wxml'];else __wxAppCode__['waimai-mt-sub-3/sub_pages/mppay-for-twelve/mppay-for-twelve.wxml'] = $gwx68_XC_51( './waimai-mt-sub-3/sub_pages/mppay-for-twelve/mppay-for-twelve.wxml' );
	;__wxRoute = "waimai-mt-sub-3/sub_pages/mppay-for-twelve/mppay-for-twelve";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-3/sub_pages/mppay-for-twelve/mppay-for-twelve.js";define("waimai-mt-sub-3/sub_pages/mppay-for-twelve/mppay-for-twelve.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../waimai-mt/mt-app-adaptor.js"),t=e.Page,a=e.wx,r=require("../../../waimai-mt/npm/babel/runtime7_2_0/helpers/interopRequireDefault.js"),i=r(require("../../../waimai-mt/npm/babel/runtime7_2_0/regenerator/index.js")),n=r(require("../../../waimai-mt/npm/babel/runtime7_2_0/helpers/extends.js")),s=r(require("../../../waimai-mt/npm/babel/runtime7_2_0/helpers/objectWithoutPropertiesLoose.js")),u=["mini_url"],m=require("../../../waimai-mt/utils/mix.js"),o=require("../base.js"),c=require("../../../waimai-mt/api/wx.js").requestPayment,p=require("../../../waimai-mt/utils/mtpay.js"),l=p.mtpay,d=p.isMtpay,w=a.getStorageSync;t(m(o({needLocation:!1,joinParams:function(e){if(!e)return"";var t=[];return Object.keys(e).forEach((function(a){t.push(a+"="+e[a])})),t.join("&")},reload:function(e){var t,r,m,o,p,b;return i.default.async((function(_){for(;;)switch(_.prev=_.next){case 0:t=e.order_view_id,r="";try{r=JSON.parse(decodeURIComponent(e.mini_url))}catch(e){}if(e.mini_url,m=(0,s.default)(e,u),o=w("ENV"),p="https://i.waimai.meituan.com","qa"===o?p="https://i.waimai.test.sankuai.com":"st"===o&&(p="https://i.waimai.st.meituan.com"),b=p+"/node/doubletwelve/paysuccess?order_id="+t+"&"+this.joinParams(m),!d(r)||"qa"!==w("ENV")){_.next=13;break}return l((0,n.default)({},r,{pay_success_url:"/pages/web-view/web-view?type=REDIRECT&redirectUrl="+encodeURIComponent(b)})),_.abrupt("return");case 13:if(_.prev=13,"qa"===w("ENV")){_.next=17;break}return _.next=17,i.default.awrap(c(r));case 17:a.redirectTo({url:"/pages/web-view/web-view?type=REDIRECT&redirectUrl="+encodeURIComponent(b)}),_.next=24;break;case 20:_.prev=20,_.t0=_.catch(13),_.t0&&"您已取消支付"===_.t0.message&&a.navigateBack({delta:1});case 24:case"end":return _.stop()}}),null,this,[[13,20]])},onLoad:function(e){this.reload(e)}}),o));
},{isPage:true,isComponent:true,currentFile:'waimai-mt-sub-3/sub_pages/mppay-for-twelve/mppay-for-twelve.js'});require("waimai-mt-sub-3/sub_pages/mppay-for-twelve/mppay-for-twelve.js");