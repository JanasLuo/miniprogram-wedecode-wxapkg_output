$gwx5_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_1 || [];
function gz$gwx5_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'doNothing'])
Z([3,'cinema-list-modal-content'])
Z([3,'cinemaListScroll'])
Z([3,'cinema-list scroll-view-stats'])
Z([3,'idx'])
Z([[7],[3,'cinemaList']])
Z([3,'item'])
Z([[9],[[9],[[10],[[7],[3,'item']]],[[8],'selectId',[[7],[3,'selectId']]]],[[8],'idx',[[7],[3,'idx']]]])
Z([3,'cinema-item'])
Z(z[8])
Z([3,'onSelect'])
Z([a,[3,'cinema-list-item '],[[2,'?:'],[[2,'==='],[[7],[3,'id']],[[7],[3,'selectId']]],[1,'selected-item'],[1,'']]])
Z([[7],[3,'id']])
Z([[7],[3,'idx']])
Z([[7],[3,'name']])
Z([[7],[3,'distance']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_1=true;
var x=['./pages/dealsub/components/cinema-list/_index.wxml'];d_[x[0]]={}
d_[x[0]]["cinema-item"]=function(e,s,r,gg){
var z=gz$gwx5_XC_1_1()
var b=x[0]+':cinema-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/dealsub/components/cinema-list/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',10,'class',1,'data-cinema-id',2,'data-cinema-index',3,'data-cinema-name',4],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,15,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_1_1()
var oJ=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var lK=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',2,'class',1],[],e,s,gg)
var aL=_v()
_(lK,aL)
var tM=function(bO,eN,oP,gg){
var oR=_v()
_(oP,oR)
var fS=_oz(z,8,bO,eN,gg)
var cT=_gd(x[0],fS,e_,d_)
if(cT){
var hU=_1z(z,7,bO,eN,gg) || {}
var cur_globalf=gg.f
oR.wxXCkey=3
cT(hU,hU,oR,gg)
gg.f=cur_globalf
}
else _w(fS,x[0],1,451)
return oP
}
aL.wxXCkey=2
_2z(z,5,tM,e,s,gg,aL,'item','idx','item')
_(oJ,lK)
_(r,oJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/dealsub/components/cinema-list/_index.wxml'] = [$gwx5_XC_1, './pages/dealsub/components/cinema-list/_index.wxml'];else __wxAppCode__['pages/dealsub/components/cinema-list/_index.wxml'] = $gwx5_XC_1( './pages/dealsub/components/cinema-list/_index.wxml' );
	;__wxRoute = "pages/dealsub/components/cinema-list/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/dealsub/components/cinema-list/_index.js";define("pages/dealsub/components/cinema-list/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.version.split("wallet-v")[1];e.MovieComponent({properties:{cinemaId:{type:Number,observer:function(e){this.setData({selectId:e})}},investmentId:Number,show:Boolean,cinemaList:Array},data:{selectId:null},methods:{onHide:function(){this.triggerEvent("cinemaListModalHide",{},{})},doNothing:function(){},onSelect:function(e){var t=this,n=e.currentTarget.dataset,i=n.cinemaId,a=n.cinemaName,s=n.cinemaIndex;this.setData({selectId:i},(function(){t.triggerEvent("cinemaListDataUpdate",{cinemaId:i,cinemaName:a,index:s},{})}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/dealsub/components/cinema-list/_index.js'});require("pages/dealsub/components/cinema-list/_index.js");