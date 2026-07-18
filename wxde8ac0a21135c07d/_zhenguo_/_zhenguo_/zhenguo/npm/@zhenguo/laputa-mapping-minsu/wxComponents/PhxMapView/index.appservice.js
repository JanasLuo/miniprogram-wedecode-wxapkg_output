$gwx29_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_47 || [];
function gz$gwx29_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bindClickMap'])
Z([3,'sc__map-image'])
Z([[7],[3,'useNativeMap']])
Z([[7],[3,'mapUrl']])
Z([3,'sc__mi__image'])
Z([3,'widthFix'])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_47=true;
var x=['./zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/PhxMapView/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_47_1()
var oHH=_n('view')
_rz(z,oHH,'bindtap',0,e,s,gg)
var cIH=_n('view')
_rz(z,cIH,'class',1,e,s,gg)
var oJH=_v()
_(cIH,oJH)
if(_oz(z,2,e,s,gg)){oJH.wxVkey=1
}
else{oJH.wxVkey=2
var lKH=_v()
_(oJH,lKH)
if(_oz(z,3,e,s,gg)){lKH.wxVkey=1
var aLH=_mz(z,'image',['class',4,'mode',1,'src',2],[],e,s,gg)
_(lKH,aLH)
}
else{lKH.wxVkey=2
}
lKH.wxXCkey=1
lKH.wxXCkey=3
}
oJH.wxXCkey=1
oJH.wxXCkey=3
_(oHH,cIH)
_(r,oHH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/PhxMapView/index.wxml'] = [$gwx29_XC_47, './zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/PhxMapView/index.wxml'];else __wxAppCode__['zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/PhxMapView/index.wxml'] = $gwx29_XC_47( './zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/PhxMapView/index.wxml' );
	;__wxRoute = "zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/PhxMapView/index";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/PhxMapView/index.js";define("zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/PhxMapView/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@mtfe/weapp-privacy-api/index.js").default;Component(t.__bridge.reactCompHelper({properties:{regionCenter:{type:Object,value:{}},hideMarkers:{type:Boolean,value:!1},useNativeMap:{type:Boolean,value:!1},onWxPressMap:{type:Function}},data:{mapUrl:null,latitude:0,longitude:0,scale:14,markers:null},attached:function(){this.properties.useNativeMap?this.updateNativeMap():this.updateMapUrl()},methods:{updateMapUrl:function(){var t=this.properties.regionCenter,e=t.latitude,a=t.longitude,i={width:335,height:110,zoom:14},n=[["location",a+","+(e+3e-4)],["zoom",i.zoom],["size",i.width+"*"+i.height],["scale",2],["key","mbcb80f13cd04c0a8a3605d34a2ca39j"]].filter(Boolean).map((function(t){return[t[0],encodeURIComponent(t[1]||"")].join("=")})).join("&");this.setData({mapUrl:"https://api-map.meituan.com/tile/static_map?"+n,latitude:e,longitude:a,scale:14,markers:this.properties.hideMarkers?[]:[{iconPath:"http://p0.meituan.net/scarlett/247646ad9c956148eda333a33f3ad8991536.png",id:0,latitude:e-.0033,longitude:a,width:40,height:40}]})},updateNativeMap:function(){var t=this.properties.regionCenter,e=t.latitude,a=t.longitude,i=[];this.properties.hideMarkers||i.push({iconPath:"http://p0.meituan.net/scarlett/247646ad9c956148eda333a33f3ad8991536.png",id:0,latitude:e-.0033,longitude:a,width:40,height:40}),this.setData({latitude:e,longitude:a,markers:i})},bindClickMap:function(){this.data.onWxPressMap&&"function"==typeof this.data.onWxPressMap&&this.data.onWxPressMap()}}}));
},{isPage:false,isComponent:true,currentFile:'zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/PhxMapView/index.js'});require("zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/PhxMapView/index.js");