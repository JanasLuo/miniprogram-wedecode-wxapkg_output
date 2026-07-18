$gwx14_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_15 || [];
function gz$gwx14_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'currentList']],[3,'length']],[1,0]])
Z([3,'group-list-wrap'])
Z([[2,'?:'],[[7],[3,'listIsOpen']],[[7],[3,'currentList']],[[4],[[5],[[6],[[7],[3,'currentList']],[1,0]]]]])
Z([3,'dealId'])
Z([[7],[3,'item']])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'groupList']],[3,'length']],[1,1]],[[2,'<'],[[6],[[7],[3,'groupList']],[3,'length']],[1,5]]])
Z([3,'handleTriggerUpDown'])
Z([3,'moreBtn'])
Z([[2,'!'],[[7],[3,'listIsOpen']]])
Z([[7],[3,'listIsOpen']])
Z([[2,'>='],[[6],[[7],[3,'groupList']],[3,'length']],[1,5]])
Z([[7],[3,'popIsOpen']])
Z([3,'list'])
Z([3,'handleTriggerClosePopup'])
Z([3,'popup'])
Z([[7],[3,'groupPaging']])
Z([1,true])
Z([3,'全部团购'])
Z([[7],[3,'groupList']])
Z(z[3])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_15=true;
var x=['./pages/showsubs/brand/components/group/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_15_1()
var aNF=_v()
_(r,aNF)
if(_oz(z,0,e,s,gg)){aNF.wxVkey=1
var tOF=_n('view')
_rz(z,tOF,'class',1,e,s,gg)
var xSF=_v()
_(tOF,xSF)
var oTF=function(cVF,fUF,hWF,gg){
var cYF=_n('group-item')
_rz(z,cYF,'groupInfo',4,cVF,fUF,gg)
_(hWF,cYF)
return hWF
}
xSF.wxXCkey=4
_2z(z,2,oTF,e,s,gg,xSF,'item','index','dealId')
var ePF=_v()
_(tOF,ePF)
if(_oz(z,5,e,s,gg)){ePF.wxVkey=1
var oZF=_mz(z,'view',['bind:tap',6,'class',1],[],e,s,gg)
var l1F=_v()
_(oZF,l1F)
if(_oz(z,8,e,s,gg)){l1F.wxVkey=1
}
var a2F=_v()
_(oZF,a2F)
if(_oz(z,9,e,s,gg)){a2F.wxVkey=1
}
l1F.wxXCkey=1
a2F.wxXCkey=1
_(ePF,oZF)
}
var bQF=_v()
_(tOF,bQF)
if(_oz(z,10,e,s,gg)){bQF.wxVkey=1
}
var oRF=_v()
_(tOF,oRF)
if(_oz(z,11,e,s,gg)){oRF.wxVkey=1
var t3F=_mz(z,'popup',['bind:list',12,'bind:tapclose',1,'class',2,'groupPaging',3,'hasMask',4,'title',5],[],e,s,gg)
var e4F=_v()
_(t3F,e4F)
var b5F=function(x7F,o6F,o8F,gg){
var c0F=_n('group-item')
_rz(z,c0F,'groupInfo',20,x7F,o6F,gg)
_(o8F,c0F)
return o8F
}
e4F.wxXCkey=4
_2z(z,18,b5F,e,s,gg,e4F,'item','index','dealId')
_(oRF,t3F)
}
ePF.wxXCkey=1
bQF.wxXCkey=1
oRF.wxXCkey=1
oRF.wxXCkey=3
_(aNF,tOF)
}
aNF.wxXCkey=1
aNF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/brand/components/group/index.wxml'] = [$gwx14_XC_15, './pages/showsubs/brand/components/group/index.wxml'];else __wxAppCode__['pages/showsubs/brand/components/group/index.wxml'] = $gwx14_XC_15( './pages/showsubs/brand/components/group/index.wxml' );
	;__wxRoute = "pages/showsubs/brand/components/group/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/brand/components/group/index.js";define("pages/showsubs/brand/components/group/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){if(Array.isArray(t)){for(var e=0,i=Array(t.length);e<t.length;e++)i[e]=t[e];return i}return Array.from(t)}getApp().MovieComponent({properties:{groupList:{type:Array,value:[]},groupPaging:{type:Object,default:null}},data:{listIsOpen:!1,popIsOpen:!1,currentList:[]},attached:function(){this.data.groupList.length>=5?this.setData({currentList:this.data.groupList.slice(0,4)}):this.setData({currentList:[].concat(t(this.data.groupList))})},methods:{handleTriggerUpDown:function(){this.setData({listIsOpen:!this.data.listIsOpen})},handleTriggerShowPopup:function(){this.setData({popIsOpen:!0})},handleTriggerClosePopup:function(){this.setData({popIsOpen:!1})},list:function(){this.triggerEvent("list")}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/brand/components/group/index.js'});require("pages/showsubs/brand/components/group/index.js");