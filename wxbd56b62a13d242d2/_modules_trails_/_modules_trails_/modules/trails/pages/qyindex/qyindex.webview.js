$gwx17_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_32 || [];
function gz$gwx17_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[7],[3,'hasAuth']],[1,'']])
Z([3,'onReportPageTouch'])
Z([3,'font-size: 40rpx;'])
Z([a,[3,'授权状态:'],[[2,'?:'],[[2,'==='],[[7],[3,'hasAuth']],[1,true]],[1,'已授权'],[[2,'?:'],[[2,'==='],[[7],[3,'hasAuth']],[1,false]],[1,'未授权'],[1,'']]]])
Z([[2,'==='],[[7],[3,'hasAuth']],[1,false]])
Z([3,'gosq'])
Z([3,'background-color: black;color: white;'])
Z([3,'去授权'])
Z([[2,'==='],[[7],[3,'hasAuth']],[1,true]])
Z(z[2])
Z([3,'我的收藏'])
Z(z[8])
Z([3,'display: flex;width: 100vw;justify-content: center;'])
Z([3,'changeTab'])
Z([3,'0'])
Z([a,[3,'flex:1;text-align: center;font-size: 32rpx;'],[[2,'?:'],[[2,'=='],[[7],[3,'tabindex']],[1,0]],[1,'font-weight: bold;'],[1,'']]])
Z([3,'歌曲'])
Z(z[13])
Z([3,'1'])
Z([a,z[15][1],[[2,'?:'],[[2,'=='],[[7],[3,'tabindex']],[1,1]],[1,'font-weight: bold;'],[1,'']]])
Z([3,'歌单'])
Z(z[13])
Z([3,'2'])
Z([a,z[15][1],[[2,'?:'],[[2,'=='],[[7],[3,'tabindex']],[1,2]],[1,'font-weight: bold;'],[1,'']]])
Z([3,'专辑'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'hasAuth']],[1,true]],[[2,'=='],[[7],[3,'tabindex']],[1,0]]])
Z([3,'display: flex;width: 100vw;flex-direction: column;'])
Z([[7],[3,'songList']])
Z([3,'height:100rpx;width: 100%;display: flex;align-items: center;'])
Z([[6],[[7],[3,'item']],[3,'album_pic_300x300']])
Z([3,'margin-left: 20rpx;height:80rpx;width: 80rpx;'])
Z([3,'margin-left: 30rpx;height:100%;flex:1;display: flex;flex-direction: column;justify-content: center;'])
Z([a,[[6],[[7],[3,'item']],[3,'song_name']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'vip']],[1,1]])
Z([3,'background-color: green; color: white;'])
Z([3,'VIP'])
Z([a,[[6],[[7],[3,'item']],[3,'singer_name']]])
Z([3,'sendSong'])
Z([[7],[3,'index']])
Z([3,'margin-right: 15px;'])
Z([3,'发送'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'hasAuth']],[1,true]],[[2,'=='],[[7],[3,'tabindex']],[1,1]]])
Z(z[26])
Z([[7],[3,'dissList']])
Z(z[28])
Z([[6],[[7],[3,'item']],[3,'diss_pic']])
Z(z[30])
Z(z[31])
Z([a,[[6],[[7],[3,'item']],[3,'diss_name']]])
Z([a,[[6],[[7],[3,'item']],[3,'song_num']],[3,'首']])
Z([3,'sendDiss'])
Z(z[38])
Z(z[39])
Z(z[40])
Z([[2,'&&'],[[2,'==='],[[7],[3,'hasAuth']],[1,true]],[[2,'=='],[[7],[3,'tabindex']],[1,2]]])
Z(z[26])
Z([[7],[3,'AlbumList']])
Z(z[28])
Z([[6],[[7],[3,'item']],[3,'cover300x300']])
Z(z[30])
Z(z[31])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([a,[[6],[[6],[[6],[[7],[3,'item']],[3,'singers']],[1,0]],[3,'name']]])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_32=true;
var x=['./modules/trails/pages/qyindex/qyindex.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_32_1()
var oL9=_v()
_(r,oL9)
if(_oz(z,0,e,s,gg)){oL9.wxVkey=1
var lS9=_mz(z,'view',['bind:touchstart',1,'style',1],[],e,s,gg)
var aT9=_oz(z,3,e,s,gg)
_(lS9,aT9)
_(oL9,lS9)
}
var fM9=_v()
_(r,fM9)
if(_oz(z,4,e,s,gg)){fM9.wxVkey=1
var tU9=_mz(z,'button',['bind:tap',5,'style',1],[],e,s,gg)
var eV9=_oz(z,7,e,s,gg)
_(tU9,eV9)
_(fM9,tU9)
}
var cN9=_v()
_(r,cN9)
if(_oz(z,8,e,s,gg)){cN9.wxVkey=1
var bW9=_n('text')
_rz(z,bW9,'style',9,e,s,gg)
var oX9=_oz(z,10,e,s,gg)
_(bW9,oX9)
_(cN9,bW9)
}
var hO9=_v()
_(r,hO9)
if(_oz(z,11,e,s,gg)){hO9.wxVkey=1
var xY9=_n('view')
_rz(z,xY9,'style',12,e,s,gg)
var oZ9=_mz(z,'view',['bind:tap',13,'data-tab',1,'style',2],[],e,s,gg)
var f19=_oz(z,16,e,s,gg)
_(oZ9,f19)
_(xY9,oZ9)
var c29=_mz(z,'view',['bind:tap',17,'data-tab',1,'style',2],[],e,s,gg)
var h39=_oz(z,20,e,s,gg)
_(c29,h39)
_(xY9,c29)
var o49=_mz(z,'view',['bind:tap',21,'data-tab',1,'style',2],[],e,s,gg)
var c59=_oz(z,24,e,s,gg)
_(o49,c59)
_(xY9,o49)
_(hO9,xY9)
}
var oP9=_v()
_(r,oP9)
if(_oz(z,25,e,s,gg)){oP9.wxVkey=1
var o69=_n('view')
_rz(z,o69,'style',26,e,s,gg)
var l79=_v()
_(o69,l79)
var a89=function(e09,t99,bA0,gg){
var xC0=_n('view')
_rz(z,xC0,'style',28,e09,t99,gg)
var oD0=_mz(z,'image',['src',29,'style',1],[],e09,t99,gg)
_(xC0,oD0)
var fE0=_n('view')
_rz(z,fE0,'style',31,e09,t99,gg)
var cF0=_n('view')
var hG0=_oz(z,32,e09,t99,gg)
_(cF0,hG0)
_(fE0,cF0)
var oH0=_n('view')
var cI0=_v()
_(oH0,cI0)
if(_oz(z,33,e09,t99,gg)){cI0.wxVkey=1
var oJ0=_n('span')
_rz(z,oJ0,'style',34,e09,t99,gg)
var lK0=_oz(z,35,e09,t99,gg)
_(oJ0,lK0)
_(cI0,oJ0)
}
var aL0=_oz(z,36,e09,t99,gg)
_(oH0,aL0)
cI0.wxXCkey=1
_(fE0,oH0)
_(xC0,fE0)
var tM0=_mz(z,'view',['catch:tap',37,'data-index',1,'style',2],[],e09,t99,gg)
var eN0=_oz(z,40,e09,t99,gg)
_(tM0,eN0)
_(xC0,tM0)
_(bA0,xC0)
return bA0
}
l79.wxXCkey=2
_2z(z,27,a89,e,s,gg,l79,'item','index','')
_(oP9,o69)
}
var cQ9=_v()
_(r,cQ9)
if(_oz(z,41,e,s,gg)){cQ9.wxVkey=1
var bO0=_n('view')
_rz(z,bO0,'style',42,e,s,gg)
var oP0=_v()
_(bO0,oP0)
var xQ0=function(fS0,oR0,cT0,gg){
var oV0=_n('view')
_rz(z,oV0,'style',44,fS0,oR0,gg)
var cW0=_mz(z,'image',['src',45,'style',1],[],fS0,oR0,gg)
_(oV0,cW0)
var oX0=_n('view')
_rz(z,oX0,'style',47,fS0,oR0,gg)
var lY0=_n('view')
var aZ0=_oz(z,48,fS0,oR0,gg)
_(lY0,aZ0)
_(oX0,lY0)
var t10=_n('view')
var e20=_oz(z,49,fS0,oR0,gg)
_(t10,e20)
_(oX0,t10)
_(oV0,oX0)
var b30=_mz(z,'view',['catch:tap',50,'data-index',1,'style',2],[],fS0,oR0,gg)
var o40=_oz(z,53,fS0,oR0,gg)
_(b30,o40)
_(oV0,b30)
_(cT0,oV0)
return cT0
}
oP0.wxXCkey=2
_2z(z,43,xQ0,e,s,gg,oP0,'item','index','')
_(cQ9,bO0)
}
var oR9=_v()
_(r,oR9)
if(_oz(z,54,e,s,gg)){oR9.wxVkey=1
var x50=_n('view')
_rz(z,x50,'style',55,e,s,gg)
var o60=_v()
_(x50,o60)
var f70=function(h90,c80,o00,gg){
var oBAB=_n('view')
_rz(z,oBAB,'style',57,h90,c80,gg)
var lCAB=_mz(z,'image',['src',58,'style',1],[],h90,c80,gg)
_(oBAB,lCAB)
var aDAB=_n('view')
_rz(z,aDAB,'style',60,h90,c80,gg)
var tEAB=_n('view')
var eFAB=_oz(z,61,h90,c80,gg)
_(tEAB,eFAB)
_(aDAB,tEAB)
var bGAB=_n('view')
var oHAB=_oz(z,62,h90,c80,gg)
_(bGAB,oHAB)
_(aDAB,bGAB)
_(oBAB,aDAB)
_(o00,oBAB)
return o00
}
o60.wxXCkey=2
_2z(z,56,f70,e,s,gg,o60,'item','index','')
_(oR9,x50)
}
oL9.wxXCkey=1
fM9.wxXCkey=1
cN9.wxXCkey=1
hO9.wxXCkey=1
oP9.wxXCkey=1
cQ9.wxXCkey=1
oR9.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/pages/qyindex/qyindex.wxml'] = [$gwx17_XC_32, './modules/trails/pages/qyindex/qyindex.wxml'];else __wxAppCode__['modules/trails/pages/qyindex/qyindex.wxml'] = $gwx17_XC_32( './modules/trails/pages/qyindex/qyindex.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/trails/pages/qyindex/qyindex.wxss'] = setCssToHead([],undefined,{path:"./modules/trails/pages/qyindex/qyindex.wxss"});
}