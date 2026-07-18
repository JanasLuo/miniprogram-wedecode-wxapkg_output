$gwx59_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_7 || [];
function gz$gwx59_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'lxClickParams']])
Z([[7],[3,'lxViewParams']])
Z([[2,'&&'],[[6],[[7],[3,'inquiryEntrance']],[3,'icon']],[[6],[[7],[3,'inquiryEntrance']],[3,'scheme']]])
Z([3,'jumpToAsk'])
Z([3,'inquiry-box'])
Z([3,'inquiry-icon'])
Z([[6],[[7],[3,'inquiryEntrance']],[3,'icon']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_7=true;
var x=['./sub_drug/sub-drug-inner/channel-page/components/ask-doctor/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_7_1()
var oZF=_mz(z,'lx-event',['click',0,'view',1],[],e,s,gg)
var l1F=_v()
_(oZF,l1F)
if(_oz(z,2,e,s,gg)){l1F.wxVkey=1
var a2F=_mz(z,'view',['bind:tap',3,'class',1],[],e,s,gg)
var t3F=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(a2F,t3F)
_(l1F,a2F)
}
l1F.wxXCkey=1
l1F.wxXCkey=3
_(r,oZF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_drug/sub-drug-inner/channel-page/components/ask-doctor/index.wxml'] = [$gwx59_XC_7, './sub_drug/sub-drug-inner/channel-page/components/ask-doctor/index.wxml'];else __wxAppCode__['sub_drug/sub-drug-inner/channel-page/components/ask-doctor/index.wxml'] = $gwx59_XC_7( './sub_drug/sub-drug-inner/channel-page/components/ask-doctor/index.wxml' );
	;__wxRoute = "sub_drug/sub-drug-inner/channel-page/components/ask-doctor/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_drug/sub-drug-inner/channel-page/components/ask-doctor/index.js";define("sub_drug/sub-drug-inner/channel-page/components/ask-doctor/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../shangou/adapter/index.js").wxAPI.navigateTo;Component({properties:{inquiryEntrance:{type:Object,value:{}}},data:{lxViewParams:{bid:"b_waimai_d3sveehv_mv",lab:{health_type:101,source_type:6e3}},lxClickParams:{bid:"b_waimai_965mlslf_mc",lab:{health_type:101,source_type:6e3}}},methods:{jumpToAsk:function(){if(this.data.inquiryEntrance&&this.data.inquiryEntrance.scheme){var a=this.data.inquiryEntrance.scheme;e({url:a})}}}});
},{isPage:false,isComponent:true,currentFile:'sub_drug/sub-drug-inner/channel-page/components/ask-doctor/index.js'});require("sub_drug/sub-drug-inner/channel-page/components/ask-doctor/index.js");