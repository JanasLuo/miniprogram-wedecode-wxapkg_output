$gwx25_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_2 || [];
function gz$gwx25_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'promotionBanner']],[3,'bannerImg']])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_2=true;
var x=['./pages/item/components/banner-atmosphere-pg/banner-atmosphere-pg.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_2_1()
var fE=_v()
_(r,fE)
if(_oz(z,0,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item/components/banner-atmosphere-pg/banner-atmosphere-pg.wxml'] = [$gwx25_XC_2, './pages/item/components/banner-atmosphere-pg/banner-atmosphere-pg.wxml'];else __wxAppCode__['pages/item/components/banner-atmosphere-pg/banner-atmosphere-pg.wxml'] = $gwx25_XC_2( './pages/item/components/banner-atmosphere-pg/banner-atmosphere-pg.wxml' );
	;__wxRoute = "pages/item/components/banner-atmosphere-pg/banner-atmosphere-pg";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item/components/banner-atmosphere-pg/banner-atmosphere-pg.js";define("pages/item/components/banner-atmosphere-pg/banner-atmosphere-pg.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}var r=require("../../../../bases/component.js"),t=e(require("../../../../common/fe_helper")),n=require("../../common/js/util/util"),o=e(require("../../common/constants/ptag-constants")),i=function(e){return e&&e.__esModule?e:{default:e}}(require("../../common/js/behaviors/component.js")),p=null;new r.JDComponent({properties:{skinStyle:String,pgBanner:Object,promotionBanner:Object,fanxian:Object,priceLabel:String,price:String,newerPrice:String,linePrice:String,singlePrice:String,afterDiscount:Object,launchAppParameter:String},behaviors:[i.default],data:{timeObj:{},shareFromJxapp:getApp()&&getApp().isAppShare&&getApp().isAppShare.fromJxapp},observers:{pgBanner:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(p&&(this.$clearTimeout(p),this.setData({timeObj:{}})),e&&e.remain>0){var r=parseInt(t.getServerTime()/1e3)+parseInt(e.remain);this._initTimer(r)}this._reportExp()}},methods:{_reportExp:function(){var e=(0,n.getProp)(this.data,"pgBanner.bannerType");1==e?n.reporter.reportExposure(o.EXP_BIPIN_BANNER):2==e?n.reporter.reportExposure(o.EXP_BELT_LANEWERTUAN):3==e?n.reporter.reportExposure(o.EXP_BELT_NEWERTUAN):5==e||9==e?n.reporter.reportExposure(o.EXP_BELT_BUTIE):4==e?n.reporter.reportExposure(o.EXP_BELT_GAOFAN):6==e&&n.reporter.reportExposure(o.EXP_BELT_QUANFAN)},_initTimer:function(e){var r=this,o=parseInt(t.getServerTime()/1e3),i=e-o;i<=0?this.triggerEvent("countDownOver"):(this.setData({timeObj:(0,n.getTimeDetail)(i)}),p=this.$setTimeout(function(){r._initTimer(e)},1e3))},onShowGwfxTips:function(){this.triggerEvent("onShowGwfxTips")},onGoActiveEntry:function(e){var r=e.currentTarget.dataset.tourl;1==(0,n.getProp)(this.data,"pgBanner.bannerType")&&n.reporter.reportClick(o.CLICK_BIPIN_BANNER_ICON),r&&(0,n.gotoUrl)(this,{url:r})},onLaunchAppError:function(){this.triggerEvent("onHandleKlDownload")},onShowDiscountLayer:function(){this.triggerEvent("onShowDiscountLayer")}}});
},{isPage:false,isComponent:true,currentFile:'pages/item/components/banner-atmosphere-pg/banner-atmosphere-pg.js'});require("pages/item/components/banner-atmosphere-pg/banner-atmosphere-pg.js");