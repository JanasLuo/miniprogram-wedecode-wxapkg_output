$gwx_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_26 || [];
function gz$gwx_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'step-item'])
Z([[12],[[6],[[7],[3,'_']],[3,'cls']],[[5],[[5],[1,'step-item__circle']],[[4],[[5],[[7],[3,'curStatus']]]]]])
Z([[2,'=='],[[7],[3,'curStatus']],[1,'finish']])
Z([3,'success'])
Z([[2,'=='],[[7],[3,'curStatus']],[1,'error']])
Z([3,'cross'])
Z([[2,'!'],[[7],[3,'isLastChild']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_26=true;
var x=['./components/StepItem/StepItem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_26_1()
var o6F=_n('view')
_rz(z,o6F,'class',0,e,s,gg)
var o8F=_n('view')
_rz(z,o8F,'class',1,e,s,gg)
var f9F=_v()
_(o8F,f9F)
if(_oz(z,2,e,s,gg)){f9F.wxVkey=1
var c0F=_n('van-icon')
_rz(z,c0F,'name',3,e,s,gg)
_(f9F,c0F)
}
else if(_oz(z,4,e,s,gg)){f9F.wxVkey=2
var hAG=_n('van-icon')
_rz(z,hAG,'name',5,e,s,gg)
_(f9F,hAG)
}
else{f9F.wxVkey=3
}
f9F.wxXCkey=1
f9F.wxXCkey=3
f9F.wxXCkey=3
_(o6F,o8F)
var x7F=_v()
_(o6F,x7F)
if(_oz(z,6,e,s,gg)){x7F.wxVkey=1
}
x7F.wxXCkey=1
_(r,o6F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/StepItem/StepItem.wxml'] = [$gwx_XC_26, './components/StepItem/StepItem.wxml'];else __wxAppCode__['components/StepItem/StepItem.wxml'] = $gwx_XC_26( './components/StepItem/StepItem.wxml' );
	;__wxRoute = "components/StepItem/StepItem";__wxRouteBegin = true;__wxAppCurrentFile__="components/StepItem/StepItem.js";define("components/StepItem/StepItem.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({relations:{"../Steps/Steps":{type:"parent"}},options:{addGlobalClass:!0,virtualHost:!0},properties:{title:String,currentStatus:String,status:{type:String,value:"default"}},data:{index:0,curStatus:"",isLastChild:!1},methods:{updateStatus:function(t,s,a,e){var i=this.data.status;"default"===i&&(a<Number(t)?i="finish":a===Number(t)&&(i=s)),this.setData({curStatus:i,index:a,isLastChild:e.length-1===a})}}});
},{isPage:false,isComponent:true,currentFile:'components/StepItem/StepItem.js'});require("components/StepItem/StepItem.js");