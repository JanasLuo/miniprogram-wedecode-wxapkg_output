$gwx16_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_13 || [];
function gz$gwx16_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([[7],[3,'networkSongStauts']])
Z([3,'onReportPageTouch'])
Z([3,'nav-fixed'])
Z([3,'fixed-rea'])
Z([3,'fixed-img'])
Z([[6],[[7],[3,'singerInfo']],[3,'singerUrl']])
Z([3,'fix-msg'])
Z([3,'fixed-name'])
Z([a,[3,' '],[[6],[[7],[3,'singerInfo']],[3,'singerName']],[3,' ']])
Z([[6],[[7],[3,'songs']],[3,'length']])
Z([3,'song-list'])
Z([3,'uploadList'])
Z([[7],[3,'songs']])
Z([[7],[3,'getSingerSongStatus']])
Z([3,'empty-wrap'])
Z([3,'empty-img'])
Z([3,'widthFix'])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/empty.png'])
Z([3,'empty-letter'])
Z([3,'该歌手暂无歌曲'])
Z([3,'handelSong'])
Z([3,'empty-button'])
Z([3,'继续点歌'])
Z([3,'network'])
Z([3,'syncSongList'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_13=true;
var x=['./modules/songrequest/pages/singerdetail/singerdetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_13_1()
var aRP=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1],[],e,s,gg)
_(r,aRP)
var lQP=_v()
_(r,lQP)
if(_oz(z,3,e,s,gg)){lQP.wxVkey=1
var eTP=_mz(z,'view',['bind:touchstart',4,'class',1],[],e,s,gg)
var bUP=_n('view')
_rz(z,bUP,'class',6,e,s,gg)
var oVP=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(bUP,oVP)
_(eTP,bUP)
var xWP=_n('view')
_rz(z,xWP,'class',9,e,s,gg)
var oXP=_n('view')
_rz(z,oXP,'class',10,e,s,gg)
var fYP=_oz(z,11,e,s,gg)
_(oXP,fYP)
_(xWP,oXP)
_(eTP,xWP)
_(lQP,eTP)
var tSP=_v()
_(lQP,tSP)
if(_oz(z,12,e,s,gg)){tSP.wxVkey=1
var cZP=_n('view')
_rz(z,cZP,'class',13,e,s,gg)
var h1P=_mz(z,'songlist',['bind:uploadList',14,'songs',1],[],e,s,gg)
_(cZP,h1P)
_(tSP,cZP)
}
else if(_oz(z,16,e,s,gg)){tSP.wxVkey=2
var o2P=_n('view')
_rz(z,o2P,'class',17,e,s,gg)
var c3P=_n('view')
_rz(z,c3P,'class',18,e,s,gg)
var o4P=_mz(z,'image',['mode',19,'src',1],[],e,s,gg)
_(c3P,o4P)
_(o2P,c3P)
var l5P=_n('view')
_rz(z,l5P,'class',21,e,s,gg)
var a6P=_oz(z,22,e,s,gg)
_(l5P,a6P)
_(o2P,l5P)
var t7P=_mz(z,'view',['catchtap',23,'class',1],[],e,s,gg)
var e8P=_oz(z,25,e,s,gg)
_(t7P,e8P)
_(o2P,t7P)
_(tSP,o2P)
}
tSP.wxXCkey=1
tSP.wxXCkey=3
}
else{lQP.wxVkey=2
var b9P=_n('view')
_rz(z,b9P,'class',26,e,s,gg)
var o0P=_n('network')
_(b9P,o0P)
_(lQP,b9P)
}
var xAQ=_n('note')
_rz(z,xAQ,'bind:syncSongList',27,e,s,gg)
_(r,xAQ)
lQP.wxXCkey=1
lQP.wxXCkey=3
lQP.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/pages/singerdetail/singerdetail.wxml'] = [$gwx16_XC_13, './modules/songrequest/pages/singerdetail/singerdetail.wxml'];else __wxAppCode__['modules/songrequest/pages/singerdetail/singerdetail.wxml'] = $gwx16_XC_13( './modules/songrequest/pages/singerdetail/singerdetail.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/songrequest/pages/singerdetail/singerdetail.wxss'] = setCssToHead(["body{background-color:#f9fafb}\n.",[1],"nav-fixed{background:#fff;border-radius:0 0 ",[0,30]," ",[0,30],";height:",[0,540],";overflow:hidden;top:0;width:100%;z-index:90}\n.",[1],"fixed-rea,.",[1],"nav-fixed{left:0;position:absolute}\n.",[1],"fixed-rea{background:linear-gradient(180deg,rgba(255,56,53,.102),rgba(253,26,24,0));top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.",[1],"fixed-img,.",[1],"fixed-rea{height:",[0,750],";width:",[0,750],"}\n.",[1],"fix-msg{bottom:0;box-sizing:border-box;color:#fff;left:0;padding:0 0 ",[0,48]," ",[0,44],";position:absolute;width:100%;z-index:91}\n.",[1],"fixed-name{font-size:",[0,56],"}\n.",[1],"fixed-fans{color:#fff;font-size:",[0,28],";opacity:.8}\n.",[1],"song-list{box-sizing:border-box;padding-top:",[0,404],"}\n.",[1],"network{height:100vh;left:0;position:absolute;top:0;width:100%}\n.",[1],"empty-wrap{left:50%;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%)}\n.",[1],"empty-img{height:",[0,402],";width:",[0,402],"}\n.",[1],"empty-letter{color:#aeaeae;font-size:",[0,28],";line-height:",[0,40],";margin-top:",[0,20],";text-align:center}\n.",[1],"empty-button{background-color:#ee0909;border-radius:",[0,40],";color:#fff;font-size:",[0,32],";height:",[0,80],";line-height:",[0,80],";margin:",[0,48]," auto 0;text-align:center;width:",[0,360],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/songrequest/pages/singerdetail/singerdetail.wxss:1:1)",{path:"./modules/songrequest/pages/singerdetail/singerdetail.wxss"});
}