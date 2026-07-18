$gwx69_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_45 || [];
function gz$gwx69_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!'],[[7],[3,'hidden']]],[[2,'!'],[[7],[3,'loading']]]])
Z([[6],[[7],[3,'list']],[3,'uid']])
Z([[7],[3,'openSubscribeModal']])
Z(z[2])
Z([[2,'=='],[[6],[[7],[3,'singleGoodsList']],[3,'length']],[1,1]])
Z([[7],[3,'area']])
Z([3,'requestSubscribeMessage'])
Z([[7],[3,'list']])
Z([[7],[3,'mpmStyle']])
Z([[7],[3,'pageId']])
Z([[7],[3,'query']])
Z([[7],[3,'singleGoodsList']])
Z([[7],[3,'singleSubscribeStatus']])
Z([[2,'=='],[[6],[[7],[3,'doubleGoodsList']],[3,'length']],[1,2]])
Z(z[5])
Z(z[6])
Z([[7],[3,'defaultCurIndex']])
Z([[7],[3,'doubleSubscribeStatus']])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z([[7],[3,'doubleGoodsList']])
Z([[7],[3,'loading']])
Z([3,'componentSkeleton'])
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_45=true;
var x=['./pages/marketing/glb/components/jdc-limitedpurchase/skin1/jdc-limitedpurchase.wxml','../skeleton/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_45_1()
var cOHB=e_[x[0]].i
_ai(cOHB,x[1],e_,x[0],1,1)
var oPHB=_v()
_(r,oPHB)
if(_oz(z,0,e,s,gg)){oPHB.wxVkey=1
var aRHB=_n('view')
_rz(z,aRHB,'id',1,e,s,gg)
var tSHB=_v()
_(aRHB,tSHB)
if(_oz(z,2,e,s,gg)){tSHB.wxVkey=1
var oVHB=_n('subscribeModal')
_rz(z,oVHB,'openSubscribeModal',3,e,s,gg)
_(tSHB,oVHB)
}
var eTHB=_v()
_(aRHB,eTHB)
if(_oz(z,4,e,s,gg)){eTHB.wxVkey=1
var xWHB=_mz(z,'single',['area',5,'bind:requestSubscribeMessage',1,'list',2,'mpmStyle',3,'pageId',4,'query',5,'showTabGoodsList',6,'singleSubscribeStatus',7],[],e,s,gg)
_(eTHB,xWHB)
}
var bUHB=_v()
_(aRHB,bUHB)
if(_oz(z,13,e,s,gg)){bUHB.wxVkey=1
var oXHB=_mz(z,'double',['area',14,'bind:requestSubscribeMessage',1,'defaultCurIndex',2,'doubleSubscribeStatus',3,'list',4,'mpmStyle',5,'pageId',6,'query',7,'showTabGoodsList',8],[],e,s,gg)
_(bUHB,oXHB)
}
tSHB.wxXCkey=1
tSHB.wxXCkey=3
eTHB.wxXCkey=1
eTHB.wxXCkey=3
bUHB.wxXCkey=1
bUHB.wxXCkey=3
_(oPHB,aRHB)
}
var lQHB=_v()
_(r,lQHB)
if(_oz(z,23,e,s,gg)){lQHB.wxVkey=1
var fYHB=_v()
_(lQHB,fYHB)
var cZHB=_oz(z,24,e,s,gg)
var h1HB=_gd(x[0],cZHB,e_,d_)
if(h1HB){
var o2HB={}
var cur_globalf=gg.f
fYHB.wxXCkey=3
h1HB(o2HB,o2HB,fYHB,gg)
gg.f=cur_globalf
}
else _w(cZHB,x[0],8,14)
}
oPHB.wxXCkey=1
oPHB.wxXCkey=3
lQHB.wxXCkey=1
cOHB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_45";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb/components/jdc-limitedpurchase/skin1/jdc-limitedpurchase.wxml'] = [$gwx69_XC_45, './pages/marketing/glb/components/jdc-limitedpurchase/skin1/jdc-limitedpurchase.wxml'];else __wxAppCode__['pages/marketing/glb/components/jdc-limitedpurchase/skin1/jdc-limitedpurchase.wxml'] = $gwx69_XC_45( './pages/marketing/glb/components/jdc-limitedpurchase/skin1/jdc-limitedpurchase.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/glb/components/jdc-limitedpurchase/skin1/jdc-limitedpurchase.wxss'] = setCssToHead([[2,"./pages/marketing/glb/components/jdc-limitedpurchase/skeleton/index.wxss"],],undefined,{path:"./pages/marketing/glb/components/jdc-limitedpurchase/skin1/jdc-limitedpurchase.wxss"});
}