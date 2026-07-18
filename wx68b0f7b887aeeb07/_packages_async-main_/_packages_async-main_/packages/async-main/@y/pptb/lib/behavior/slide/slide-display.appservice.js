$gwx58_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_42 || [];
function gz$gwx58_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'behavior-display'])
Z(z[0])
Z([a,[3,'width:'],[[7],[3,'displayWidth']],[3,'; height:'],[[7],[3,'displayHeight']]])
Z([[7],[3,'behaviorLoading']])
Z([3,'_tic'])
Z([[7],[3,'status']])
Z([[6],[[7],[3,'behaviorData']],[3,'bigUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_42=true;
var x=['./packages/async-main/@y/pptb/lib/behavior/slide/slide-display.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_42_1()
var o2J=_mz(z,'view',['class',0,'id',1,'style',1],[],e,s,gg)
var x3J=_v()
_(o2J,x3J)
if(_oz(z,3,e,s,gg)){x3J.wxVkey=1
var o4J=_mz(z,'a',['bind:_init',4,'status',1],[],e,s,gg)
_(x3J,o4J)
}
else{x3J.wxVkey=2
var f5J=_v()
_(x3J,f5J)
if(_oz(z,6,e,s,gg)){f5J.wxVkey=1
}
f5J.wxXCkey=1
}
x3J.wxXCkey=1
x3J.wxXCkey=3
_(r,o2J)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-main/@y/pptb/lib/behavior/slide/slide-display.wxml'] = [$gwx58_XC_42, './packages/async-main/@y/pptb/lib/behavior/slide/slide-display.wxml'];else __wxAppCode__['packages/async-main/@y/pptb/lib/behavior/slide/slide-display.wxml'] = $gwx58_XC_42( './packages/async-main/@y/pptb/lib/behavior/slide/slide-display.wxml' );
	;__wxRoute = "packages/async-main/@y/pptb/lib/behavior/slide/slide-display";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-main/@y/pptb/lib/behavior/slide/slide-display.js";define("packages/async-main/@y/pptb/lib/behavior/slide/slide-display.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Nwgo",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{Nwgo:function(t,e,i){i.r(e);var s=i("9ZMt"),h=i("AGZf"),r=i("E6qs"),a=i("1rIA"),d={props:{status:String,behaviorLoading:Boolean,behaviorData:Object,scale:Number,size:Object},data:()=>({width:a.i}),computed:{displayWidth(){return s.default.style.useTpx(this.width||a.i)},displayHeight(){return s.default.style.useTpx(this.width/(this.size.width/this.size.height||a.n)||a.h)},bigWidth(){return s.default.style.useTpx(this.size.width)},bigHeight(){return s.default.style.useTpx(this.size.height)}},methods:{queryRect(){Object(r.j)("behavior-display",t=>{var{left:e,right:i,top:s,bottom:h,width:r,height:a}=t;this.width=r,this.$emit("display-query",{left:e,right:i,top:s,bottom:h,width:r,height:a})},350,this)},onLoad(t){this.$emit("big-image-loaded",t)},onError(){h.a.fail("图片加载失败，请稍后重试!")},refreshBehaviorData(){this.$emit("refresh-behavior-data")}},ud:!0};e.default=s.default.component(d)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-main/@y/pptb/lib/behavior/slide/slide-display.js'});require("packages/async-main/@y/pptb/lib/behavior/slide/slide-display.js");