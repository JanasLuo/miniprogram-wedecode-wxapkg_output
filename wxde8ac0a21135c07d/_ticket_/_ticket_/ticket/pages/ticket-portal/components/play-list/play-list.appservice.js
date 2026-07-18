$gwx78_XC_126=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_126 || [];
function gz$gwx78_XC_126_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_126_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_126_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_126_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'gotoPlayList'])
Z([3,'play-list'])
Z([3,'play-list-image'])
Z([3,'true'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'playListData']],[3,'imgUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_126_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_126_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_126=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_126=true;
var x=['./ticket/pages/ticket-portal/components/play-list/play-list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_126_1()
var xWHB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oXHB=_mz(z,'image',['class',2,'lazyLoad',1,'mode',2,'src',3],[],e,s,gg)
_(xWHB,oXHB)
_(r,xWHB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_126";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_126();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/pages/ticket-portal/components/play-list/play-list.wxml'] = [$gwx78_XC_126, './ticket/pages/ticket-portal/components/play-list/play-list.wxml'];else __wxAppCode__['ticket/pages/ticket-portal/components/play-list/play-list.wxml'] = $gwx78_XC_126( './ticket/pages/ticket-portal/components/play-list/play-list.wxml' );
	;__wxRoute = "ticket/pages/ticket-portal/components/play-list/play-list";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/pages/ticket-portal/components/play-list/play-list.js";define("ticket/pages/ticket-portal/components/play-list/play-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,i=(t=require("../../../../common/WXAPI"))&&t.__esModule?t:{default:t},e=require("../../../../common/tool/img-filter");function o(){return(o=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var e=arguments[i];for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o])}return t}).apply(this,arguments)}Component({properties:{playListInfo:{type:Object,default:{}},poiAdTop:{type:Number}},observers:{playListInfo:function(t){if(t&&t.imgUrl&&t.imgUrl.length){var i=o({},t,{imgUrl:t.imgUrl.map((function(t){return(0,e.fitImg)(t,90,{width:686})}))});this.setData({playListData:i})}},poiAdTop:function(t){1===t&&this.enterScene()}},data:{playListData:{}},methods:{gotoPlayList:function(){var t=this.data.playListData||{},e=t.md,o=void 0===e?-999:e,r=t.resourceId,a=void 0===r?-999:r,n=t.redirectUrl,s=void 0===n?"":n;this.triggerEvent("clickPOIAd",{boothresource_id:o,booth_id:a}),s&&i.default.navigateTo(s)},enterScene:function(){if(this.data.poiAdTop>0){var t=this.data.playListData||{},i=t.md,e=void 0===i?-999:i,o=t.resourceId,r=void 0===o?-999:o;this.triggerEvent("mvPOIAd",{boothresource_id:e,booth_id:r})}}}});
},{isPage:false,isComponent:true,currentFile:'ticket/pages/ticket-portal/components/play-list/play-list.js'});require("ticket/pages/ticket-portal/components/play-list/play-list.js");