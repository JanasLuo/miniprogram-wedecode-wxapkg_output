$gwx13_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_4 || [];
function gz$gwx13_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'imglist']])
Z([3,'*this'])
Z([[2,'<'],[[7],[3,'index']],[1,5]])
Z([[2,'||'],[[2,'&&'],[[2,'>='],[[6],[[7],[3,'imglist']],[3,'length']],[1,5]],[[2,'=='],[[7],[3,'index']],[1,4]]],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'imglist']],[3,'length']],[1,3]],[[2,'=='],[[7],[3,'index']],[1,2]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_4=true;
var x=['./usedcar-package/pages/carinfo/Component/carImage/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_4_1()
var c8=_v()
_(r,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_v()
_(oBB,aDB)
if(_oz(z,2,cAB,o0,gg)){aDB.wxVkey=1
var tEB=_v()
_(aDB,tEB)
if(_oz(z,3,cAB,o0,gg)){tEB.wxVkey=1
}
tEB.wxXCkey=1
}
aDB.wxXCkey=1
return oBB
}
c8.wxXCkey=2
_2z(z,0,h9,e,s,gg,c8,'item','index','*this')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['usedcar-package/pages/carinfo/Component/carImage/index.wxml'] = [$gwx13_XC_4, './usedcar-package/pages/carinfo/Component/carImage/index.wxml'];else __wxAppCode__['usedcar-package/pages/carinfo/Component/carImage/index.wxml'] = $gwx13_XC_4( './usedcar-package/pages/carinfo/Component/carImage/index.wxml' );
	;__wxRoute = "usedcar-package/pages/carinfo/Component/carImage/index";__wxRouteBegin = true;__wxAppCurrentFile__="usedcar-package/pages/carinfo/Component/carImage/index.js";define("usedcar-package/pages/carinfo/Component/carImage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{list:{type:Array,value:[],observer:function(t){this.setData({imglist:4==t.length?t.filter((function(t,e){return e<3})):t})}}},data:{isMore:!1,imglist:[]},methods:{imgMoreTap:function(){this.setData({isMore:!0})},toPreview:function(t){var e=t.currentTarget.dataset.index;this.triggerEvent("preview",e),getApp().ah_stat().Event.stat("evt","click","ershouche_xiangqingtupian_click")}}});
},{isPage:false,isComponent:true,currentFile:'usedcar-package/pages/carinfo/Component/carImage/index.js'});require("usedcar-package/pages/carinfo/Component/carImage/index.js");