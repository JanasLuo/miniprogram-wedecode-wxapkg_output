$gwx57_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_33 || [];
function gz$gwx57_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'activeUmpId']])
Z([3,'closeMarketingPagePop'])
Z([3,'onGoMarketingPage'])
Z([[7],[3,'detail']])
Z([[7],[3,'visible']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_33=true;
var x=['./packages/async-minor/components/shop-pop-manager/components/marketing-page/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_33_1()
var oLF=_mz(z,'a',['activeUmpId',0,'bind:close',1,'bind:gomarketing',1,'detail',2,'show',3],[],e,s,gg)
_(r,oLF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/marketing-page/index.wxml'] = [$gwx57_XC_33, './packages/async-minor/components/shop-pop-manager/components/marketing-page/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/marketing-page/index.wxml'] = $gwx57_XC_33( './packages/async-minor/components/shop-pop-manager/components/marketing-page/index.wxml' );
	;__wxRoute = "packages/async-minor/components/shop-pop-manager/components/marketing-page/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/shop-pop-manager/components/marketing-page/index.js";define("packages/async-minor/components/shop-pop-manager/components/marketing-page/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("YNSQ",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{YNSQ:function(e,t,a){a.r(t);var i=a("Fcif"),o=a("rqVN"),n=a("OPDa"),s=a("Jcqw"),r=a("RY8z"),d=a("1Uvd"),g=a("asq2"),p=a("JxL/"),c=a("Yfvy"),l=getApp(),{logger:u}=l;Object(o.b)({behaviors:[g.a,p.a],properties:{source:{type:Number,value:null},activeUmpId:{type:Number,value:0}},data:{visible:!1,detail:{}},attached(){this.cloudLoggerInfo=Object(c.b)("shop_ad_pop",Object(i.a)({},this.getCloudLoggerInfo("ump_conference"))),this.getMarketingConfig()},methods:{getMarketingConfig(){Object(s.a)().then(e=>{"1"===(null==e?void 0:e.bomb_window_enable)?(this.setYZData({visible:!0}),u&&u.log({et:"view",ei:"component_view",en:"组件曝光",params:{component:"popup_ad",banner_id:this.getBannerId()}}),u&&u.log({et:"view",ei:"Ad_view",en:"图片广告曝光",si:l.getKdtId(),params:Object(i.a)({component:"popup_ad"},this.cloudLoggerInfo)})):this.onOtherClose()}).catch(e=>{this.onOtherClose()})},getAdImageInfo:()=>"https://img01.yzcdn.cn/upload_files/2021/05/31/FmpGwix9FOK03HKKGxtM9TnGRrJM.gif",onGoMarketingPage(){u&&u.log({et:"click",ei:"Ad_Click",en:"图片广告打开次数",si:l.getKdtId(),params:Object(i.a)({component:"popup_ad"},this.cloudLoggerInfo)});var e="/packages/ext-marketing-page/index";this.data.activeUmpId&&(e=e+"?id="+this.data.activeUmpId),r.a.navigate({url:e})},closeMarketingPagePop(e){var{isClickClose:t}=e.detail||{};t?this.onClickClose():this.onOtherClose()},getBannerId:()=>n.a.getPageSpmTypeId()+"~popup_ad.0~0~"+Object(d.a)(8)}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/shop-pop-manager/components/marketing-page/index.js'});require("packages/async-minor/components/shop-pop-manager/components/marketing-page/index.js");