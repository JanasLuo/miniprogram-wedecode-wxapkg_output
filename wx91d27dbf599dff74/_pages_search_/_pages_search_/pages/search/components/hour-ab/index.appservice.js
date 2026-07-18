$gwx29_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_4 || [];
function gz$gwx29_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[7],[3,'showNew']],[1,'0']])
Z([[9],[[9],[[8],'keyword',[[7],[3,'keyword']]],[[8],'is_o2o',[[7],[3,'is_o2o']]]],[[8],'scene',[[7],[3,'scene']]]])
Z([[2,'==='],[[7],[3,'showNew']],[1,null]])
Z([[2,'==='],[[7],[3,'showNew']],[1,'0']])
Z([[7],[3,'is_o2o']])
Z([[7],[3,'keyword']])
Z([[7],[3,'scene']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_4=true;
var x=['./pages/search/components/hour-ab/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_4_1()
var b5F=_v()
_(r,b5F)
if(_oz(z,0,e,s,gg)){b5F.wxVkey=1
var o8F=_n('yixiaoshida-new')
_rz(z,o8F,'props',1,e,s,gg)
_(b5F,o8F)
}
var o6F=_v()
_(r,o6F)
if(_oz(z,2,e,s,gg)){o6F.wxVkey=1
}
var x7F=_v()
_(r,x7F)
if(_oz(z,3,e,s,gg)){x7F.wxVkey=1
var f9F=_mz(z,'yixiaoshida-old',['is_o2o',4,'keyword',1,'scene',2],[],e,s,gg)
_(x7F,f9F)
}
b5F.wxXCkey=1
b5F.wxXCkey=3
o6F.wxXCkey=1
x7F.wxXCkey=1
x7F.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/hour-ab/index.wxml'] = [$gwx29_XC_4, './pages/search/components/hour-ab/index.wxml'];else __wxAppCode__['pages/search/components/hour-ab/index.wxml'] = $gwx29_XC_4( './pages/search/components/hour-ab/index.wxml' );
	;__wxRoute = "pages/search/components/hour-ab/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/hour-ab/index.js";define("pages/search/components/hour-ab/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../bases/component"),t=require("./services");new e.JDComponent({data:{showNew:null},properties:{keyword:{value:"",type:String},is_o2o:{value:!1,type:Boolean},scene:{value:"",type:String}},created:function(){this.initAbInfo()},methods:{initAbInfo:function(){var e=this;(0,t.getAbInfo)({}).then(function(t){var n=t&&t[0];n?e.setData({showNew:n.showNew}):e.setData({showNew:1})}).catch(function(t){e.setData({showNew:1})})}}});
},{isPage:false,isComponent:true,currentFile:'pages/search/components/hour-ab/index.js'});require("pages/search/components/hour-ab/index.js");