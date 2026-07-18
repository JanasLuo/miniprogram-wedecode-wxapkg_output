$gwx46_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_30 || [];
function gz$gwx46_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'||'],[[7],[3,'rankInfo']],[[7],[3,'rankTitle']]],[[7],[3,'deliverable']]])
Z([3,'rank-box'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'rankInfo']],[3,'rankType']],[1,1]],[[7],[3,'rankTitle']]])
Z([3,'tag-img'])
Z([3,'https://p1.meituan.net/scarlett/90ecf23fd4b00a9f28269533629483813899.png'])
Z([[7],[3,'deliverable']])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_30=true;
var x=['./pepper/components/rankTag/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_30_1()
var fCQ=_v()
_(r,fCQ)
if(_oz(z,0,e,s,gg)){fCQ.wxVkey=1
var cDQ=_n('view')
_rz(z,cDQ,'class',1,e,s,gg)
var hEQ=_v()
_(cDQ,hEQ)
if(_oz(z,2,e,s,gg)){hEQ.wxVkey=1
var cGQ=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(hEQ,cGQ)
}
var oFQ=_v()
_(cDQ,oFQ)
if(_oz(z,5,e,s,gg)){oFQ.wxVkey=1
}
hEQ.wxXCkey=1
hEQ.wxXCkey=3
oFQ.wxXCkey=1
_(fCQ,cDQ)
}
fCQ.wxXCkey=1
fCQ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/components/rankTag/index.wxml'] = [$gwx46_XC_30, './pepper/components/rankTag/index.wxml'];else __wxAppCode__['pepper/components/rankTag/index.wxml'] = $gwx46_XC_30( './pepper/components/rankTag/index.wxml' );
	;__wxRoute = "pepper/components/rankTag/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/components/rankTag/index.js";define("pepper/components/rankTag/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{rankInfo:{type:Object,value:null},rankTitle:{type:String,value:""},deliverable:{type:Boolean,value:!1}},data:{},methods:{rankTagClick:function(){var e=this.properties.rankInfo;this.triggerEvent("rankTagClick",{rankInfo:e})}}});
},{isPage:false,isComponent:true,currentFile:'pepper/components/rankTag/index.js'});require("pepper/components/rankTag/index.js");