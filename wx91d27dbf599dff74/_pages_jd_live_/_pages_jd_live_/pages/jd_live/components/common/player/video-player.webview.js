$gwx83_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_12 || [];
function gz$gwx83_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'video-player '],[[7],[3,'fillMode']]])
Z([3,'video-player'])
Z([a,[3,'padding-top:'],[[6],[[7],[3,'safeArea']],[3,'top']],[3,'px;']])
Z([[7],[3,'autoPlay']])
Z([3,'onPlayEnd'])
Z([3,'attachContextToApp'])
Z([3,'videoErrorCallback'])
Z([3,'removeContextToApp'])
Z([3,'onLoadMetaData'])
Z([3,'onPause'])
Z([3,'onPlay'])
Z([3,'onSeekComplete'])
Z([3,'onTimeUpdate'])
Z([3,'onWaiting'])
Z([3,'video'])
Z([1,false])
Z([3,'myVideo'])
Z([[7],[3,'initialTime']])
Z([[7],[3,'objectFit']])
Z([[2,'?:'],[[7],[3,'showMini']],[[4],[[5],[1,'push']]],[[4],[[5]]]])
Z(z[15])
Z([[7],[3,'src']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'fillMode']],[1,'contain']],[[2,'+'],[[2,'+'],[1,'height: '],[[7],[3,'videoHeight']]],[1,';']],[1,'']])
Z([3,'waiting'])
Z([[2,'!'],[[7],[3,'waiting']]])
Z([3,'aspectFit'])
Z([3,'https://storage.360buyimg.com/privatedomain/prod/miniprogram/assets/loading.gif'])
Z([[7],[3,'posterAnimation']])
Z([3,'poster'])
Z([3,'aspectFill'])
Z([[7],[3,'poster']])
Z([[7],[3,'playBtnAnimation']])
Z([3,'play'])
Z([3,'play-button'])
Z([[7],[3,'showControl']])
Z([3,'seekPlayTime'])
Z([3,'togglePlaying'])
Z([3,'video-progress'])
Z([[7],[3,'currentTime']])
Z([[7],[3,'duration']])
Z([[7],[3,'isPaused']])
Z([3,'left'])
Z(z[41])
Z([3,'right'])
Z(z[43])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_12=true;
var x=['./pages/jd_live/components/common/player/video-player.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_12_1()
var oVH=_mz(z,'view',['class',0,'id',1,'style',1],[],e,s,gg)
var oXH=_mz(z,'video',['autoplay',3,'bindended',1,'bindenterpictureinpicture',2,'binderror',3,'bindleavepictureinpicture',4,'bindloadedmetadata',5,'bindpause',6,'bindplay',7,'bindseekcomplete',8,'bindtimeupdate',9,'bindwaiting',10,'class',11,'controls',12,'id',13,'initialTime',14,'objectFit',15,'pictureInPictureMode',16,'showCenterPlayBtn',17,'src',18,'style',19],[],e,s,gg)
_(oVH,oXH)
var lYH=_mz(z,'image',['class',23,'hidden',1,'mode',2,'src',3],[],e,s,gg)
_(oVH,lYH)
var aZH=_mz(z,'image',['animation',27,'class',1,'mode',2,'src',3],[],e,s,gg)
_(oVH,aZH)
var t1H=_mz(z,'view',['animation',31,'bindtap',1,'class',2],[],e,s,gg)
_(oVH,t1H)
var cWH=_v()
_(oVH,cWH)
if(_oz(z,34,e,s,gg)){cWH.wxVkey=1
var e2H=_mz(z,'progress-bar',['bind:timeChange',35,'bind:togglePlaying',1,'class',2,'currentTime',3,'duration',4,'paused',5],[],e,s,gg)
var b3H=_n('view')
_rz(z,b3H,'slot',41,e,s,gg)
var o4H=_n('slot')
_rz(z,o4H,'name',42,e,s,gg)
_(b3H,o4H)
_(e2H,b3H)
var x5H=_n('view')
_rz(z,x5H,'slot',43,e,s,gg)
var o6H=_n('slot')
_rz(z,o6H,'name',44,e,s,gg)
_(x5H,o6H)
_(e2H,x5H)
_(cWH,e2H)
}
cWH.wxXCkey=1
cWH.wxXCkey=3
_(r,oVH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/player/video-player.wxml'] = [$gwx83_XC_12, './pages/jd_live/components/common/player/video-player.wxml'];else __wxAppCode__['pages/jd_live/components/common/player/video-player.wxml'] = $gwx83_XC_12( './pages/jd_live/components/common/player/video-player.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/common/player/video-player.wxss'] = setCssToHead([".",[1],"video-player{position:absolute;top:0;right:0;bottom:0;left:0;transition:padding-top .3s ease;overflow:hidden}\n.",[1],"video-player .",[1],"play-button{position:absolute;top:50%;left:50%;z-index:1;width:60px;height:60px;margin-top:-30px;margin-left:-30px;background-color:transparent;background-image:url(https://storage.360buyimg.com/privatedomain/prod/miniprogram/assets/player.png);background-repeat:no-repeat;background-position:0 0;background-size:127px 105px;border:none;opacity:0}\n.",[1],"video-player.",[1],"fill .",[1],"video{width:100%;height:100%}\n.",[1],"video-player.",[1],"contain .",[1],"video{width:100%;height:0;max-height:100%}\n.",[1],"video-player .",[1],"poster{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}\n.",[1],"video-player .",[1],"waiting{position:absolute;top:50%;left:50%;width:100px;height:40px;margin:-25px 0 0 -50px;z-index:10}\n",],undefined,{path:"./pages/jd_live/components/common/player/video-player.wxss"});
}