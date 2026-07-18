$gwx40_XC_112=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx40_XC_112 || [];
function gz$gwx40_XC_112_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_XC_112_1)return __WXML_GLOBAL__.ops_cached.$gwx40_XC_112_1
__WXML_GLOBAL__.ops_cached.$gwx40_XC_112_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'sug-container gA '],[[2,'?:'],[[7],[3,'isVillagerStyle']],[1,'villager-style'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isShow']],[1,''],[1,'hide']]])
Z([a,[3,'--headerHeight: '],[[7],[3,'headerHeight']],[3,'rpx']])
Z([3,'prevent'])
Z([3,'header-area'])
Z([3,'body-area'])
Z([1,true])
Z(z[5])
Z([[7],[3,'guessSearchWordTitle']])
Z([[7],[3,'guessSearchWords']])
Z([[7],[3,'isVillagerStyle']])
Z([[2,'>'],[[6],[[7],[3,'suggests']],[3,'length']],[1,0]])
Z([3,'suggestItem'])
Z([[7],[3,'suggests']])
Z(z[5])
Z([[7],[3,'requestid']])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'suggestItem']],[3,'type']],[1,1]],[1,'search-suggest-guide'],[1,'search-suggest']])
Z([[7],[3,'index']])
Z(z[5])
Z([3,'handleClick'])
Z([3,'suggest-item'])
Z([[6],[[7],[3,'suggestItem']],[3,'searchText']])
Z([[6],[[7],[3,'suggestItem']],[3,'type']])
Z([3,'icon'])
Z([[6],[[7],[3,'suggestItem']],[3,'icon']])
Z([[12],[[6],[[7],[3,'tools']],[3,'getIconSize']],[[5],[[7],[3,'isVillagerStyle']]]])
Z([3,'suggest-text'])
Z([[6],[[7],[3,'suggestItem']],[3,'showText']])
Z([[6],[[7],[3,'item']],[3,'style']])
Z([a,[[6],[[7],[3,'item']],[3,'text']]])
})(__WXML_GLOBAL__.ops_cached.$gwx40_XC_112_1);return __WXML_GLOBAL__.ops_cached.$gwx40_XC_112_1
}
__WXML_GLOBAL__.ops_set.$gwx40_XC_112=z;
__WXML_GLOBAL__.ops_init.$gwx40_XC_112=true;
var x=['./youxuan-sub-3/d6d1.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx40_XC_112_1()
var bOMC=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oPMC=_mz(z,'view',['catch:touchmove',2,'class',1],[],e,s,gg)
_(bOMC,oPMC)
var xQMC=_mz(z,'scroll-view',['class',4,'scrollWithAnimation',1,'scrollY',2],[],e,s,gg)
var fSMC=_mz(z,'fjje',['guessSearchWordTitle',7,'guessSearchWords',1,'isVillagerStyle',2],[],e,s,gg)
_(xQMC,fSMC)
var oRMC=_v()
_(xQMC,oRMC)
if(_oz(z,10,e,s,gg)){oRMC.wxVkey=1
var cTMC=_v()
_(oRMC,cTMC)
var hUMC=function(cWMC,oVMC,oXMC,gg){
var aZMC=_mz(z,'ebdf',['blockStyle',13,'handleReportId',1,'lxId',2,'lxIndex',3,'newAdd',4],[],cWMC,oVMC,gg)
var t1MC=_mz(z,'view',['bind:tap',18,'class',1,'data-search-text',2,'data-type',3],[],cWMC,oVMC,gg)
var e2MC=_mz(z,'aebi',['isBlockImg',-1,'class',22,'src',1,'webpConf',2],[],cWMC,oVMC,gg)
_(t1MC,e2MC)
var b3MC=_n('view')
_rz(z,b3MC,'class',25,cWMC,oVMC,gg)
var o4MC=_v()
_(b3MC,o4MC)
var x5MC=function(f7MC,o6MC,c8MC,gg){
var o0MC=_n('text')
_rz(z,o0MC,'style',27,f7MC,o6MC,gg)
var cANC=_oz(z,28,f7MC,o6MC,gg)
_(o0MC,cANC)
_(c8MC,o0MC)
return c8MC
}
o4MC.wxXCkey=2
_2z(z,26,x5MC,cWMC,oVMC,gg,o4MC,'item','index','')
_(t1MC,b3MC)
_(aZMC,t1MC)
_(oXMC,aZMC)
return oXMC
}
cTMC.wxXCkey=4
_2z(z,12,hUMC,e,s,gg,cTMC,'suggestItem','index','')
}
oRMC.wxXCkey=1
oRMC.wxXCkey=3
_(bOMC,xQMC)
_(r,bOMC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx40_XC_112";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx40_XC_112();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-3/d6d1.wxml'] = [$gwx40_XC_112, './youxuan-sub-3/d6d1.wxml'];else __wxAppCode__['youxuan-sub-3/d6d1.wxml'] = $gwx40_XC_112( './youxuan-sub-3/d6d1.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['youxuan-sub-3/d6d1.wxss'] = setCssToHead([[2,"./youxuan-sub-3/0b4b.wxss"],".",[1],"sug-container{--title-fs:",[0,30],";--title-lh:",[0,42],";--title-pd:",[0,20]," ",[0,24]," ",[0,8],";--gs-list-margin:0 ",[0,16]," ",[0,12],";--gs-list-mh:",[0,74],";--sug-icon-margin:0 ",[0,12]," 0 ",[0,24],";--sug-h:",[0,90],";--sug-fs:",[0,28],"}\n.",[1],"sug-container.",[1],"villager-style{--title-fs:",[0,34],";--title-lh:",[0,48],";--title-pd:",[0,24]," ",[0,24]," ",[0,6],";--gs-list-margin:0 ",[0,14]," ",[0,14],";--gs-list-mh:",[0,86],";--sug-icon-margin:0 ",[0,8]," 0 ",[0,24],";--sug-h:",[0,96],";--sug-fs:",[0,34],"}\n.",[1],"sug-container.",[1],"hide{visibility:hidden}\n.",[1],"header-area{background:transparent;pointer-events:none;top:0}\n.",[1],"body-area,.",[1],"header-area{height:100vh;left:0;position:fixed;width:100vw;z-index:var(--sug-z-index)}\n.",[1],"body-area{background-color:var(--base-cmp-bg-color);border-radius:var(--header-bottom-mask-border-radius) var(--header-bottom-mask-border-radius) 0 0;top:var(--headerHeight)}\n.",[1],"guess-search-word-title{color:#000000e5;font-family:PingFang SC;font-size:var(--title-fs);font-weight:500;line-height:var(--title-lh);padding:var(--title-pd)}\n.",[1],"guess-search-word-list{margin:var(--gs-list-margin);max-height:var(--gs-list-mh);overflow:hidden}\n.",[1],"suggest-item{align-items:center;color:#000000e5;display:flex;font-size:var(--sug-fs);font-weight:400;height:var(--sug-h);line-height:",[0,40],";position:relative}\n.",[1],"suggest-item .",[1],"icon{margin:var(--sug-icon-margin)}\n.",[1],"suggest-item .",[1],"suggest-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"suggest-item:after{background-color:#f0f0f0;bottom:0;content:\x22\x22;height:",[0,2],";left:0;position:absolute;transform:scaleY(.5);transform-origin:bottom;width:100%}\n",],undefined,{path:"./youxuan-sub-3/d6d1.wxss"});
}