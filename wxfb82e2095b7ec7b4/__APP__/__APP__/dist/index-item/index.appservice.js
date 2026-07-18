$gwx_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_15 || [];
function gz$gwx_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'i-index-item i-class'])
Z([[2,'&&'],[[2,'!='],[[7],[3,'name']],[1,'定位']],[[2,'!='],[[7],[3,'name']],[1,'热门']]])
Z([[2,'=='],[[7],[3,'name']],[1,'热门']])
Z([[2,'=='],[[7],[3,'name']],[1,'定位']])
Z(z[2])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_15=true;
var x=['./dist/index-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_15_1()
var cRC=_n('view')
_rz(z,cRC,'class',0,e,s,gg)
var hSC=_v()
_(cRC,hSC)
if(_oz(z,1,e,s,gg)){hSC.wxVkey=1
}
var oTC=_v()
_(cRC,oTC)
if(_oz(z,2,e,s,gg)){oTC.wxVkey=1
}
var cUC=_v()
_(cRC,cUC)
if(_oz(z,3,e,s,gg)){cUC.wxVkey=1
var aXC=_n('slot')
_(cUC,aXC)
}
var oVC=_v()
_(cRC,oVC)
if(_oz(z,4,e,s,gg)){oVC.wxVkey=1
var tYC=_n('slot')
_(oVC,tYC)
}
var lWC=_v()
_(cRC,lWC)
if(_oz(z,5,e,s,gg)){lWC.wxVkey=1
var eZC=_n('slot')
_(lWC,eZC)
}
hSC.wxXCkey=1
oTC.wxXCkey=1
cUC.wxXCkey=1
oVC.wxXCkey=1
lWC.wxXCkey=1
_(r,cRC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dist/index-item/index.wxml'] = [$gwx_XC_15, './dist/index-item/index.wxml'];else __wxAppCode__['dist/index-item/index.wxml'] = $gwx_XC_15( './dist/index-item/index.wxml' );
	;__wxRoute = "dist/index-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="dist/index-item/index.js";define("dist/index-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({externalClasses:["i-class"],properties:{name:{type:String,value:""}},relations:{"../index/index":{type:"parent"}},data:{top:0,height:0,currentName:""},methods:{updateDataChange:function(){var e=this;wx.createSelectorQuery().in(this).select(".i-index-item").boundingClientRect((function(t){e.setData({top:t.top,height:t.height,currentName:e.data.name})})).exec()}}});
},{isPage:false,isComponent:true,currentFile:'dist/index-item/index.js'});require("dist/index-item/index.js");