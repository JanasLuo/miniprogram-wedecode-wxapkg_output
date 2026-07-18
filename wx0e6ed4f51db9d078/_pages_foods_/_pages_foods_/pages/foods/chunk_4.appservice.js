$gwx18_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_4 || [];
function gz$gwx18_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'jumpToCtrip'])
Z([3,'btn'])
Z([3,'c_writeComments'])
Z([[7],[3,'showCountDown']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_4=true;
var x=['./pages/foods/transit/transit.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_4_1()
var f3E=_mz(z,'view',['bindtap',0,'class',1,'data-ubt-key',1],[],e,s,gg)
var c4E=_v()
_(f3E,c4E)
if(_oz(z,3,e,s,gg)){c4E.wxVkey=1
}
c4E.wxXCkey=1
_(r,f3E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/foods/transit/transit.wxml'] = [$gwx18_XC_4, './pages/foods/transit/transit.wxml'];else __wxAppCode__['pages/foods/transit/transit.wxml'] = $gwx18_XC_4( './pages/foods/transit/transit.wxml' );
	;__wxRoute = "pages/foods/transit/transit";__wxRouteBegin = true;__wxAppCurrentFile__="pages/foods/transit/transit.js";define("pages/foods/transit/transit.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../cwx/cwx.js");e.cwx.config.init(),(0,e.CPage)({pageId:"",checkPerformance:!0,data:{viewClicked:!1,type:"",poiId:0,poiType:0,districtId:0,restId:0,source:""},onLoad:function(e){console.log("options",e);var t="https://pages.c-ctrip.com/you/livestream/gs-dianping-home2.jpg";this.isIphonex()&&(t="https://pages.c-ctrip.com/you/livestream/gs-dianping-home-x2.jpg");var i=e.type?e.type:"uploadImg",o=e.poiId?parseInt(e.poiId):0,c=e.poiType?parseInt(e.poiType):0,s=e.districtId?parseInt(e.districtId):0,n=e.restId?e.restId:0,a=e.source?e.source:"";this.setData({type:i,poiId:o,poiType:c,districtId:s,restId:n,source:a,backgroundImage:t})},isIphonex:function(){wx.j("knN");var t=e.cwx.getSystemInfoSync();return"android"!==t.platform?t.statusBarHeight>25:t.windowWidth/t.windowHeight>750/1206},jumpToCtrip:function(){wx.j("7ro");var t=this,i=t.data,o=(i.type,i.poiId),c=(i.poiType,i.districtId),s=i.restId;i.source;i.viewClicked||(t.setData({viewClicked:!0}),setTimeout((function(){wx.j("lXe"),t.setData({viewClicked:!1})}),1e3),e.cwx.user.getToken((function(t){wx.j("nX3"),e.cwx.cwx_navigateToMiniProgram({appId:"wxd8c133444ecfdec8",path:"/pages/comment/add?BusinessId=".concat(s,"&BusinessType=12&PoiId=").concat(o,"&districtId=").concat(c,"&type=food&token=").concat(t),envVersion:"trial",complete:function(){wx.j("BqA"),console.log("cwx_navigateToMiniProgram complete ======")},success:function(e){},fail:function(e){}})})))}});
},{isPage:true,isComponent:true,currentFile:'pages/foods/transit/transit.js'});require("pages/foods/transit/transit.js");