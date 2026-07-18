$gwx73_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_8 || [];
function gz$gwx73_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'hideModule']]])
Z([3,'lottery_list'])
Z([[2,'&&'],[[7],[3,'showArea']],[[2,'>'],[[6],[[7],[3,'showArea']],[3,'length']],[1,4]]])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_8=true;
var x=['./pages/marketing/lucky-coming/components/lotteryList/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_8_1()
var o0C=_v()
_(r,o0C)
if(_oz(z,0,e,s,gg)){o0C.wxVkey=1
var lAD=_n('view')
_rz(z,lAD,'class',1,e,s,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,2,e,s,gg)){aBD.wxVkey=1
}
var tCD=_v()
_(lAD,tCD)
if(_oz(z,3,e,s,gg)){tCD.wxVkey=1
}
aBD.wxXCkey=1
tCD.wxXCkey=1
_(o0C,lAD)
}
o0C.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/lotteryList/index.wxml'] = [$gwx73_XC_8, './pages/marketing/lucky-coming/components/lotteryList/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/lotteryList/index.wxml'] = $gwx73_XC_8( './pages/marketing/lucky-coming/components/lotteryList/index.wxml' );
	;__wxRoute = "pages/marketing/lucky-coming/components/lotteryList/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/lucky-coming/components/lotteryList/index.js";define("pages/marketing/lucky-coming/components/lotteryList/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component.js"),t=require("../../utils/log.js");new e.JDComponent({properties:{channel:{type:String,default:""},enter:{type:String,default:""},props:{type:Array,default:[],observer:function(e){e&&e.length?this.init(e):this.setData({hideModule:!0})}}},data:{showArea:[],hideModule:!1},created:function(){},attached:function(){},ready:function(){},moved:function(){},detached:function(){},methods:{init:function(e){t.ZwReport.exposure({eid:"W_jdgwxcx_bocaigame_reviewentryExpo"}),this.setData({showArea:e,hideModule:!1})},gotoList:function(e){var n=e.currentTarget.dataset.type;t.ZwReport.click({eid:"W_jdgwxcx_bocaigame_reviewentry",eparam:{buttonName:n}});var a=this.data,i=a.channel,r=a.enter;this.$goto("/pages/marketing/lucky-coming/pages/list/index",{channel:i,enter:r})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/lucky-coming/components/lotteryList/index.js'});require("pages/marketing/lucky-coming/components/lotteryList/index.js");