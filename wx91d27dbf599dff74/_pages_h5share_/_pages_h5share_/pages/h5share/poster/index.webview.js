$gwx48_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_1 || [];
function gz$gwx48_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'posterWrapper'])
Z([a,[3,'background:url('],[[7],[3,'bgimg']],[3,');background-size: 100% 100%;']])
Z([3,'posterArea'])
Z([[7],[3,'previewImgUrl']])
Z([3,'preview-img'])
Z([3,'widthFix'])
Z(z[3])
Z([3,'preview-canvas'])
Z(z[7])
Z([[7],[3,'needAuth']])
Z([3,'doSaveImage'])
Z([3,'shareBtn'])
Z([3,'openSetting'])
Z([3,'开启保存到相册权限'])
Z(z[10])
Z([3,'shareBtn saveBtn'])
Z([3,'https://img11.360buyimg.com/jdphoto/s44x35_jfs/t28858/298/1240587203/1118/637e1aec/5cda1e3bN88054382.png'])
Z([3,'保存到相册'])
Z([[7],[3,'userInfoData']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[10],[[7],[3,'modal']]])
Z([3,'modal'])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_1=true;
var x=['./pages/h5share/poster/index.wxml','../../../common/toast/toast.wxml','../../../common/modal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_1_1()
var tM=e_[x[0]].i
var eN=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oP=_n('view')
_rz(z,oP,'class',2,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,3,e,s,gg)){xQ.wxVkey=1
var oR=_mz(z,'image',['class',4,'mode',1,'src',2],[],e,s,gg)
_(xQ,oR)
}
var fS=_mz(z,'canvas',['canvasId',7,'class',1],[],e,s,gg)
_(oP,fS)
xQ.wxXCkey=1
_(eN,oP)
var bO=_v()
_(eN,bO)
if(_oz(z,9,e,s,gg)){bO.wxVkey=1
var cT=_mz(z,'button',['bindopensetting',10,'class',1,'openType',2],[],e,s,gg)
var hU=_n('text')
var oV=_oz(z,13,e,s,gg)
_(hU,oV)
_(cT,hU)
_(bO,cT)
}
else{bO.wxVkey=2
var cW=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
var oX=_n('image')
_rz(z,oX,'src',16,e,s,gg)
_(cW,oX)
var lY=_n('text')
var aZ=_oz(z,17,e,s,gg)
_(lY,aZ)
_(cW,lY)
_(bO,cW)
}
bO.wxXCkey=1
_(r,eN)
var t1=_n('user-info')
_rz(z,t1,'userInfoData',18,e,s,gg)
_(r,t1)
_ai(tM,x[1],e_,x[0],11,6)
var e2=_v()
_(r,e2)
var b3=_oz(z,20,e,s,gg)
var o4=_gd(x[0],b3,e_,d_)
if(o4){
var x5=_1z(z,19,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[0],12,18)
_ai(tM,x[2],e_,x[0],13,6)
var o6=_v()
_(r,o6)
var f7=_oz(z,22,e,s,gg)
var c8=_gd(x[0],f7,e_,d_)
if(c8){
var h9=_1z(z,21,e,s,gg) || {}
var cur_globalf=gg.f
o6.wxXCkey=3
c8(h9,h9,o6,gg)
gg.f=cur_globalf
}
else _w(f7,x[0],14,18)
tM.pop()
tM.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/h5share/poster/index.wxml'] = [$gwx48_XC_1, './pages/h5share/poster/index.wxml'];else __wxAppCode__['pages/h5share/poster/index.wxml'] = $gwx48_XC_1( './pages/h5share/poster/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/h5share/poster/index.wxss'] = setCssToHead(["@font-face{font-family:JDZH-Light;src:url(https://wq.360buyimg.com/data/ppms/others/JDZH_Light.ttf) format(\x22truetype\x22)}\n@font-face{font-family:JDZH-Regular;src:url(https://wq.360buyimg.com/data/ppms/others/JDZH_Regular.ttf) format(\x22truetype\x22)}\n@font-face{font-family:JDZH-Bold;src:url(https://wq.360buyimg.com/data/ppms/others/JDZH_Bold.ttf) format(\x22truetype\x22)}\n.",[1],"posterWrapper{position:relative;background-image:linear-gradient(0deg,#fff 54%,#fdefee);width:",[0,750],";height:100vh;background-size:100% 100%;background-position:0 0;overflow:hidden}\n.",[1],"posterWrapper .",[1],"posterArea{height:",[0,1017],";overflow:hidden;margin-bottom:",[0,40],"}\n.",[1],"posterWrapper wx-button{line-height:",[0,80],"}\n.",[1],"posterWrapper wx-button wx-image{margin-left:auto}\n.",[1],"posterWrapper .",[1],"posterPanel{position:absolute;width:",[0,610],";height:",[0,900],";z-index:9;margin:",[0,40]," ",[0,70]," 0;background:#fff;border-radius:10px 10px 20px 20px;box-sizing:border-box;padding:",[0,32],"}\n.",[1],"posterWrapper .",[1],"posterPanel .",[1],"posterHead{display:-webkit-flex;display:flex}\n.",[1],"posterWrapper .",[1],"posterPanel .",[1],"posterHead .",[1],"shareHeadPic{width:",[0,80],";height:",[0,80],";margin-right:",[0,10],"}\n.",[1],"posterWrapper .",[1],"posterPanel .",[1],"posterHead .",[1],"shareHead .",[1],"shareNick{font-family:PingFangSC-Regular;font-size:",[0,24],";color:#999;letter-spacing:0;line-height:",[0,36],"}\n.",[1],"posterWrapper .",[1],"posterPanel .",[1],"posterHead .",[1],"shareHead .",[1],"shareTitle{font-family:PingFangSC-Regular;font-size:",[0,28],";color:#333;letter-spacing:0;line-height:",[0,42],"}\n.",[1],"posterWrapper .",[1],"posterPanel .",[1],"posterPic{width:",[0,550],";height:",[0,500],";margin:",[0,30]," auto;display:block}\n.",[1],"posterWrapper .",[1],"posterPanel .",[1],"posterFooter{display:-webkit-flex;display:flex}\n.",[1],"posterWrapper .",[1],"posterPanel .",[1],"posterFooter .",[1],"xcxCode{width:",[0,200],";height:",[0,200],";margin-right:",[0,30],"}\n.",[1],"posterWrapper .",[1],"posterPanel .",[1],"posterFooter .",[1],"posterTips{padding-top:",[0,55],"}\n.",[1],"posterWrapper .",[1],"posterPanel .",[1],"posterFooter .",[1],"posterTips .",[1],"codeTips{font-family:PingFangSC-Semibold;font-size:",[0,32],";color:#333;letter-spacing:0;line-height:",[0,48],"}\n.",[1],"posterWrapper .",[1],"posterPanel .",[1],"posterFooter .",[1],"posterTips .",[1],"posterDesc{font-family:PingFangSC-Regular;font-size:",[0,24],";color:#999;letter-spacing:0;line-height:",[0,36],";margin-top:",[0,7],"}\n.",[1],"posterWrapper .",[1],"posterLogo{position:absolute;z-index:1;opacity:.9;width:",[0,610],";height:",[0,117],";margin:",[0,900]," ",[0,70]," ",[0,80],"}\n.",[1],"posterWrapper .",[1],"posterLogo wx-image{width:100%;height:100%}\n.",[1],"shareBtn{width:",[0,610],";height:",[0,80],";background-image:linear-gradient(-135deg,#f2140c,#f2270c 70%,#f24d0c);box-shadow:0 ",[0,12]," ",[0,48]," 0 #faa79b;border-radius:",[0,48],";margin:",[0,20]," auto}\n.",[1],"shareBtn wx-text{font-family:PingFangSC-Regular;font-size:",[0,32],";color:#fff;text-align:center;line-height:",[0,80],"}\n.",[1],"shareBtn wx-image{display:inline-block;width:",[0,50],";height:",[0,41],";margin-right:",[0,20],";vertical-align:top;margin-left:",[0,190],";margin-top:",[0,20],"}\n.",[1],"preview-img{width:",[0,610],";height:",[0,960],";margin:",[0,40]," ",[0,70]," 0;border-radius:",[0,10]," ",[0,10]," ",[0,20]," ",[0,20],"}\n.",[1],"preview-canvas{position:absolute;top:0;left:0;-webkit-transform:translate3d(-200%,0,0);transform:translate3d(-200%,0,0);width:375px;height:590px;opacity:0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/h5share/poster/index.wxss:1:2526)",{path:"./pages/h5share/poster/index.wxss"});
}