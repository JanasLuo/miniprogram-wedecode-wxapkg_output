$gwx58_XC_105=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_105 || [];
function gz$gwx58_XC_105_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_105_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_105_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_105_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'linkType']],[1,1]])
Z([3,'handleAllAreaLink'])
Z([3,'allarea-link'])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'linkType']],[1,2]],[[6],[[7],[3,'linkConfig']],[3,'hotAreas']]],[[6],[[6],[[7],[3,'linkConfig']],[3,'hotAreas']],[3,'length']]])
Z([3,'hotarea'])
Z([[6],[[7],[3,'linkConfig']],[3,'hotAreas']])
Z([3,'unique'])
Z([[6],[[6],[[7],[3,'hotarea']],[3,'extraData']],[3,'otherWeappAppid']])
Z([3,'handleHotareaNavigate'])
Z([3,'position: absolute; left: 0; right: 0; top: 0; bottom: 0;'])
Z([[7],[3,'hotarea']])
Z([[6],[[7],[3,'hotarea']],[3,'linkType']])
Z([[6],[[6],[[7],[3,'hotarea']],[3,'extraData']],[3,'otherWeappLink']])
Z([[6],[[6],[[7],[3,'hotarea']],[3,'extraData']],[3,'shortLink']])
Z([a,[3,'position: absolute; left: '],[[6],[[7],[3,'hotarea']],[3,'left']],[3,'vw; top: '],[[6],[[7],[3,'hotarea']],[3,'top']],[3,'vh; width: '],[[6],[[7],[3,'hotarea']],[3,'width']],[3,'vw; height: '],[[6],[[7],[3,'hotarea']],[3,'height']],[3,'vh;']])
Z([[2,'?:'],[[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'hotarea']],[3,'extraData']],[3,'useShortLink']],[1,'1']],[[2,'==='],[[6],[[6],[[7],[3,'hotarea']],[3,'extraData']],[3,'useShortLink']],[1,1]]],[1,1],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_105_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_105_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_105=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_105=true;
var x=['./packages/async-main/components/showcase/components/video-ad-link/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_105_1()
var lKGB=_n('view')
var aLGB=_v()
_(lKGB,aLGB)
if(_oz(z,0,e,s,gg)){aLGB.wxVkey=1
var eNGB=_mz(z,'view',['bind:tap',1,'class',1],[],e,s,gg)
_(aLGB,eNGB)
}
var tMGB=_v()
_(lKGB,tMGB)
if(_oz(z,3,e,s,gg)){tMGB.wxVkey=1
var bOGB=_v()
_(tMGB,bOGB)
var oPGB=function(oRGB,xQGB,fSGB,gg){
var hUGB=_mz(z,'a',['appId',7,'bind:navigate',1,'customStyle',2,'data-hotarea',3,'linkType',4,'path',5,'shortLink',6,'style',7,'useShortLink',8],[],oRGB,xQGB,gg)
_(fSGB,hUGB)
return fSGB
}
bOGB.wxXCkey=4
_2z(z,5,oPGB,e,s,gg,bOGB,'hotarea','index','unique')
}
aLGB.wxXCkey=1
tMGB.wxXCkey=1
tMGB.wxXCkey=3
_(r,lKGB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_105";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_105();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-main/components/showcase/components/video-ad-link/index.wxml'] = [$gwx58_XC_105, './packages/async-main/components/showcase/components/video-ad-link/index.wxml'];else __wxAppCode__['packages/async-main/components/showcase/components/video-ad-link/index.wxml'] = $gwx58_XC_105( './packages/async-main/components/showcase/components/video-ad-link/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['packages/async-main/components/showcase/components/video-ad-link/index.wxss'] = setCssToHead([".",[1],"allarea-link{position:absolute;top:0;left:0;width:100%;height:100%}\n",],undefined,{path:"./packages/async-main/components/showcase/components/video-ad-link/index.wxss"});
}