$gwx64_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_5 || [];
function gz$gwx64_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[6],[[7],[3,'switchClass']],[3,'root']])
Z([[8],'tap',[[8],'en',[1,'onClick']]])
Z([[7],[3,'switchStyle']])
Z([[7],[3,'loading']])
Z([3,'_tic'])
Z([3,'c01ec7'])
Z([[7],[3,'loadingColor']])
Z([[7],[3,'loadingSize']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_5=true;
var x=['./packages/goods-minor/@y-open/vt/dist/switch/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_5_1()
var hMB=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1,'style',2],[],e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,4,e,s,gg)){oNB.wxVkey=1
var cOB=_mz(z,'a',['bind:_init',5,'class',1,'color',2,'size',3],[],e,s,gg)
_(oNB,cOB)
}
oNB.wxXCkey=1
oNB.wxXCkey=3
_(r,hMB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y-open/vt/dist/switch/index.wxml'] = [$gwx64_XC_5, './packages/goods-minor/@y-open/vt/dist/switch/index.wxml'];else __wxAppCode__['packages/goods-minor/@y-open/vt/dist/switch/index.wxml'] = $gwx64_XC_5( './packages/goods-minor/@y-open/vt/dist/switch/index.wxml' );
	;__wxRoute = "packages/goods-minor/@y-open/vt/dist/switch/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-minor/@y-open/vt/dist/switch/index.js";define("packages/goods-minor/@y-open/vt/dist/switch/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("QfhI",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{QfhI:function(e,t,i){i.r(t);var a=i("m6kV"),s=i("wB7X"),o=Object(a.a)("t-switch"),c={name:"t-switch",props:{checked:{type:null},loading:Boolean,disabled:Boolean,activeColor:String,inactiveColor:String,size:{type:String,default:"30px"},activeValue:{type:null,default:!0},inactiveValue:{type:null,default:!1}},computed:{loadingColor(){return this.checked?this.activeColor||s.a:this.inactiveColor||s.c},switchClass(){return{root:o({disabled:this.disabled,on:this.checked===this.activeValue})}},switchStyle(){var e="font-size: "+this.size+";";return this.checked&&this.activeColor&&(e+="background-color: "+this.activeColor+";"),!this.checked&&this.inactiveColor&&(e+="background-color: "+this.inactiveColor+";"),e},loadingSize(){return parseInt(this.size,10)/2}},methods:{onClick(){if(!this.disabled&&!this.loading){var e=this.checked===this.activeValue?this.inactiveValue:this.activeValue;this.$emit("input",e),this.$emit("change",e)}}},ud:!0},l=i("9ZMt");t.default=l.default.component(c)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-minor/@y-open/vt/dist/switch/index.js'});require("packages/goods-minor/@y-open/vt/dist/switch/index.js");