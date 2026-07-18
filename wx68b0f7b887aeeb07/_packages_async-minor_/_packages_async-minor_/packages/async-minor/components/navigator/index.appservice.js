$gwx57_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_23 || [];
function gz$gwx57_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'collectFormId']])
Z([3,'navigateTo'])
Z([[7],[3,'formIdBusinessModule']])
Z([1,true])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_23=true;
var x=['./packages/async-minor/components/navigator/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_23_1()
var oLD=_v()
_(r,oLD)
if(_oz(z,0,e,s,gg)){oLD.wxVkey=1
var cMD=_mz(z,'a',['bind:report',1,'type',1],[],e,s,gg)
var oND=_n('slot')
_(cMD,oND)
_(oLD,cMD)
}
else{oLD.wxVkey=2
var lOD=_n('view')
_rz(z,lOD,'bindtap',4,e,s,gg)
var aPD=_n('slot')
_(lOD,aPD)
_(oLD,lOD)
}
oLD.wxXCkey=1
oLD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/navigator/index.wxml'] = [$gwx57_XC_23, './packages/async-minor/components/navigator/index.wxml'];else __wxAppCode__['packages/async-minor/components/navigator/index.wxml'] = $gwx57_XC_23( './packages/async-minor/components/navigator/index.wxml' );
	;__wxRoute = "packages/async-minor/components/navigator/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/navigator/index.js";define("packages/async-minor/components/navigator/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("eS/9",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"eS/9":function(t,e,a){a.r(e);var r=a("RY8z"),i=a("2wjL"),s=["navigate","redirect","switchTab"];Component({properties:{path:String,query:Object,type:{type:String,value:"navigate"},collectFormId:{type:Boolean,value:!1},formIdBusinessModule:{type:String,value:""}},data:{},attached(){this.data.path,s.indexOf(this.data.type)},methods:{navigateTo(){r.a[this.data.type]&&r.a[this.data.type]({url:i.a.add(this.data.path,this.data.query||{})})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/navigator/index.js'});require("packages/async-minor/components/navigator/index.js");