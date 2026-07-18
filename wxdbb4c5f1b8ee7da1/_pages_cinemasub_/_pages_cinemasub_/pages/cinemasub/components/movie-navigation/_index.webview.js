$gwx28_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_4 || [];
function gz$gwx28_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'movie-navigation-wrap'])
Z([a,[3,'movie-navigtaion-class custom-navigtaion-class '],[[2,'&&'],[[7],[3,'hide']],[1,'hide']]])
Z([a,[3,'padding-top: '],[[7],[3,'navigtaionHeight']],[3,'px;background-color:'],[[2,'?:'],[[2,'==='],[[7],[3,'navType']],[1,2]],[1,'#fff'],[[7],[3,'navBgColor']]]])
Z([a,[3,'movie-fixed-navigtaion movie-navigtaion-class '],z[1][2],[3,' '],[[2,'&&'],[[7],[3,'isIphone']],[1,'ios']],[3,' '],[[2,'&&'],[[7],[3,'showBackImage']],[1,'show-back']]])
Z([a,z[2][1],z[2][2],[3,'px; background-color:#fff;opacity: '],[[2,'?:'],[[2,'==='],[[7],[3,'navType']],[1,1]],[[7],[3,'navOpacity']],[1,1]]])
Z([3,'navi-main-wrap'])
Z([[7],[3,'posterImage']])
Z([3,'movie-poster'])
Z([3,'false'])
Z([3,'aspectFill'])
Z(z[6])
Z([3,'movie-info-wrap'])
Z([3,'movie-title'])
Z([a,[[7],[3,'navigationText']]])
Z([3,'movie-desc'])
Z([a,[[7],[3,'navigationDesc']]])
Z([[7],[3,'showBackImage']])
Z([3,'back'])
Z([3,'back-container'])
Z([a,[3,'top: '],[[2,'+'],[[7],[3,'navigtaionHeight']],[1,8]],[3,'px']])
Z(z[16])
Z([a,[3,'back-image '],[[2,'?:'],[[2,'||'],[[2,'>='],[[7],[3,'navOpacity']],[1,0.5]],[[2,'==='],[[7],[3,'navType']],[1,2]]],[1,'dark'],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_4=true;
var x=['./pages/cinemasub/components/movie-navigation/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_4_1()
var xKN=_n('view')
_rz(z,xKN,'class',0,e,s,gg)
var fMN=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
_(xKN,fMN)
var cNN=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var hON=_n('view')
_rz(z,hON,'class',5,e,s,gg)
var oPN=_v()
_(hON,oPN)
if(_oz(z,6,e,s,gg)){oPN.wxVkey=1
var cQN=_mz(z,'image',['class',7,'lazyLoad',1,'mode',2,'src',3],[],e,s,gg)
_(oPN,cQN)
}
var oRN=_n('view')
_rz(z,oRN,'class',11,e,s,gg)
var lSN=_n('view')
_rz(z,lSN,'class',12,e,s,gg)
var aTN=_oz(z,13,e,s,gg)
_(lSN,aTN)
_(oRN,lSN)
var tUN=_n('view')
_rz(z,tUN,'class',14,e,s,gg)
var eVN=_oz(z,15,e,s,gg)
_(tUN,eVN)
_(oRN,tUN)
_(hON,oRN)
oPN.wxXCkey=1
_(cNN,hON)
_(xKN,cNN)
var oLN=_v()
_(xKN,oLN)
if(_oz(z,16,e,s,gg)){oLN.wxVkey=1
var bWN=_mz(z,'view',['bindtap',17,'class',1,'style',2],[],e,s,gg)
var oXN=_v()
_(bWN,oXN)
if(_oz(z,20,e,s,gg)){oXN.wxVkey=1
var xYN=_n('view')
_rz(z,xYN,'class',21,e,s,gg)
_(oXN,xYN)
}
oXN.wxXCkey=1
_(oLN,bWN)
}
oLN.wxXCkey=1
_(r,xKN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/components/movie-navigation/_index.wxml'] = [$gwx28_XC_4, './pages/cinemasub/components/movie-navigation/_index.wxml'];else __wxAppCode__['pages/cinemasub/components/movie-navigation/_index.wxml'] = $gwx28_XC_4( './pages/cinemasub/components/movie-navigation/_index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/cinemasub/components/movie-navigation/_index.wxss'] = setCssToHead([".",[1],"movie-navigtaion-class{height:",[0,90],";overflow:hidden;transition:height .3s linear,padding-top .3s linear;width:100%}\n.",[1],"movie-navigtaion-class.",[1],"hide{height:0!important;padding-top:0!important}\n.",[1],"movie-navigation-wrap .",[1],"back-container{box-sizing:border-box;height:",[0,54],";left:",[0,14],";padding:",[0,18]," 0 ",[0,16]," ",[0,16],";position:fixed;width:",[0,38],";z-index:9999}\n.",[1],"movie-navigation-wrap .",[1],"back-container .",[1],"back-image{border-bottom:",[0,4]," solid #fff;border-left:",[0,4]," solid #fff;-webkit-flex-shrink:0;flex-shrink:0;height:",[0,22],";opacity:1!important;-webkit-transform:rotate(45deg);transform:rotate(45deg);-webkit-transform-origin:center;transform-origin:center;width:",[0,22],"}\n.",[1],"movie-navigation-wrap .",[1],"back-container .",[1],"back-image.",[1],"dark{border-bottom:",[0,4]," solid #000;border-left:",[0,4]," solid #000}\n.",[1],"movie-fixed-navigtaion{-webkit-align-items:center;align-items:center;background-color:#1f1f26;color:#fff;display:-webkit-flex;display:flex;-webkit-justify-content:flex-start;justify-content:flex-start;left:0;position:fixed;top:0;z-index:9998}\n.",[1],"movie-fixed-navigtaion.",[1],"ios .",[1],"navi-text{padding-right:",[0,20],";text-align:center}\n.",[1],"movie-fixed-navigtaion .",[1],"navi-main-wrap{box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-wrap:nowrap;flex-wrap:nowrap;padding-left:",[0,78],";padding-right:",[0,180],"}\n.",[1],"movie-fixed-navigtaion .",[1],"navi-main-wrap .",[1],"movie-poster{border-radius:",[0,8],";display:block;-webkit-flex-shrink:0;flex-shrink:0;height:",[0,64],";margin-right:",[0,16],";width:",[0,46],"}\n.",[1],"movie-fixed-navigtaion .",[1],"navi-main-wrap .",[1],"movie-info-wrap{margin-top:",[0,-2],";max-width:",[0,420],"}\n.",[1],"movie-fixed-navigtaion .",[1],"navi-main-wrap .",[1],"movie-title{color:#000;font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;height:",[0,36],";line-height:",[0,36],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"movie-fixed-navigtaion .",[1],"navi-main-wrap .",[1],"movie-title.",[1],"light{color:#fff}\n.",[1],"movie-fixed-navigtaion .",[1],"navi-main-wrap .",[1],"movie-desc{color:#faaf00;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;height:",[0,34],";letter-spacing:0;line-height:",[0,34],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n",],undefined,{path:"./pages/cinemasub/components/movie-navigation/_index.wxss"});
}