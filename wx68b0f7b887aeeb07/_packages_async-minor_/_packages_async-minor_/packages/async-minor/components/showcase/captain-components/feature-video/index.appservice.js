$gwx57_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_49 || [];
function gz$gwx57_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'feat-video'])
Z([3,'handlePlay'])
Z([3,'capVideo'])
Z([[6],[[7],[3,'video']],[3,'displayCoverUrl']])
Z([[7],[3,'src']])
Z([3,'feat-video__extra-block'])
Z([[6],[[7],[3,'video']],[3,'itemList']])
Z([3,'good'])
Z(z[6])
Z([3,'id'])
Z([[7],[3,'good']])
Z([[6],[[7],[3,'comments']],[3,'length']])
Z([3,'feat-video__comments-block'])
Z([[7],[3,'loadingComments']])
Z([3,'handleScrollComments'])
Z([3,'feat-video__comments-scroll'])
Z([1,true])
Z([3,'commentIndex'])
Z([3,'commentItem'])
Z([[7],[3,'comments']])
Z(z[9])
Z([3,'handleTapHeart'])
Z([[7],[3,'commentItem']])
Z([[7],[3,'commentIndex']])
Z([3,'handleAddComment'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_49=true;
var x=['./packages/async-minor/components/showcase/captain-components/feature-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_49_1()
var cGJ=_n('view')
_rz(z,cGJ,'class',0,e,s,gg)
var oHJ=_mz(z,'a',['bind:play',1,'class',1,'poster',2,'src',3],[],e,s,gg)
_(cGJ,oHJ)
var lIJ=_n('view')
_rz(z,lIJ,'class',5,e,s,gg)
var aJJ=_v()
_(lIJ,aJJ)
if(_oz(z,6,e,s,gg)){aJJ.wxVkey=1
var eLJ=_v()
_(aJJ,eLJ)
var bMJ=function(xOJ,oNJ,oPJ,gg){
var cRJ=_n('b')
_rz(z,cRJ,'good',10,xOJ,oNJ,gg)
_(oPJ,cRJ)
return oPJ
}
eLJ.wxXCkey=4
_2z(z,8,bMJ,e,s,gg,eLJ,'good','index','id')
}
var tKJ=_v()
_(lIJ,tKJ)
if(_oz(z,11,e,s,gg)){tKJ.wxVkey=1
var hSJ=_n('view')
_rz(z,hSJ,'class',12,e,s,gg)
var oTJ=_v()
_(hSJ,oTJ)
if(_oz(z,13,e,s,gg)){oTJ.wxVkey=1
}
var cUJ=_mz(z,'scroll-view',['bindscrolltolower',14,'class',1,'scrollY',2],[],e,s,gg)
var oVJ=_v()
_(cUJ,oVJ)
var lWJ=function(tYJ,aXJ,eZJ,gg){
var o2J=_mz(z,'c',['bind:tapheart',21,'comment',1,'index',2],[],tYJ,aXJ,gg)
_(eZJ,o2J)
return eZJ
}
oVJ.wxXCkey=4
_2z(z,19,lWJ,e,s,gg,oVJ,'commentItem','commentIndex','id')
_(hSJ,cUJ)
oTJ.wxXCkey=1
_(tKJ,hSJ)
}
var x3J=_n('d')
_rz(z,x3J,'bind:addcomment',24,e,s,gg)
_(lIJ,x3J)
aJJ.wxXCkey=1
aJJ.wxXCkey=3
tKJ.wxXCkey=1
tKJ.wxXCkey=3
_(cGJ,lIJ)
_(r,cGJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/index.wxml'] = [$gwx57_XC_49, './packages/async-minor/components/showcase/captain-components/feature-video/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/index.wxml'] = $gwx57_XC_49( './packages/async-minor/components/showcase/captain-components/feature-video/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/feature-video/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/feature-video/index.js";define("packages/async-minor/components/showcase/captain-components/feature-video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("pp4/",Object.assign({},require("~/v.js").modules,{"pp4/":function(e,t,i){i.r(t);var n=i("DXKY");Component({type:"feature-video",options:{addGlobalClass:!0},properties:{poster:String,objectFit:{type:String,value:"contain"},src:String,video:Object,comments:Array,loadingComments:Boolean,loadingCommentsFinished:Boolean},data:{src:"",poster:"",countUrl:"",videoId:"",comment:""},attached(){this.initEvents()},methods:{initEvents(){n.a.on("pauseOtherVideo",e=>{this!==e&&this.selectComponent(".capVideo").pause()})},handlePlay(e){n.a.trigger("pauseOtherVideo",this),this.triggerEvent("play",e)},handleAddComment(e){this.triggerEvent("addcomment",e)},handleScrollComments(e){this.data.loadingCommentsFinished||this.triggerEvent("loadcomments",e)},handleTapHeart(e){this.triggerEvent("tapheart",e)}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/feature-video/index.js'});require("packages/async-minor/components/showcase/captain-components/feature-video/index.js");