$gwx83_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_2 || [];
function gz$gwx83_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'channel-container'])
Z([3,'channel-top-bg'])
Z([a,[3,'background-image: '],[[7],[3,'pageColor']]])
Z([[7],[3,'navBarData']])
Z([3,'title-area'])
Z([3,'title'])
Z([3,'aspectFill'])
Z([3,'https://privatedomain.storage.jd.com/prod/miniprogram/assets/channel_logo_d84566ba.png'])
Z([3,'gotoSearch'])
Z([3,'search-bar'])
Z([a,[3,'top: '],[[2,'+'],[[7],[3,'titleTop']],[1,32]],[3,'px;']])
Z([3,'search-bar-icon'])
Z([3,'试试搜索你喜欢的直播'])
Z([3,'scroll-view'])
Z([3,'channel-list'])
Z([a,z[10][1],[[2,'+'],[[7],[3,'titleTop']],[1,76]],[3,'px; bottom: 0;']])
Z([[7],[3,'loading']])
Z([3,'skeleton'])
Z([3,'onAbort'])
Z([3,'onPulling'])
Z([3,'onRefresh'])
Z([3,'lodeMore'])
Z([[7],[3,'canRefresher']])
Z([[7],[3,'scrollHeight']])
Z([[7],[3,'dataList']])
Z([[7],[3,'newDataList']])
Z([[2,'!'],[[7],[3,'isNetworkError']]])
Z([[7],[3,'triggered']])
Z([[7],[3,'scrollTop']])
Z([[7],[3,'showFinish']])
Z([[7],[3,'showLoading']])
Z([[7],[3,'isNetworkError']])
Z([3,'onReload'])
Z([[7],[3,'errMsg']])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_2=true;
var x=['./pages/jd_live/components/channel/index.wxml','index.skeleton.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_2_1()
var cOB=e_[x[0]].i
_ai(cOB,x[1],e_,x[0],1,1)
var oPB=_n('view')
_rz(z,oPB,'class',0,e,s,gg)
var aRB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
_(oPB,aRB)
var tSB=_n('nav-bar')
_rz(z,tSB,'navBarData',3,e,s,gg)
var eTB=_n('view')
_rz(z,eTB,'class',4,e,s,gg)
var bUB=_mz(z,'image',['class',5,'mode',1,'src',2],[],e,s,gg)
_(eTB,bUB)
_(tSB,eTB)
_(oPB,tSB)
var oVB=_mz(z,'view',['bind:tap',8,'class',1,'style',2],[],e,s,gg)
var xWB=_n('view')
_rz(z,xWB,'class',11,e,s,gg)
_(oVB,xWB)
var oXB=_n('text')
var fYB=_oz(z,12,e,s,gg)
_(oXB,fYB)
_(oVB,oXB)
_(oPB,oVB)
var cZB=_mz(z,'view',['class',13,'id',1,'style',2],[],e,s,gg)
var h1B=_v()
_(cZB,h1B)
if(_oz(z,16,e,s,gg)){h1B.wxVkey=1
var o2B=_v()
_(h1B,o2B)
var c3B=_oz(z,17,e,s,gg)
var o4B=_gd(x[0],c3B,e_,d_)
if(o4B){
var l5B={}
var cur_globalf=gg.f
o2B.wxXCkey=3
o4B(l5B,l5B,o2B,gg)
gg.f=cur_globalf
}
else _w(c3B,x[0],18,18)
}
var a6B=_mz(z,'live-list',['bind:refresherabort',18,'bind:refresherpulling',1,'bind:refresherrefresh',2,'bind:scrolltolower',3,'canRefresher',4,'height',5,'list',6,'newList',7,'refresherEnabled',8,'refresherTriggered',9,'scrollTop',10,'showFinish',11,'showLoading',12],[],e,s,gg)
_(cZB,a6B)
h1B.wxXCkey=1
_(oPB,cZB)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,31,e,s,gg)){lQB.wxVkey=1
var t7B=_mz(z,'error',['bind:reload',32,'errMsg',1,'showBack',2],[],e,s,gg)
_(lQB,t7B)
}
lQB.wxXCkey=1
lQB.wxXCkey=3
_(r,oPB)
cOB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/channel/index.wxml'] = [$gwx83_XC_2, './pages/jd_live/components/channel/index.wxml'];else __wxAppCode__['pages/jd_live/components/channel/index.wxml'] = $gwx83_XC_2( './pages/jd_live/components/channel/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/channel/index.wxss'] = setCssToHead([".",[1],"channel-container{position:relative;overflow:hidden;width:100vw;height:100vh;background-color:#fff}\n.",[1],"channel-top-bg{width:100vw;height:450px;background-color:#180333}\n.",[1],"mask{width:100vw;height:60vh}\n.",[1],"title-area{display:-webkit-flex;display:flex;height:100%;-webkit-align-items:center;align-items:center}\n.",[1],"back{width:",[0,40],";height:",[0,40],";padding-right:12px}\n.",[1],"title{margin-left:",[0,24],";width:",[0,200],";height:",[0,40],"}\n.",[1],"search-bar{position:absolute;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;color:hsla(0,0%,100%,.7);font-size:12px;margin:0 ",[0,25],";padding:0 16px;background-color:hsla(0,0%,100%,.1);width:calc(100% - ",[0,50],");height:32px;border-radius:16px}\n.",[1],"search-bar .",[1],"search-bar-icon{width:12px;height:12px;margin-right:6px;background-image:url(\x22data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAXCAYAAADgKtSgAAAACXBIWXMAAAsTAAALEwEAmpwYAAACTElEQVRIx62Vy0pjQRCG++QEIjMLlz6BzzCPMeAqMK+SfWYtuNClDII+w7yD4EKycBmDEHI9uToJmfrav8+UGUXRNBSnu6r6r+q6nVAURYAmk0kYDoeV8XjMuWbfutGFUWv8b7XEq0sn3uFuwtlsNqFcYmYwBXxk31ujzWg0epGQoSPdCAgGWJzLhVWEvV4PQdODCmRtVIjWL8ib3AUDrOl0Gmaz2RN4CoXRT1181MW2UcPom104gNiL15aBx2QghWi5XEZH43Kh8MpXZn3fzlGORxB7eMjQ8XdSiOycdzqdsFgsQkrerXvqVbfbjWB2rpqchGUQe3jI0EHX3SMHteTEYDCIntdTHHkuXkkhRwEQ4gixh4cMHb2g7eJfV4jzBH7hhA2ejXcILYbPSos9PGToKGwN59w5MqNYnghbEqyVMEJVwctnNesMIENHXnJnJYxri3VOtcSSpDMkKKgIJS8jDK8tZMpDUBUljHujLzK6c/AHe9HXspl2HJYbC0kV4wl8lwn9hZxmwvtdl+KPVIr9fv/TTXTp7t2ZA3s4gdepzj/a/pdb7f9d8iqhQc8PruYHB9cf6Z8Qivl8DlYWwd8xclfuZ7HaluubquXMG/jMz+JOoTgRb6HvKQZi+7/xmzunpdV5D9Qx5UZVkDx0AcLjLQPHMaHJY7LMoGce+7HJrKCl6TwahGQlfZJHCGTg1L/M9A/LBmHYEHcGvRublTSEeB2Ael3OWYYyZ+BYIfttvNp/7c0fRGOzLD9PgAKkLg0q1zhn4OExwJz/ArWuKaYNfxkbAAAAAElFTkSuQmCC\x22);background-repeat:no-repeat;background-size:contain}\n.",[1],"scroll-view{position:absolute;width:100%}\n",[2,"./pages/jd_live/components/channel/index.skeleton.wxss"],],undefined,{path:"./pages/jd_live/components/channel/index.wxss"});
}