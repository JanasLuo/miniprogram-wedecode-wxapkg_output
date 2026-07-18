$gwx6_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_42 || [];
function gz$gwx6_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'valuelist']],[3,'length']])
Z([[7],[3,'valuelist']])
Z([3,'index'])
Z([[7],[3,'spec']])
Z([[7],[3,'city']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_42=true;
var x=['./package2/pages/vehicle-owner-price/component/public-tab-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_42_1()
var oLM=_v()
_(r,oLM)
if(_oz(z,0,e,s,gg)){oLM.wxVkey=1
var lMM=_v()
_(oLM,lMM)
var aNM=function(ePM,tOM,bQM,gg){
var xSM=_v()
_(bQM,xSM)
if(_oz(z,3,ePM,tOM,gg)){xSM.wxVkey=1
}
var oTM=_v()
_(bQM,oTM)
if(_oz(z,4,ePM,tOM,gg)){oTM.wxVkey=1
}
xSM.wxXCkey=1
oTM.wxXCkey=1
return bQM
}
lMM.wxXCkey=2
_2z(z,1,aNM,e,s,gg,lMM,'item','index','index')
}
oLM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/vehicle-owner-price/component/public-tab-list/index.wxml'] = [$gwx6_XC_42, './package2/pages/vehicle-owner-price/component/public-tab-list/index.wxml'];else __wxAppCode__['package2/pages/vehicle-owner-price/component/public-tab-list/index.wxml'] = $gwx6_XC_42( './package2/pages/vehicle-owner-price/component/public-tab-list/index.wxml' );
	;__wxRoute = "package2/pages/vehicle-owner-price/component/public-tab-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/vehicle-owner-price/component/public-tab-list/index.js";define("package2/pages/vehicle-owner-price/component/public-tab-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../../../utils/debounce.js"))&&t.__esModule?t:{default:t};Component({properties:{valuelist:Array,spec:{type:Boolean,value:!1},city:{type:Boolean,value:!1}},data:{currentId:0},methods:{activeClick:(0,e.default)((function(t){var e=this,i=t.currentTarget.dataset,a=i.id,r=i.cityid,n=this.data.currentId;n!==a&&this.setData({currentId:-2===r?n:a},(function(){e.triggerEvent("change",{cityid:r,currentId:a})}))})),upDateSelectCity:function(t,e){var i=this,a=this.data.city;((t=Number(t))||0===t)&&a&&e.length?e.map((function(e,a){t===e.cityid&&i.setData({currentId:a})})):this.setData({currentId:0},(function(){i.triggerEvent("change",{cityid:t})}))}}});
},{isPage:false,isComponent:true,currentFile:'package2/pages/vehicle-owner-price/component/public-tab-list/index.js'});require("package2/pages/vehicle-owner-price/component/public-tab-list/index.js");