$gwx14_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_14 || [];
function gz$gwx14_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'compVisible']])
Z([[7],[3,'floorConfig']])
Z([3,'index'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'lancer',[[7],[3,'lancer']]]],[[8],'tabStyle',[[7],[3,'tabStyle']]]],[[8],'autoplay',[[7],[3,'autoplay']]]],[[8],'moreConfig',[[7],[3,'moreConfig']]]],[[8],'colorConfig',[[7],[3,'colorConfig']]]],[[8],'noDataStyle',[[7],[3,'noDataStyle']]]],[[8],'floorIndex',[[7],[3,'index']]]],[[8],'containerStyleConfig',[[7],[3,'containerStyleConfig']]]])
Z([3,'tpl'])
Z(z[4])
Z([[7],[3,'activityId']])
Z([[7],[3,'area']])
Z([[7],[3,'autoplay']])
Z([[7],[3,'baopinItems']])
Z([[7],[3,'colorConfig']])
Z([[7],[3,'containerStyleConfig']])
Z([[7],[3,'floorIndex']])
Z([[7],[3,'tabId']])
Z([[7],[3,'headerImage']])
Z([[7],[3,'hrefUrl']])
Z([[7],[3,'lancer']])
Z([[7],[3,'mode_id']])
Z([[7],[3,'moreConfig']])
Z([[7],[3,'noDataStyle']])
Z([[7],[3,'sameModuleIndex']])
Z([[7],[3,'scene']])
Z([[7],[3,'tabArray']])
Z([[7],[3,'tabStyle']])
Z([[7],[3,'urlExtraConfig']])
Z([[7],[3,'whetherJump']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_14=true;
var x=['./lancer-async/components/dacu-baopin-floor/index.wxml'];d_[x[0]]={}
d_[x[0]]["tpl"]=function(e,s,r,gg){
var z=gz$gwx14_XC_14_1()
var b=x[0]+':tpl'
r.wxVkey=b
gg.f=$gdc(f_["./lancer-async/components/dacu-baopin-floor/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'floor',['activityId',6,'area',1,'autoplay',2,'baopinItems',3,'colorConfig',4,'containerStyleConfig',5,'floorIndex',6,'forceTabId',7,'headerImage',8,'hrefUrl',9,'lancer',10,'modeId',11,'moreConfig',12,'noDataStyle',13,'sameModuleIndex',14,'scene',15,'tabArray',16,'tabStyle',17,'urlExtraConfig',18,'whetherJump',19],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_14_1()
var cPE=_v()
_(r,cPE)
if(_oz(z,0,e,s,gg)){cPE.wxVkey=1
var hQE=_v()
_(cPE,hQE)
var oRE=function(oTE,cSE,lUE,gg){
var tWE=_v()
_(lUE,tWE)
var eXE=_oz(z,4,oTE,cSE,gg)
var bYE=_gd(x[0],eXE,e_,d_)
if(bYE){
var oZE=_1z(z,3,oTE,cSE,gg) || {}
var cur_globalf=gg.f
tWE.wxXCkey=3
bYE(oZE,oZE,tWE,gg)
gg.f=cur_globalf
}
else _w(eXE,x[0],1,93)
return lUE
}
hQE.wxXCkey=2
_2z(z,1,oRE,e,s,gg,hQE,'item','index','index')
}
cPE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/dacu-baopin-floor/index.wxml'] = [$gwx14_XC_14, './lancer-async/components/dacu-baopin-floor/index.wxml'];else __wxAppCode__['lancer-async/components/dacu-baopin-floor/index.wxml'] = $gwx14_XC_14( './lancer-async/components/dacu-baopin-floor/index.wxml' );
	;__wxRoute = "lancer-async/components/dacu-baopin-floor/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/dacu-baopin-floor/index.js";define("lancer-async/components/dacu-baopin-floor/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{activityId:String,scene:{type:String,value:"config"},floorConfig:Array,containerStyleConfig:Object,tabStyle:Object,colorConfig:Object,moreConfig:Object,noDataStyle:Object,autoplay:Boolean,lancer:Object},data:{compVisible:!1},attached:function(){var t=((getCurrentPages()||[]).pop()||{}||{}).options;this.sortFloorConfig(t)},detached:function(){},methods:{sortFloorConfig:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=t||{},e=o.buType,i=void 0===e?-1:e,n=o.tabId,a=o.baopinItems,c=this.data,r=c.activityId,s=c.scene,b=c.floorConfig,f=void 0===b?[]:b;f.sort((function(t,o){return t&&t.buType===i?-1:o&&o.buType===i?1:0})),f.forEach((function(t){t&&t.buType===i&&Object.assign(t,{tabId:n,scene:s,baopinItems:a}),t&&(t.activityId=r)})),this.setData({floorConfig:f,compVisible:!0})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/dacu-baopin-floor/index.js'});require("lancer-async/components/dacu-baopin-floor/index.js");