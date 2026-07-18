$gwx25_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_9 || [];
function gz$gwx25_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_9=true;
var x=['./pages/item/components/family-list/family-list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_9_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item/components/family-list/family-list.wxml'] = [$gwx25_XC_9, './pages/item/components/family-list/family-list.wxml'];else __wxAppCode__['pages/item/components/family-list/family-list.wxml'] = $gwx25_XC_9( './pages/item/components/family-list/family-list.wxml' );
	;__wxRoute = "pages/item/components/family-list/family-list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item/components/family-list/family-list.js";define("pages/item/components/family-list/family-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var o={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(o[e]=t[e]);return o.default=t,o}var o=require("../../../../bases/component.js"),e=t(require("../../../../common/toast/toast.js")),n=require("../../../../common/utils"),s=require("../../common/js/util/util.js"),i=t(require("../../common/constants/ptag-constants")),r=require("../../common/js/model/base-model.js"),a=t(require("../../../../common/login/loginv1.js")),c=t(require("../../common/constants/stream-constants.js"));new o.JDComponent({properties:{skinStyle:String,skuId:String,className:String,familyListState:Boolean},behaviors:[],data:{addStatus:!1},observers:{skuId:function(){this._init()}},ready:function(){this.onHandleList=(0,n.throttle)(this.onHandleList,500)},methods:{_init:function(){var t=this.data.familyListState;this.setData({addStatus:t}),s.reporter.reportExposure(t?i.EXP_FAMILY_ENTER_IN:i.EXP_FAMILY_ENTER_NOT_IN)},_showDiaLog:function(t){var o=this;this.triggerEvent("showDialog",{show:!0,selfIconCls:"icon_success",hideClose:!0,useNewStyle:!0,msg:"该商品已"+(t?"加入":"移出")+"家庭清单",confirmBtnTxt:"查看清单",cancelBtnTxt:"关闭",onConfirm:function(){(0,s.gotoUrl)(o,{url:"/pages/family/pages/shoppingList/shoppingList"}),s.reporter.reportClick(t?i.CLICK_FAMILY_CONFIRM_ADD_ENTER:i.CLICK_FAMILY_CONFIRM_REMOVE_ENTER)},onCancel:function(){s.reporter.reportClick(t?i.CLICK_FAMILY_CONFIRM_ADD_CLOSE:i.CLICK_FAMILY_CONFIRM_REMOVE_CLOSE)}})},onHandleList:function(){var t=this,o=this.data,n=o.skuId,u=o.addStatus;s.ZwReport.click({pageId:c.PAGEID,eid:c.CLICK_FAMILYLIST,eparam:{mainsku:this.data.skuId}}),u?(0,r.removeFamilyList)(n).then(function(o){o&&1==o.success?(t.setData({addStatus:!1}),t._showDiaLog(!1),s.reporter.reportExposure(i.EXP_FAMILY_CONFIRM_REMOVE)):o&&"302"==o.code?a.doLogin({loginColor:{biz:"golden-trade"}}).then(function(){t.onHandleList()}).catch(function(t){console.log(t)}):e.show({icon:"none",content:o.message||"系统出错啦，请稍后再试"})}).catch(function(t){e.show({icon:e.ICON.WARNING,content:"移除失败,请稍后再试"})}):(0,r.addFamilyList)(n).then(function(o){o&&1==o.success?(t.setData({addStatus:!0}),t._showDiaLog(!0),s.reporter.reportExposure(i.EXP_FAMILY_CONFIRM_ADD)):o&&"302"==o.code?a.doLogin({loginColor:{biz:"golden-trade"}}).then(function(){t.onHandleList()}).catch(function(t){console.log(t)}):e.show({icon:"none",content:o.message||"系统出错啦，请稍后再试"})}).catch(function(t){e.show({icon:e.ICON.WARNING,content:"加入失败,请稍后再试"})}),s.reporter.reportClick(u?i.CLICK_FAMILY_ENTER_IN:i.CLICK_FAMILY_ENTER_NOT_IN)}}});
},{isPage:false,isComponent:true,currentFile:'pages/item/components/family-list/family-list.js'});require("pages/item/components/family-list/family-list.js");