$gwx_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_49 || [];
function gz$gwx_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'floorType']],[1,'default']])
Z([[7],[3,'floorConfig']])
Z([[2,'==='],[[7],[3,'floorType']],[1,'f2p4']])
Z(z[1])
Z([[2,'==='],[[7],[3,'floorType']],[1,'f3p5']])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_49=true;
var x=['./pages/home/home-kangyi/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_49_1()
var tAM=_v()
_(r,tAM)
if(_oz(z,0,e,s,gg)){tAM.wxVkey=1
var oDM=_n('default')
_rz(z,oDM,'config',1,e,s,gg)
_(tAM,oDM)
}
var eBM=_v()
_(r,eBM)
if(_oz(z,2,e,s,gg)){eBM.wxVkey=1
var xEM=_n('f2p4')
_rz(z,xEM,'config',3,e,s,gg)
_(eBM,xEM)
}
var bCM=_v()
_(r,bCM)
if(_oz(z,4,e,s,gg)){bCM.wxVkey=1
var oFM=_n('f3p5')
_rz(z,oFM,'config',5,e,s,gg)
_(bCM,oFM)
}
tAM.wxXCkey=1
tAM.wxXCkey=3
eBM.wxXCkey=1
eBM.wxXCkey=3
bCM.wxXCkey=1
bCM.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/home/home-kangyi/index.wxml'] = [$gwx_XC_49, './pages/home/home-kangyi/index.wxml'];else __wxAppCode__['pages/home/home-kangyi/index.wxml'] = $gwx_XC_49( './pages/home/home-kangyi/index.wxml' );
	;__wxRoute = "pages/home/home-kangyi/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/home/home-kangyi/index.js";define("pages/home/home-kangyi/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../api/index.js"),i=require("../../../util/miniReport").miniReport;Component({properties:{floorId:{type:Number||String,value:function(){return""}}},data:{floorConfig:{},floorType:""},lifetimes:{attached:function(){this.getConfig(),i("click",{eid:"MInternetHospitalXCX_Home_FeverExpo",eparam:JSON.stringify({floorId:0}),ext:{event_name:"发热门诊楼层曝光",view_name:"互医小程序首页",page_id:"MInternetHospitalXCX_Home",event_param:JSON.stringify({floorId:0}),click_type:0}})}},methods:{getConfig:function(){var i=this;e.requestApi("getDuccConfig",{duccKey:"homeFloorConfig"}).then((function(e){if("0000"===e.code&&e.data&&e.data.data){var t=JSON.parse(e.data.data);t&&t.kangyi&&t.kangyi.schema&&t.kangyi.floor&&i.setData({floorType:t.kangyi.schema,floorConfig:t.kangyi.floor[t.kangyi.schema]})}}))}}});
},{isPage:false,isComponent:true,currentFile:'pages/home/home-kangyi/index.js'});require("pages/home/home-kangyi/index.js");