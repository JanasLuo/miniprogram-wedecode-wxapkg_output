$gwx1_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_6 || [];
function gz$gwx1_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!'],[[7],[3,'networkAwait']]],[[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z([[7],[3,'text']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_6=true;
var x=['./publicPackage/pages/select-car-model/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_6_1()
var tSB=_v()
_(r,tSB)
if(_oz(z,0,e,s,gg)){tSB.wxVkey=1
var eTB=_n('no-data')
_rz(z,eTB,'text',1,e,s,gg)
_(tSB,eTB)
}
tSB.wxXCkey=1
tSB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/select-car-model/index.wxml'] = [$gwx1_XC_6, './publicPackage/pages/select-car-model/index.wxml'];else __wxAppCode__['publicPackage/pages/select-car-model/index.wxml'] = $gwx1_XC_6( './publicPackage/pages/select-car-model/index.wxml' );
	;__wxRoute = "publicPackage/pages/select-car-model/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/select-car-model/index.js";define("publicPackage/pages/select-car-model/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../@babel/runtime/helpers/objectSpread2"),r=s(require("../../../requests/request.js")),n=s(require("../../../utils/debounce.js"));function s(e){return e&&e.__esModule?e:{default:e}}var i=getApp().AH_STAT,c=0;Page({data:{isIphoneX:!0,networkAwait:!0,networkFailed:!1,options:"",brandid:"",seriesid:"",list:[],text:"暂无车型",pagetype:"",needAllOption:"",styleName:"",extentName:"",selectYearIndex:0},onLoad:function(e){var t=this;i.Page.init({seriesid:e.seriesid,seriesname:e.seriesname});var a=e.brandid,r=e.brandname,n=e.seriesid,s=e.seriesname,c=e.specid,o=e.extentName,d=e.styleName,l=e.needAllOption,u=e.pagetype,p="暂无车型";"eva"===u&&(p="此车其他车型暂无估值"),this.setData({brandid:a,pagetype:u,brandname:r||"",seriesid:n,seriesname:s||"",current:c?parseInt(c):0,extentName:o,styleName:d,needAllOption:l,text:p},(function(){t.getBaseData()}))},onReady:function(){},onReload:function(){var e=this;this.setData({networkAwait:!0,networkFailed:!1},(function(){e.getBaseData()}))},allTap:(0,n.default)((function(){this.tapSelectSpec({currentTarget:{dataset:{item:{id:0,name:"全部车型",price:""}}}})}),300),tapSelectSpec:(0,n.default)((function(e){var t=this.data,r=t.brandid,n=t.brandname,s=t.seriesid,c=t.seriesname,o=t.pagetype,d=e.currentTarget.dataset.item,l={brandid:r,brandname:n,seriesid:s,seriesname:c,specid:d.id,specname:d.specsname,specprice:d.factoryprice};i.Event.stat("evt","click","gzt_select_spec_click",l);var u=1;r&&(u=3);var p=getCurrentPages();p[p.length-u-1].setData({selectedSpec:a(a({},l),{},{pagetype:o})}),wx.navigateBack({delta:u})}),300),getBaseData:function(){var a=this;return t(e().mark((function t(){var n,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=a.data.seriesid,e.prev=1,e.next=4,r.default.getSpec({data:{sid:n}});case 4:0==(s=e.sent).returncode&&s.result?a.setData({list:s.result,networkAwait:!1}):a.setData({networkAwait:!1,networkFailed:!0}),e.next=13;break;case 8:e.prev=8,e.t0=e.catch(1),console.log("选择车型："),console.error(e.t0),a.setData({networkAwait:!1,networkFailed:!0});case 13:case"end":return e.stop()}}),t,null,[[1,8]])})))()},onPageScroll:function(e){c=e.scrollTop},typeClick:function(e){var t=e.currentTarget.dataset.index,a=wx.createSelectorQuery();a.select("#year".concat(t)).boundingClientRect(),a.exec((function(e){wx.pageScrollTo({scrollTop:parseInt(c+e[0].top-60),duration:300})})),this.setData({selectYearIndex:t})}});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/select-car-model/index.js'});require("publicPackage/pages/select-car-model/index.js");