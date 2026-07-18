$gwx42_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_32 || [];
function gz$gwx42_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'receiveRecordList']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_32=true;
var x=['./pages/xuanfa/component/receive-list/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_32_1()
var oZS=_v()
_(r,oZS)
if(_oz(z,0,e,s,gg)){oZS.wxVkey=1
}
oZS.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/receive-list/_index.wxml'] = [$gwx42_XC_32, './pages/xuanfa/component/receive-list/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/receive-list/_index.wxml'] = $gwx42_XC_32( './pages/xuanfa/component/receive-list/_index.wxml' );
	;__wxRoute = "pages/xuanfa/component/receive-list/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/component/receive-list/_index.js";define("pages/xuanfa/component/receive-list/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../_cloud-cinema");getApp().MovieComponent({properties:{activityCode:{type:String,value:""},orderId:{type:String,value:""},bgColor:{type:String,value:"rgba(0, 0, 0, .15)"},textColor:{type:String,value:"#fff"}},data:{offset:0,receiveRecordList:[],timestamp:null,hasMore:!0},attached:function(){this.getReceiveList()},methods:{getReceiveList:function(){var t=this,i=this.properties,r=i.activityCode,a=i.orderId,o=this.data,s=o.offset,c=o.timestamp;o.hasMore&&(0,e.fetchReceiveList)(r,a,s,20,c).then((function(e){if(e&&e.paging&&e.data){var i=e.paging,r=e.data,a=r.time,o=r.receiveRecordList,s=void 0===o?[]:o,c=i.offset,n=i.limit,d=i.hasMore;t.setData({hasMore:d,timestamp:a,offset:c+n,receiveRecordList:t.data.receiveRecordList.concat(s)})}})).catch((function(e){return t.reportError(e)}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/xuanfa/component/receive-list/_index.js'});require("pages/xuanfa/component/receive-list/_index.js");