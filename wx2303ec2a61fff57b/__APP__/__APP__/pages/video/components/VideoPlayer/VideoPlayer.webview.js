$gwx_XC_190=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_190 || [];
function gz$gwx_XC_190_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_190_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_190_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_190_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onPlayerTap'])
Z([a,[3,'video-player '],[[2,'?:'],[[7],[3,'paused']],[1,'player-pause'],[1,'player-playing']],[3,' '],[[2,'?:'],[[7],[3,'loading']],[1,'player-isloading'],[1,'']]])
Z([[7],[3,'autoplay']])
Z([3,'onEndedChange'])
Z([3,'onLoadedMetaData'])
Z([3,'onPauseChange'])
Z([3,'onPlayChange'])
Z([3,'onProgressChange'])
Z([3,'onTimeUpdate'])
Z([3,'onWaiting'])
Z([1,false])
Z([3,'video'])
Z([[7],[3,'loop']])
Z(z[10])
Z([[7],[3,'src']])
Z([3,'play'])
Z([3,'player-start'])
Z([3,'/images/video-player/play.svg'])
Z([3,'player-loading'])
Z([3,'/images/video-player/loading.svg'])
Z([3,'player-controls'])
Z([3,'onProgressTouchEnd'])
Z([3,'onProgressTouchMove'])
Z([3,'onProgressTouchStart'])
Z([a,[3,'player-progress '],[[2,'?:'],[[7],[3,'isDragging']],[1,'progress-dragging'],[1,'']]])
Z([3,'player-progress-outer'])
Z([3,'player-progress-played'])
Z([a,[3,'width: '],[[7],[3,'progress']],[3,'%']])
Z([3,'player-progress-btn'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_190_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_190_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_190=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_190=true;
var x=['./pages/video/components/VideoPlayer/VideoPlayer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_190_1()
var aL6E=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var tM6E=_mz(z,'video',['autoplay',2,'bindended',1,'bindloadedmetadata',2,'bindpause',3,'bindplay',4,'bindprogress',5,'bindtimeupdate',6,'bindwaiting',7,'controls',8,'id',9,'loop',10,'showCenterPlayBtn',11,'src',12],[],e,s,gg)
_(aL6E,tM6E)
var eN6E=_mz(z,'view',['bind:tap',15,'class',1],[],e,s,gg)
var bO6E=_n('image')
_rz(z,bO6E,'src',17,e,s,gg)
_(eN6E,bO6E)
_(aL6E,eN6E)
var oP6E=_n('view')
_rz(z,oP6E,'class',18,e,s,gg)
var xQ6E=_n('image')
_rz(z,xQ6E,'src',19,e,s,gg)
_(oP6E,xQ6E)
_(aL6E,oP6E)
var oR6E=_n('view')
_rz(z,oR6E,'class',20,e,s,gg)
var fS6E=_mz(z,'view',['bindtouchend',21,'bindtouchmove',1,'bindtouchstart',2,'class',3],[],e,s,gg)
var cT6E=_n('view')
_rz(z,cT6E,'class',25,e,s,gg)
var hU6E=_mz(z,'view',['class',26,'style',1],[],e,s,gg)
var oV6E=_n('view')
_rz(z,oV6E,'class',28,e,s,gg)
_(hU6E,oV6E)
_(cT6E,hU6E)
_(fS6E,cT6E)
_(oR6E,fS6E)
_(aL6E,oR6E)
_(r,aL6E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_190";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_190();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video/components/VideoPlayer/VideoPlayer.wxml'] = [$gwx_XC_190, './pages/video/components/VideoPlayer/VideoPlayer.wxml'];else __wxAppCode__['pages/video/components/VideoPlayer/VideoPlayer.wxml'] = $gwx_XC_190( './pages/video/components/VideoPlayer/VideoPlayer.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video/components/VideoPlayer/VideoPlayer.wxss'] = setCssToHead([".",[1],"video-player{position:relative}\n.",[1],"video-player,.",[1],"video-player wx-video{height:100%;width:100%}\n.",[1],"video-player .",[1],"player-start{background:rgba(0,0,0,.38);border-radius:50%;display:none;display:inline-block;height:",[0,128],";left:50%;line-height:",[0,128],";margin:",[0,-64]," auto auto ",[0,-64],";overflow:hidden;position:absolute;text-align:center;top:50%;vertical-align:middle;width:",[0,128],";z-index:115}\n.",[1],"video-player .",[1],"player-start wx-image{height:100%;width:100%}\n@-webkit-keyframes loadingRotate{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n25%{-webkit-transform:rotate(90deg);transform:rotate(90deg)}\n50%{-webkit-transform:rotate(180deg);transform:rotate(180deg)}\n75%{-webkit-transform:rotate(270deg);transform:rotate(270deg)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes loadingRotate{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n25%{-webkit-transform:rotate(90deg);transform:rotate(90deg)}\n50%{-webkit-transform:rotate(180deg);transform:rotate(180deg)}\n75%{-webkit-transform:rotate(270deg);transform:rotate(270deg)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}.",[1],"video-player .",[1],"player-loading{display:none;height:",[0,188],";left:50%;margin:",[0,-94]," auto auto ",[0,-94],";overflow:hidden;position:absolute;top:50%;-webkit-transform:scale(.7);transform:scale(.7);width:",[0,188],"}\n.",[1],"video-player .",[1],"player-loading wx-image{-webkit-animation:loadingRotate 1s linear infinite;animation:loadingRotate 1s linear infinite;border-radius:50%;height:100%;-webkit-transform-origin:center;transform-origin:center;width:100%}\n.",[1],"video-player .",[1],"player-controls{background-image:linear-gradient(180deg,transparent,rgba(0,0,0,.37),rgba(0,0,0,.75),rgba(0,0,0,.75));bottom:0;display:-webkit-flex;display:flex;height:",[0,80],";left:0;position:absolute;right:0;z-index:10}\n.",[1],"video-player .",[1],"player-progress{height:",[0,40],";left:",[0,24],";line-height:",[0,40],";position:absolute;right:",[0,24],";top:",[0,-30],";z-index:35}\n.",[1],"video-player .",[1],"player-progress .",[1],"player-progress-outer{background:hsla(0,0%,100%,.3);cursor:pointer;height:",[0,2],";line-height:",[0,2],";margin-top:",[0,17],";position:relative;width:100%}\n.",[1],"video-player .",[1],"player-progress .",[1],"player-progress-cache,.",[1],"video-player .",[1],"player-progress .",[1],"player-progress-played{height:100%;left:0;line-height:1;position:absolute;top:0}\n.",[1],"video-player .",[1],"player-progress .",[1],"player-progress-played{background-color:red;background-image:linear-gradient(-90deg,#fa1f41,#e31106);border-radius:0 ",[0,1]," ",[0,1]," 0;width:0}\n.",[1],"video-player .",[1],"player-progress .",[1],"player-progress-cache{background:hsla(0,0%,100%,.5);width:0}\n.",[1],"video-player .",[1],"player-progress .",[1],"player-progress-btn{background:#fff;border-radius:",[0,60],";box-shadow:0 0 ",[0,4]," 0 rgba(0,0,0,.26);display:none;height:",[0,26],";left:0;left:100%;position:absolute;top:",[0,-10],";-webkit-transform:translate(-50%);transform:translate(-50%);width:",[0,26],";z-index:36}\n.",[1],"video-player .",[1],"progress-dragging .",[1],"player-progress-outer{height:",[0,6],";line-height:",[0,6],"}\n.",[1],"video-player .",[1],"progress-dragging .",[1],"player-progress-played{border-radius:0 ",[0,3]," ",[0,3]," 0}\n.",[1],"player-isloading .",[1],"player-loading,.",[1],"video-player .",[1],"progress-dragging .",[1],"player-progress-btn{display:block}\n.",[1],"player-playing .",[1],"player-start{display:none}\n.",[1],"player-pause .",[1],"player-start{display:block}\n.",[1],"player-pause .",[1],"player-loading{display:none!important}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/video/components/VideoPlayer/VideoPlayer.wxss:1:1316)",{path:"./pages/video/components/VideoPlayer/VideoPlayer.wxss"});
}