var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['sub-package-comp/comp-list/favourite-notification/index.json'] = {"component":true,"usingComponents":{"fish-image":"../../../components/fish-image/index","t-overlay":"../../../npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/overlay/overlay"}};
		__wxAppCode__['sub-package-comp/comp-list/group-shelf-drawer/index.json'] = {"component":true,"usingComponents":{"drawer":"../../../components/drawer/index","appear":"../../../components/appear/index"}};
		__wxAppCode__['sub-package-comp/comp-list/guide-login-toast/index.json'] = {"component":true,"usingComponents":{"toast-animation":"../../../components/toast-animation/index","fish-image":"../../../components/fish-image/index","fish-button":"../../../components/fish-button/index"}};
		__wxAppCode__['sub-package-comp/comp-list/item-detail-comment/index.json'] = {"component":true,"usingComponents":{"drawer":"../../../components/drawer/index","loading":"../../../components/loading/index","appear":"../../../components/appear/index","real-person-confirm":"../../../components/real-person-confirm/index"}};
		__wxAppCode__['sub-package-comp/comp-list/luxury/luxury-affix/index.json'] = {"component":true,"usingComponents":{"fish-image":"../../../../components/fish-image/index"}};
		__wxAppCode__['sub-package-comp/comp-list/luxury/luxury-banner/index.json'] = {"component":true,"usingComponents":{"fish-image":"../../../../components/fish-image/index"}};
		__wxAppCode__['sub-package-comp/comp-list/luxury/luxury-group-shelf-banner/index.json'] = {"component":true,"usingComponents":{"fish-image":"../../../../components/fish-image/index"}};
		__wxAppCode__['sub-package-comp/comp-list/luxury/luxury-pop/index.json'] = {"component":true,"usingComponents":{"t-overlay":"../../../../npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/overlay/overlay","fish-image":"../../../../components/fish-image/index"}};
		__wxAppCode__['sub-package-comp/comp-list/mini-app-halfscreen-login-component/index.json'] = {"component":true,"usingComponents":{"drawer":"../../../components/common-drawer/index","fish-button":"../../../components/fish-button/index","fish-image":"../../../components/fish-image/index"}};
		__wxAppCode__['sub-package-comp/comp-list/mini-app-login-component/login/index.json'] = {"component":true,"usingComponents":{"navbar":"../../../../components/navbar/index"}};
		__wxAppCode__['sub-package-comp/comp-list/personal-rate-list/components/rate-item/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['sub-package-comp/comp-list/personal-rate-list/index.json'] = {"component":true,"usingComponents":{"appear":"../../../components/appear/index","tracker":"../../../components/tracker/index","loading":"../../../components/loading/index","rate-item":"./components/rate-item/index"}};
		__wxAppCode__['sub-package-comp/comp-list/sku-select/index.json'] = {"component":true,"usingComponents":{"t-popup":"../../../npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/popup/popup","t-loading":"../../../npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/loading/loading","fish-image":"../../../components/fish-image/index","fish-button":"../../../components/fish-button/index","stepper":"../../../components/stepper/index","appear":"../../../components/appear/index"}};
		__wxAppCode__['sub-package-comp/pages/placeholder/index.json'] = {"usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx7 || [];
__WXML_GLOBAL__.ops_set.$gwx7=z;
__WXML_GLOBAL__.ops_init.$gwx7=true;
var nv_require=function(){var nnm={"p_./sub-package-comp/comp-list/item-detail-comment/timer.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./sub-package-comp/comp-list/item-detail-comment/index.wxml']={};
f_['./sub-package-comp/comp-list/item-detail-comment/index.wxml']['timer'] =f_['./sub-package-comp/comp-list/item-detail-comment/timer.wxs'] || nv_require("p_./sub-package-comp/comp-list/item-detail-comment/timer.wxs");
f_['./sub-package-comp/comp-list/item-detail-comment/index.wxml']['timer']();

f_['./sub-package-comp/comp-list/item-detail-comment/timer.wxs'] = nv_require("p_./sub-package-comp/comp-list/item-detail-comment/timer.wxs");
function np_0(){var nv_module={nv_exports:{}};"use strict";function nv_formatTime(nv_time,nv_timeStr){var nv_currentTime = nv_getDate();var nv_diffTime = nv_currentTime - nv_getDate(nv_time);var nv_minute = 60 * 1000;var nv_hour = 60 * nv_minute;var nv_day = 24 * nv_hour;var nv_month = 30 * nv_day;if (nv_diffTime < nv_minute){return('刚刚')} else if (nv_diffTime < nv_hour){var nv_minutesAgo = Math.nv_floor(nv_diffTime / nv_minute);return(nv_minutesAgo + '分钟前')} else if (nv_diffTime < nv_day){var nv_hoursAgo = Math.nv_floor(nv_diffTime / nv_hour);return(nv_hoursAgo + '小时前')} else if (nv_diffTime < nv_month){var nv_daysAgo = Math.nv_floor(nv_diffTime / nv_day);return(nv_daysAgo + '天前')} else {return(nv_timeStr)}};nv_module.nv_exports = ({nv_formatTime:nv_formatTime,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx7();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-package-comp/mor.i.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";
},{isPage:false,isComponent:false,currentFile:'sub-package-comp/mor.i.js'});$gwx7_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_0 || [];
function gz$gwx7_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClose'])
Z([1,500])
Z([[7],[3,'show']])
Z([3,'relative-container'])
Z([3,'card-img'])
Z([1,741])
Z([[7],[3,'cardImg']])
Z([1,492])
Z([3,'fish-img'])
Z([1,130])
Z([[7],[3,'fishImg']])
Z([1,202])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_0=true;
var x=['./sub-package-comp/comp-list/favourite-notification/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_0_1()
var oB=_mz(z,'t-overlay',['bindtap',0,'duration',1,'visible',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',3,e,s,gg)
var oD=_mz(z,'fish-image',['class',4,'height',1,'src',2,'width',3],[],e,s,gg)
_(xC,oD)
var fE=_mz(z,'fish-image',['class',8,'height',1,'src',2,'width',3],[],e,s,gg)
_(xC,fE)
_(oB,xC)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_0";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-comp/comp-list/favourite-notification/index.wxml'] = [$gwx7_XC_0, './sub-package-comp/comp-list/favourite-notification/index.wxml'];else __wxAppCode__['sub-package-comp/comp-list/favourite-notification/index.wxml'] = $gwx7_XC_0( './sub-package-comp/comp-list/favourite-notification/index.wxml' );
	;__wxRoute = "sub-package-comp/comp-list/favourite-notification/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-comp/comp-list/favourite-notification/index.js";define("sub-package-comp/comp-list/favourite-notification/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[7150],{qSg9:function(e,t,n){var i=n("BDsD"),o=n("3+UJ"),c=n("mjYm");Component({properties:{zIndex:{type:Number,value:1e5},visible:{type:Boolean,value:!1}},data:{show:!1,cardImg:"https://gw.alicdn.com/imgextra/i3/O1CN01r52e3w1bIUDZ0UbBu_!!6000000003442-2-tps-984-1482.png",fishImg:"https://gw.alicdn.com/imgextra/i4/O1CN01YVgE9P24uc2t6SRN1_!!6000000007451-2-tps-404-260.png",cardStyle:{}},attached:function(){this.handleShowGuide()},methods:{handleClose:function(){this.setData({show:!1}),o.ap.clkReport("/idleFishWechatMiniProgram.wx_minipage.collect_click")},handleShowGuide:function(){var e=this;(0,o.Xr)((function(){return(0,i.mG)(e,void 0,void 0,(function(){var e;return(0,i.Jh)(this,(function(t){switch(t.label){case 0:return[4,(e=getCurrentPages())[e.length-1].$luxuryCompListPromise];case 1:return t.sent().length>0||this.checkCollect(),[2]}}))}))}),c.Hr.P2)},checkCollect:function(){return(0,i.mG)(this,void 0,void 0,(function(){var e,t,n,c,r,s,a,u,h;return(0,i.Jh)(this,(function(i){switch(i.label){case 0:return[4,new Promise((function(e){wx.canIUse("checkIsAddedToMyMiniProgram")?wx.checkIsAddedToMyMiniProgram({success:function(t){e(t.added)},fail:function(){e(!1)}}):e(!0)}))];case 1:return e=i.sent(),[4,o.tO.get(o.W1,!1)];case 2:return t=i.sent(),!e&&((new Date).getTime()-t>2592e6||!t)&&(n=wx.getMenuButtonBoundingClientRect(),c=n.left,r=n.right,s=n.bottom,a=o.OB.windowWidth,u=(0,o.E7)((r-c)/4*3+(a-r))-100,h=(0,o.E7)(s)+16,this.setData({show:!0,cardStyle:{right:u,top:h}},(function(){o.ap.expReport("/idleFishWechatMiniProgram.wx_minipage.collect_page")})),o.tO.set(o.W1,(new Date).getTime(),!1)),[2]}}))}))}}})}},function(e){e.O(0,[9986,2993],(function(){return"qSg9",e(e.s="qSg9")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-comp/comp-list/favourite-notification/index.js'});require("sub-package-comp/comp-list/favourite-notification/index.js");$gwx7_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_1 || [];
function gz$gwx7_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hideDrawer'])
Z([3,'drawer'])
Z([[7],[3,'showDrawer']])
Z([1,11100])
Z([3,'onAppear'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_1=true;
var x=['./sub-package-comp/comp-list/group-shelf-drawer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_1_1()
var hG=_mz(z,'drawer',['bind:hideDrawer',0,'class',1,'visible',1,'zIndex',2],[],e,s,gg)
var oH=_n('appear')
_rz(z,oH,'bind:appear',4,e,s,gg)
_(hG,oH)
_(r,hG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_1";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-comp/comp-list/group-shelf-drawer/index.wxml'] = [$gwx7_XC_1, './sub-package-comp/comp-list/group-shelf-drawer/index.wxml'];else __wxAppCode__['sub-package-comp/comp-list/group-shelf-drawer/index.wxml'] = $gwx7_XC_1( './sub-package-comp/comp-list/group-shelf-drawer/index.wxml' );
	;__wxRoute = "sub-package-comp/comp-list/group-shelf-drawer/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-comp/comp-list/group-shelf-drawer/index.js";define("sub-package-comp/comp-list/group-shelf-drawer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[4411],{LHKP:function(e,t,r){var o=r("BDsD"),a=r("3+UJ");Component({properties:{groupShelfData:{type:Object,value:{}}},data:{showDrawer:!1,activeIndex:0,shelfData:[]},observers:{groupShelfData:function(e){var t=this;e.showShelf&&this.setData({showDrawer:e.showShelf,shelfData:e.groupShelfGoodDTOList.slice(0,5).map((function(e){return(0,o.pi)((0,o.pi)({},e),{postway:t.generatePostText(e.itemDO.attributeMap),itemId:e.itemDO.itemId})}))})}},methods:{onMainButtonTap:function(){this.setData({showDrawer:!1}),wx.showTabBar({success:function(){}}),(0,a.WO)("/sub-package-market/pages/group-shelf/index?groupId="+this.properties.groupShelfData.groupNo+"&groupNoType="+this.properties.groupShelfData.groupNoType),(0,a.ki)("/idleFishWechatMiniProgram.group-shelf.guidecardXClk",{state:1})},hideDrawer:function(){this.setData({showDrawer:!1}),wx.showTabBar({success:function(){}}),(0,a.ki)("/idleFishWechatMiniProgram.group-shelf.guidecardXClk",{state:0})},onItemChange:function(e){this.setData({activeIndex:e.detail.current})},generatePostText:function(e){return"true"===e.onlyTakeSelf?"可自提":"1"===e.freeShipping?"包邮":"1"===e.deliverToStore?"到店发货":"true"===e.item_need_freight?"智能运费":"1"===e.supportFreight?"支持邮寄":"无需邮寄"},onAppear:function(){(0,a.Ko)("/idleFishWechatMiniProgram.group-shelf.guidecardXExp")}}})}},function(e){e.O(0,[9986,2993],(function(){return"LHKP",e(e.s="LHKP")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-comp/comp-list/group-shelf-drawer/index.js'});require("sub-package-comp/comp-list/group-shelf-drawer/index.js");$gwx7_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_2 || [];
function gz$gwx7_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'comp-toast-animation-guide-login-toast'])
Z([[7],[3,'show']])
Z([3,'10'])
Z([3,'comp-guide-login-toast'])
Z([3,'fish-image'])
Z([3,'88'])
Z([3,'https://gw.alicdn.com/imgextra/i4/O1CN01yOf1me1IRfTT3PuVI_!!6000000000890-2-tps-84-76.png'])
Z(z[5])
Z([3,'handleNavLogin'])
Z([3,'nav-login-button'])
Z([3,'马上登录'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_2=true;
var x=['./sub-package-comp/comp-list/guide-login-toast/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_2_1()
var oJ=_mz(z,'toast-animation',['toastAnimationClass',0,'visible',1,'zIndex',1],[],e,s,gg)
var lK=_n('view')
_rz(z,lK,'class',3,e,s,gg)
var aL=_mz(z,'fish-image',['class',4,'height',1,'src',2,'width',3],[],e,s,gg)
_(lK,aL)
var tM=_mz(z,'fish-button',['bind:tap',8,'buttonClass',1,'text',2],[],e,s,gg)
_(lK,tM)
_(oJ,lK)
_(r,oJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_2";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-comp/comp-list/guide-login-toast/index.wxml'] = [$gwx7_XC_2, './sub-package-comp/comp-list/guide-login-toast/index.wxml'];else __wxAppCode__['sub-package-comp/comp-list/guide-login-toast/index.wxml'] = $gwx7_XC_2( './sub-package-comp/comp-list/guide-login-toast/index.wxml' );
	;__wxRoute = "sub-package-comp/comp-list/guide-login-toast/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-comp/comp-list/guide-login-toast/index.js";define("sub-package-comp/comp-list/guide-login-toast/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[8601],{"5M4q":function(n,o,e){var i=e("3+UJ"),t=e("mjYm");Component({data:{show:!1},attached:function(){this.handleShowToast()},methods:{handleNavLogin:function(){i.EA.$goLogin(),(0,i.Xr)((function(){i.ap.clkReport("/idleFishWechatMiniProgram.wx_minipage.login_guideClk")}),t.Hr.P2)},handleShowToast:(0,i.Ds)((function(){var n=this;i.EA.$checkUserLoginAsync().then((function(o){var e,t=n.data.show&&o,a=!o;if(n.setData({show:a}),i.ap.expReport("/idleFishWechatMiniProgram.wx_minipage.login_guideExp"),t){var h=getCurrentPages(),s=h[h.length-1];null===(e=null==s?void 0:s.handlePullDownRefresh)||void 0===e||e.call(s)}}))}),1e3)},pageLifetimes:{show:function(){this.handleShowToast()}}})}},function(n){n.O(0,[9986,2993],(function(){return"5M4q",n(n.s="5M4q")})),n.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-comp/comp-list/guide-login-toast/index.js'});require("sub-package-comp/comp-list/guide-login-toast/index.js");$gwx7_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_3 || [];
function gz$gwx7_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'comment'])
Z([3,'handleCommentAppear'])
Z([3,'input-box-wrap'])
Z([[2,'>'],[[6],[[7],[3,'itemsOut']],[3,'length']],[1,0]])
Z([[2,'=='],[[6],[[7],[3,'itemsOut']],[3,'length']],[1,0]])
Z([3,'comment-list'])
Z([[7],[3,'itemsOut']])
Z([3,'index'])
Z([3,'handleMoreActionShow'])
Z([3,'handleReplyBoxShow'])
Z([3,'comment-item'])
Z([[7],[3,'item']])
Z([a,[3,'回复 '],[[6],[[7],[3,'item']],[3,'reporterNick']],[3,'：']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'idleUserTagInfo']],[[6],[[6],[[7],[3,'item']],[3,'idleUserTagInfo']],[3,'showTagList']]])
Z([[6],[[7],[3,'item']],[3,'reply']])
Z(z[7])
Z(z[8])
Z(z[9])
Z([3,'comment-item comment-item-reply'])
Z(z[11])
Z([a,z[12][1],z[12][2],z[12][3]])
Z(z[13])
Z([[2,'&&'],[[7],[3,'hasMoreThen90Comment']],[[2,'<='],[[6],[[7],[3,'items']],[3,'length']],[1,3]]])
Z([[2,'&&'],[[7],[3,'items']],[[2,'>'],[[6],[[7],[3,'items']],[3,'length']],[1,3]]])
Z(z[5])
Z([[7],[3,'moreShow']])
Z([3,'commment-list-wrap'])
Z([3,'handleCommentListScrol'])
Z([3,'handleCommentListScrolToTower'])
Z([3,'comment-pop'])
Z([1,true])
Z([[7],[3,'items']])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z([a,z[12][1],z[12][2],z[12][3]])
Z(z[13])
Z(z[14])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[18])
Z(z[11])
Z([a,z[12][1],z[12][2],z[12][3]])
Z(z[13])
Z([[7],[3,'hasMoreThen90Comment']])
Z([[7],[3,'hasMore']])
Z(z[3])
Z(z[4])
Z([[7],[3,'isIphoneX']])
Z([[7],[3,'commentShow']])
Z([3,'10000'])
Z([[7],[3,'replyShow']])
Z(z[53])
Z([[7],[3,'moreActionShow']])
Z(z[53])
Z([3,'more-action-wrap'])
Z([[6],[[7],[3,'currentItemContenxt']],[3,'reportOwner']])
Z([[2,'!'],[[6],[[7],[3,'currentItemContenxt']],[3,'reportOwner']]])
Z(z[51])
Z([[7],[3,'realPersonConfirmShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_3=true;
var x=['./sub-package-comp/comp-list/item-detail-comment/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_3_1()
var bO=_n('view')
_rz(z,bO,'class',0,e,s,gg)
var xQ=_n('appear')
_rz(z,xQ,'bind:appear',1,e,s,gg)
_(bO,xQ)
var oR=_n('view')
_rz(z,oR,'class',2,e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,3,e,s,gg)){fS.wxVkey=1
}
var cT=_v()
_(oR,cT)
if(_oz(z,4,e,s,gg)){cT.wxVkey=1
}
fS.wxXCkey=1
cT.wxXCkey=1
_(bO,oR)
var hU=_n('view')
_rz(z,hU,'class',5,e,s,gg)
var cW=_v()
_(hU,cW)
var oX=function(aZ,lY,t1,gg){
var b3=_mz(z,'view',['bind:longtap',8,'bind:tap',1,'class',2,'data-item',3,'data-replyplaceholder',4],[],aZ,lY,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,13,aZ,lY,gg)){o4.wxVkey=1
}
o4.wxXCkey=1
_(t1,b3)
var x5=_v()
_(t1,x5)
var o6=function(c8,f7,h9,gg){
var cAB=_mz(z,'view',['bind:longtap',16,'bind:tap',1,'class',2,'data-item',3,'data-replyplaceholder',4],[],c8,f7,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,21,c8,f7,gg)){oBB.wxVkey=1
}
oBB.wxXCkey=1
_(h9,cAB)
return h9
}
x5.wxXCkey=2
_2z(z,14,o6,aZ,lY,gg,x5,'item','index','index')
return t1
}
cW.wxXCkey=2
_2z(z,6,oX,e,s,gg,cW,'item','index','index')
var oV=_v()
_(hU,oV)
if(_oz(z,22,e,s,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
_(bO,hU)
var oP=_v()
_(bO,oP)
if(_oz(z,23,e,s,gg)){oP.wxVkey=1
}
oP.wxXCkey=1
_(r,bO)
var lCB=_mz(z,'drawer',['id',24,'visible',1],[],e,s,gg)
var aDB=_n('view')
_rz(z,aDB,'class',26,e,s,gg)
var oHB=_mz(z,'scroll-view',['bindscroll',27,'bindscrolltolower',1,'class',2,'scrollY',3],[],e,s,gg)
var fKB=_v()
_(oHB,fKB)
var cLB=function(oNB,hMB,cOB,gg){
var lQB=_mz(z,'view',['bind:longtap',33,'bind:tap',1,'class',2,'data-item',3,'data-replyplaceholder',4],[],oNB,hMB,gg)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,38,oNB,hMB,gg)){aRB.wxVkey=1
}
aRB.wxXCkey=1
_(cOB,lQB)
var tSB=_v()
_(cOB,tSB)
var eTB=function(oVB,bUB,xWB,gg){
var fYB=_mz(z,'view',['bind:longtap',41,'bind:tap',1,'class',2,'data-item',3,'data-replyplaceholder',4],[],oVB,bUB,gg)
var cZB=_v()
_(fYB,cZB)
if(_oz(z,46,oVB,bUB,gg)){cZB.wxVkey=1
}
cZB.wxXCkey=1
_(xWB,fYB)
return xWB
}
tSB.wxXCkey=2
_2z(z,39,eTB,oNB,hMB,gg,tSB,'item','index','index')
return cOB
}
fKB.wxXCkey=2
_2z(z,31,cLB,e,s,gg,fKB,'item','index','index')
var xIB=_v()
_(oHB,xIB)
if(_oz(z,47,e,s,gg)){xIB.wxVkey=1
}
var oJB=_v()
_(oHB,oJB)
if(_oz(z,48,e,s,gg)){oJB.wxVkey=1
var h1B=_n('loading')
_(oJB,h1B)
}
xIB.wxXCkey=1
oJB.wxXCkey=1
oJB.wxXCkey=3
_(aDB,oHB)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,49,e,s,gg)){tEB.wxVkey=1
}
var eFB=_v()
_(aDB,eFB)
if(_oz(z,50,e,s,gg)){eFB.wxVkey=1
}
var bGB=_v()
_(aDB,bGB)
if(_oz(z,51,e,s,gg)){bGB.wxVkey=1
}
tEB.wxXCkey=1
eFB.wxXCkey=1
bGB.wxXCkey=1
_(lCB,aDB)
_(r,lCB)
var o2B=_mz(z,'drawer',['visible',52,'zindex',1],[],e,s,gg)
_(r,o2B)
var c3B=_mz(z,'drawer',['visible',54,'zindex',1],[],e,s,gg)
_(r,c3B)
var o4B=_mz(z,'drawer',['visible',56,'zindex',1],[],e,s,gg)
var l5B=_n('view')
_rz(z,l5B,'class',58,e,s,gg)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,59,e,s,gg)){a6B.wxVkey=1
}
var t7B=_v()
_(l5B,t7B)
if(_oz(z,60,e,s,gg)){t7B.wxVkey=1
}
var e8B=_v()
_(l5B,e8B)
if(_oz(z,61,e,s,gg)){e8B.wxVkey=1
}
a6B.wxXCkey=1
t7B.wxXCkey=1
e8B.wxXCkey=1
_(o4B,l5B)
_(r,o4B)
var b9B=_n('real-person-confirm')
_rz(z,b9B,'visible',62,e,s,gg)
_(r,b9B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_3";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-comp/comp-list/item-detail-comment/index.wxml'] = [$gwx7_XC_3, './sub-package-comp/comp-list/item-detail-comment/index.wxml'];else __wxAppCode__['sub-package-comp/comp-list/item-detail-comment/index.wxml'] = $gwx7_XC_3( './sub-package-comp/comp-list/item-detail-comment/index.wxml' );
	;__wxRoute = "sub-package-comp/comp-list/item-detail-comment/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-comp/comp-list/item-detail-comment/index.js";define("sub-package-comp/comp-list/item-detail-comment/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[7757],{ba39:function(t,e,a){var i,n=a("BDsD"),o=a("r7nm"),r=a("3+UJ"),m=200;(0,o.D)()&&(m=300);var s=r.OB.systemInfo,c=!1;-1!==(null===(i=null==s?void 0:s.model)||void 0===i?void 0:i.indexOf("iPhone 12 Pro"))&&(c=!0),Component({properties:{itemId:{type:Number,value:0},itemData:{type:Object,value:{}},formScene:{type:String,value:""},isSelf:{type:Boolean,value:!1}},data:{commentData:[],itemsOut:[],items:[],moreShow:!1,commentShow:!1,pageNumber:1,hasMore:!0,requesting:!1,replyShow:!1,moreActionShow:!1,replyPlaceholderText:"",autoFocus:!1,isIphoneX:r.OB.isIphoneX,content:"",currentItemContenxt:{},canTriggerTap:!0,loginUserId:0,realPersonConfirmShow:!1,hasMoreThen90Comment:!1,keyboardHeight:0,alwaysEmbed:c},attached:function(){var t=this,e=r.EA.$getUserInfo().munb;this.setData({loginUserId:e}),this.fetchData(),wx.onKeyboardHeightChange((function(e){t.setData({keyboardHeight:e.height})}))},methods:{trackerReport:function(t,e,a){void 0===a&&(a={}),a=(0,n.pi)({type:this.properties.isSelf?0:1,itemId:this.properties.itemId,formScene:this.properties.formScene},a),"clk"===t&&r.ap.clkReport(e,a),"exp"===t&&r.ap.expReport(e,a),"other"===t&&r.ap.otherReport(e,a)},fetchData:function(){var t=this;this.data.requesting||(this.setData({requesting:!0}),(0,r.Up)({api:"mtop.taobao.idle.weixin.comment.list",v:"1.0",data:{itemId:this.properties.itemId,pageNumber:this.data.pageNumber,rowsPerPage:20}}).then((function(e){var a=e.data,i=a.items,n=!1;i=i.filter((function(t){var e=new Date(t.reportTime);return!((new Date).valueOf()-e.valueOf()>7776e6&&(n=!0,1))})),t.setData({hasMoreThen90Comment:n}),1===t.data.pageNumber&&(i.length>3&&t.trackerReport("exp","/idleFishWechatMiniProgram.pageItem.wxMini_pageItem_allcommentExp"),t.setData({itemsOut:i.slice(0,3)})),t.setData({commentData:a,items:t.data.items.concat(i),pageNumber:t.data.pageNumber+1,hasMore:a.nextPage,requesting:!1})})).catch((function(e){t.setData({requesting:!1})})))},handleMoreCommentShow:function(){this.trackerReport("clk","/idleFishWechatMiniProgram.pageItem.wxMini_pageItem_allcommentClk"),this.setData({moreShow:!0})},handleCommentInput:function(t){var e=t.detail.value;this.setData({content:e})},handleCommentSend:function(t){var e=this;(0,r.Up)({api:"mtop.taobao.idle.weixin.comment.publish",v:"1.0",data:{bizType:"0",content:this.data.content,itemId:this.properties.itemId,sellerId:this.properties.itemData.sellerDO.sellerId,sellerNick:this.properties.itemData.sellerDO.nick,title:this.properties.itemData.itemDO.title},needLogin:!0,ecode:1}).then((function(t){(0,r.CF)("留言成功");var a=e.data.items;a.unshift(t.data.comment),e.setData({commentShow:!1,items:a,itemsOut:a.slice(0,3),content:"",commentData:(0,n.pi)((0,n.pi)({},e.data.commentData),{totalCount:e.data.commentData.totalCount+1})})})).catch(this.handleCommentError.bind(this))},handleReplySend:function(){var t,e=this,a=this.data.currentItemContenxt;t=a.parentCommentId?{replyCommentId:a.commentId,beReplierId:a.reporterId,beReplierNick:a.reporterNick,parentCommentId:a.parentCommentId,parentCommenterId:a.parentCommenterId,parentCommenterNick:a.parentCommenterNick}:{replyCommentId:a.commentId,beReplierId:a.reporterId,beReplierNick:a.reporterNick,parentCommentId:a.commentId,parentCommenterId:a.reporterId,parentCommenterNick:a.reporterNick},(0,r.Up)({api:"mtop.taobao.idle.weixin.comment.reply",v:"1.0",data:(0,n.pi)({bizType:"0",content:this.data.content,itemId:this.properties.itemId,sellerId:this.properties.itemData.sellerDO.sellerId,sellerNick:this.properties.itemData.sellerDO.nick,title:this.properties.itemData.itemDO.title},t),needLogin:!0,ecode:1}).then((function(t){(0,r.CF)("回复留言成功");var a=e.data.items.filter((function(e){return e.commentId!=t.data.commentId}));a.unshift(t.data.comment),e.setData({replyShow:!1,items:a,itemsOut:a.slice(0,3),content:"",commentData:(0,n.pi)((0,n.pi)({},e.data.commentData),{totalCount:e.data.commentData.totalCount+1})})})).catch(this.handleCommentError.bind(this))},handleCommentError:function(t){var e,a=null===(e=null==t?void 0:t.ret)||void 0===e?void 0:e[0];"FAIL_BIZ_COMMENT_REAL_VERIFY"===((null==a?void 0:a.split("::"))||[])[0]?this.setData({realPersonConfirmShow:!0}):(0,r.CF)("留言失败，请稍后重试")},handleCommentListScrolToTower:function(){this.fetchData()},handleCommentListScrol:function(t){0===t.detail.scrollTop&&(null==t?void 0:t.stopPropagation)&&t.stopPropagation()},handleCommentListHide:function(){this.setData({moreShow:!1})},getCommentStatus:function(){return"在线"!==this.properties.itemData.itemDO.itemStatusStr?((0,r.CF)("卖出和下架宝贝不支持留言~"),!1):r.EA.$checkUserLoginAndGoLogin()},handleCommentBoxShow:function(t){var e=this;if(this.trackerReport("clk","/idleFishWechatMiniProgram.pageItem.wxMini_pageItem_sendcommentClk"),!this.getCommentStatus())return!1;this.data.canTriggerTap?(this.trackerReport("exp","/idleFishWechatMiniProgram.pageItem.wxMini_pageItem_JBSCcommentExp"),this.setData({commentShow:!0},(function(){setTimeout((function(){e.setData({autoFocus:!0})}),m)}))):this.setData({canTriggerTap:!0})},handleReplyBoxShow:function(t){var e=this;if(this.trackerReport("clk","/idleFishWechatMiniProgram.pageItem.wxMini_pageItem_sendcommentClk"),!this.getCommentStatus())return!1;this.data.canTriggerTap?(this.trackerReport("exp","/idleFishWechatMiniProgram.pageItem.wxMini_pageItem_JBSCcommentExp"),this.setData({replyShow:!0,replyPlaceholderText:t.currentTarget.dataset.replyplaceholder,currentItemContenxt:t.currentTarget.dataset.item},(function(){setTimeout((function(){e.setData({autoFocus:!0})}),m)}))):this.setData({canTriggerTap:!0})},handleComment:function(){if(this.trackerReport("clk","/idleFishWechatMiniProgram.pageItem.wxMini_pageItem_commentClk"),!this.getCommentStatus())return!1;this.data.items.length>3?this.handleMoreCommentShow():this.handleCommentBoxShow()},handleMoreActionShow:function(t){var e=this;if(!r.EA.$checkUserLoginAndGoLogin())return!1;this.setData({currentItemContenxt:t.currentTarget.dataset.item,canTriggerTap:!1},(function(){e.setData({moreActionShow:!0})}))},handleMoreActionHide:function(){this.setData({moreActionShow:!1})},handleDelAction:function(){var t=this;this.trackerReport("clk","/idleFishWechatMiniProgram.pageItem.wxMini_pageItem_commentdeleteClk");var e=this.data.currentItemContenxt.commentId;(0,r.Up)({api:"mtop.taobao.idle.weixin.comment.delete",v:"1.0",data:{itemId:this.properties.itemId,commentId:this.data.currentItemContenxt.commentId}}).then((function(a){(0,r.CF)("留言删除成功");var i=t.data.items;i.forEach((function(t){t.commentId===e&&(t.content="该留言已删除"),t.reply.forEach((function(t){t.commentId===e&&(t.content="该留言已删除")}))})),t.setData({items:i,itemsOut:i.slice(0,3),moreActionShow:!1})}))},handleReportAction:function(){var t=this.data.currentItemContenxt;this.trackerReport("clk","/idleFishWechatMiniProgram.pageItem.wxMini_pageItem_commentreportClk"),(0,r.WO)(t.reportUrl)},handleCommentAppear:function(){this.trackerReport("exp","/idleFishWechatMiniProgram.pageItem.wxMini_pageItem_commentExp",{nocomment:this.data.items.length?1:0})}}})}},function(t){t.O(0,[9986,2993],(function(){return"ba39",t(t.s="ba39")})),t.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-comp/comp-list/item-detail-comment/index.js'});require("sub-package-comp/comp-list/item-detail-comment/index.js");$gwx7_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_4 || [];
function gz$gwx7_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'luxury-affix-wrapper'])
Z([3,'handleJump'])
Z([3,'affix-img'])
Z([[6],[[7],[3,'voData']],[3,'height']])
Z([[6],[[7],[3,'voData']],[3,'img']])
Z([[6],[[7],[3,'voData']],[3,'width']])
Z([3,'handleClose'])
Z([3,'close-icon'])
Z([3,'38'])
Z([3,'https://gw.alicdn.com/imgextra/i3/O1CN01rMlhqK1dFr81ZTRpc_!!6000000003707-2-tps-57-57.png'])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_4=true;
var x=['./sub-package-comp/comp-list/luxury/luxury-affix/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_4_1()
var xAC=_v()
_(r,xAC)
if(_oz(z,0,e,s,gg)){xAC.wxVkey=1
var oBC=_n('view')
_rz(z,oBC,'class',1,e,s,gg)
var fCC=_mz(z,'fish-image',['bind:tap',2,'class',1,'height',2,'src',3,'width',4],[],e,s,gg)
_(oBC,fCC)
var cDC=_mz(z,'fish-image',['bind:tap',7,'class',1,'height',2,'src',3,'width',4],[],e,s,gg)
_(oBC,cDC)
_(xAC,oBC)
}
xAC.wxXCkey=1
xAC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_4";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-comp/comp-list/luxury/luxury-affix/index.wxml'] = [$gwx7_XC_4, './sub-package-comp/comp-list/luxury/luxury-affix/index.wxml'];else __wxAppCode__['sub-package-comp/comp-list/luxury/luxury-affix/index.wxml'] = $gwx7_XC_4( './sub-package-comp/comp-list/luxury/luxury-affix/index.wxml' );
	;__wxRoute = "sub-package-comp/comp-list/luxury/luxury-affix/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-comp/comp-list/luxury/luxury-affix/index.js";define("sub-package-comp/comp-list/luxury/luxury-affix/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[846],{GUGX:function(t,o,n){var i=n("3+UJ"),e=n("mjYm"),s=n("fkjv");Component({behaviors:[s.M],data:{compType:e.vZ.MINI_WX_AFFIX},methods:{handleClose:function(){this.closeByHand()},handleJump:function(){var t=this;this.clickReport(),this.setData({visible:!1},(function(){setTimeout((function(){var o,n;(0,i.WO)(null===(n=null===(o=t.data)||void 0===o?void 0:o.voData)||void 0===n?void 0:n.targetUrl)}),300)}))}}})}},function(t){t.O(0,[9986,2993],(function(){return"GUGX",t(t.s="GUGX")})),t.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-comp/comp-list/luxury/luxury-affix/index.js'});require("sub-package-comp/comp-list/luxury/luxury-affix/index.js");$gwx7_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_5 || [];
function gz$gwx7_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'visible']],[[7],[3,'voData']]])
Z([3,'handleJump'])
Z([3,'banner-img'])
Z([[6],[[7],[3,'voData']],[3,'height']])
Z([3,'aspect-fill'])
Z([[6],[[7],[3,'voData']],[3,'img']])
Z([a,[3,'margin-top: '],[[6],[[7],[3,'voData']],[3,'marginTop']],[3,'rpx; margin-bottom: '],[[6],[[7],[3,'voData']],[3,'marginBottom']],[3,'rpx']])
Z([[6],[[7],[3,'voData']],[3,'width']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_5=true;
var x=['./sub-package-comp/comp-list/luxury/luxury-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_5_1()
var oFC=_v()
_(r,oFC)
if(_oz(z,0,e,s,gg)){oFC.wxVkey=1
var cGC=_mz(z,'fish-image',['bind:tap',1,'class',1,'height',2,'mode',3,'src',4,'style',5,'width',6],[],e,s,gg)
_(oFC,cGC)
}
oFC.wxXCkey=1
oFC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_5";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-comp/comp-list/luxury/luxury-banner/index.wxml'] = [$gwx7_XC_5, './sub-package-comp/comp-list/luxury/luxury-banner/index.wxml'];else __wxAppCode__['sub-package-comp/comp-list/luxury/luxury-banner/index.wxml'] = $gwx7_XC_5( './sub-package-comp/comp-list/luxury/luxury-banner/index.wxml' );
	;__wxRoute = "sub-package-comp/comp-list/luxury/luxury-banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-comp/comp-list/luxury/luxury-banner/index.js";define("sub-package-comp/comp-list/luxury/luxury-banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[8530],{avGD:function(o,t,n){var a=n("3+UJ"),i=n("mjYm"),e=n("fkjv");Component({behaviors:[e.M],data:{compType:i.vZ.MINI_WX_BANNER},methods:{handleClose:function(){this.closeByHand()},handleJump:function(){var o,t;this.clickReport(),(0,a.WO)(null===(t=null===(o=this.data)||void 0===o?void 0:o.voData)||void 0===t?void 0:t.targetUrl)}}})}},function(o){o.O(0,[9986,2993],(function(){return"avGD",o(o.s="avGD")})),o.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-comp/comp-list/luxury/luxury-banner/index.js'});require("sub-package-comp/comp-list/luxury/luxury-banner/index.js");$gwx7_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_6 || [];
function gz$gwx7_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'visible']],[[7],[3,'voData']]],[[7],[3,'show']]])
Z([3,'item'])
Z([[6],[[7],[3,'voData']],[3,'bannerList']])
Z([3,'*this'])
Z([3,'handleJump'])
Z([3,'border-radius: 10rpx; overflow: hidden;'])
Z([[7],[3,'item']])
Z([3,'widthFix'])
Z([[6],[[7],[3,'item']],[3,'image']])
Z([a,[3,'width: '],[[2,'/'],[[2,'-'],[1,718],[[2,'*'],[[2,'-'],[[6],[[6],[[7],[3,'voData']],[3,'bannerList']],[3,'length']],[1,1]],[1,16]]],[[6],[[6],[[7],[3,'voData']],[3,'bannerList']],[3,'length']]],[3,'rpx;']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_6=true;
var x=['./sub-package-comp/comp-list/luxury/luxury-group-shelf-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_6_1()
var lIC=_v()
_(r,lIC)
if(_oz(z,0,e,s,gg)){lIC.wxVkey=1
var aJC=_v()
_(lIC,aJC)
var tKC=function(bMC,eLC,oNC,gg){
var oPC=_mz(z,'fish-image',['bind:tap',4,'customStyle',1,'data-item',2,'mode',3,'src',4,'style',5],[],bMC,eLC,gg)
_(oNC,oPC)
return oNC
}
aJC.wxXCkey=4
_2z(z,2,tKC,e,s,gg,aJC,'item','index','*this')
}
lIC.wxXCkey=1
lIC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_6";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-comp/comp-list/luxury/luxury-group-shelf-banner/index.wxml'] = [$gwx7_XC_6, './sub-package-comp/comp-list/luxury/luxury-group-shelf-banner/index.wxml'];else __wxAppCode__['sub-package-comp/comp-list/luxury/luxury-group-shelf-banner/index.wxml'] = $gwx7_XC_6( './sub-package-comp/comp-list/luxury/luxury-group-shelf-banner/index.wxml' );
	;__wxRoute = "sub-package-comp/comp-list/luxury/luxury-group-shelf-banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-comp/comp-list/luxury/luxury-group-shelf-banner/index.js";define("sub-package-comp/comp-list/luxury/luxury-group-shelf-banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[4727],{Xa7w:function(t,o,i){var a=i("3+UJ"),e=i("mjYm"),s=i("fkjv");Component({behaviors:[s.M],data:{compType:e.vZ.MINI_WX_GROUP_SHELF_BANNER,show:!1},properties:{groupCodeId:{type:String,value:""}},lifetimes:{ready:function(){var t;if(this.data.voData){if(!this.data.voData.groupCodeIdList)return void this.setData({show:!0});-1!==(null===(t=this.data.voData)||void 0===t?void 0:t.groupCodeIdList.split(",")).indexOf(this.properties.groupCodeId)&&this.setData({show:!0})}}},methods:{handleClose:function(){this.closeByHand()},handleJump:function(t){var o,i;this.clickReport();var e=null===(i=null===(o=t.target.dataset)||void 0===o?void 0:o.item)||void 0===i?void 0:i.url;(0,a.WO)(e)}}})}},function(t){t.O(0,[9986,2993],(function(){return"Xa7w",t(t.s="Xa7w")})),t.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-comp/comp-list/luxury/luxury-group-shelf-banner/index.js'});require("sub-package-comp/comp-list/luxury/luxury-group-shelf-banner/index.js");$gwx7_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_7 || [];
function gz$gwx7_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0, 0, 0, 0.4)'])
Z([[2,'&&'],[[7],[3,'visible']],[[7],[3,'voData']]])
Z([3,'luxury-pop-wrapper'])
Z([3,'handleJump'])
Z([[6],[[7],[3,'voData']],[3,'height']])
Z([[6],[[7],[3,'voData']],[3,'img']])
Z([[6],[[7],[3,'voData']],[3,'width']])
Z([3,'handleClose'])
Z([3,'close-icon'])
Z([3,'64'])
Z([3,'https://gw.alicdn.com/imgextra/i4/O1CN01mxSBYB26dmg8IUMyj_!!6000000007685-2-tps-96-96.png'])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_7=true;
var x=['./sub-package-comp/comp-list/luxury/luxury-pop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_7_1()
var cRC=_mz(z,'t-overlay',['backgroundColor',0,'visible',1],[],e,s,gg)
var hSC=_n('view')
_rz(z,hSC,'class',2,e,s,gg)
var oTC=_mz(z,'fish-image',['bind:tap',3,'height',1,'src',2,'width',3],[],e,s,gg)
_(hSC,oTC)
var cUC=_mz(z,'fish-image',['bind:tap',7,'class',1,'height',2,'src',3,'width',4],[],e,s,gg)
_(hSC,cUC)
_(cRC,hSC)
_(r,cRC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_7";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-comp/comp-list/luxury/luxury-pop/index.wxml'] = [$gwx7_XC_7, './sub-package-comp/comp-list/luxury/luxury-pop/index.wxml'];else __wxAppCode__['sub-package-comp/comp-list/luxury/luxury-pop/index.wxml'] = $gwx7_XC_7( './sub-package-comp/comp-list/luxury/luxury-pop/index.wxml' );
	;__wxRoute = "sub-package-comp/comp-list/luxury/luxury-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-comp/comp-list/luxury/luxury-pop/index.js";define("sub-package-comp/comp-list/luxury/luxury-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[3865],{"0pV1":function(t,o,n){var i=n("3+UJ"),e=n("mjYm"),s=n("fkjv");Component({behaviors:[s.M],data:{compType:e.vZ.MINI_WX_POP},methods:{handleClose:function(){this.closeByHand()},handleJump:function(){var t=this;this.clickReport(),this.setData({visible:!1},(function(){setTimeout((function(){var o,n;(0,i.WO)(null===(n=null===(o=t.data)||void 0===o?void 0:o.voData)||void 0===n?void 0:n.targetUrl)}),300)}))}}})}},function(t){t.O(0,[9986,2993],(function(){return"0pV1",t(t.s="0pV1")})),t.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-comp/comp-list/luxury/luxury-pop/index.js'});require("sub-package-comp/comp-list/luxury/luxury-pop/index.js");$gwx7_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_8 || [];
function gz$gwx7_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleHideDrawer'])
Z([3,''])
Z(z[1])
Z([[7],[3,'showHalfScreenLogin']])
Z([3,'inner'])
Z([3,'inner-btn'])
Z([[2,'!'],[[7],[3,'showChecked']]])
Z([3,'handleWechatLoginClick'])
Z([3,'wxlogin-button'])
Z([3,'getPhoneNumber'])
Z([3,'wxlogin-button-icon'])
Z([[6],[[7],[3,'image']],[3,'wechatIcon']])
Z([3,'handleOtherLoginClick'])
Z([3,'otherlogin-button'])
Z([3,'其他手机号登录'])
Z([3,'handleCheckClick'])
Z([3,'bottom-icon'])
Z(z[6])
Z([3,'bottom-icon-img'])
Z([[6],[[7],[3,'image']],[3,'uncheckedIcon']])
Z(z[18])
Z([[6],[[7],[3,'image']],[3,'checkedIcon']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_8=true;
var x=['./sub-package-comp/comp-list/mini-app-halfscreen-login-component/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_8_1()
var lWC=_mz(z,'drawer',['bind:hideDrawer',0,'text4Left',1,'text4Right',1,'visible',2],[],e,s,gg)
var aXC=_n('view')
_rz(z,aXC,'class',4,e,s,gg)
var tYC=_n('view')
_rz(z,tYC,'class',5,e,s,gg)
var eZC=_v()
_(tYC,eZC)
if(_oz(z,6,e,s,gg)){eZC.wxVkey=1
}
var b1C=_mz(z,'button',['bindgetphonenumber',7,'class',1,'openType',2],[],e,s,gg)
var o2C=_mz(z,'fish-image',['class',10,'src',1],[],e,s,gg)
_(b1C,o2C)
_(tYC,b1C)
var x3C=_mz(z,'fish-button',['bind:tap',12,'buttonClass',1,'text',2],[],e,s,gg)
_(tYC,x3C)
eZC.wxXCkey=1
_(aXC,tYC)
var o4C=_mz(z,'view',['bind:tap',15,'class',1],[],e,s,gg)
var f5C=_v()
_(o4C,f5C)
if(_oz(z,17,e,s,gg)){f5C.wxVkey=1
var c6C=_mz(z,'fish-image',['class',18,'src',1],[],e,s,gg)
_(f5C,c6C)
}
else{f5C.wxVkey=2
var h7C=_mz(z,'fish-image',['class',20,'src',1],[],e,s,gg)
_(f5C,h7C)
}
f5C.wxXCkey=1
f5C.wxXCkey=3
f5C.wxXCkey=3
_(aXC,o4C)
_(lWC,aXC)
_(r,lWC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_8";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-comp/comp-list/mini-app-halfscreen-login-component/index.wxml'] = [$gwx7_XC_8, './sub-package-comp/comp-list/mini-app-halfscreen-login-component/index.wxml'];else __wxAppCode__['sub-package-comp/comp-list/mini-app-halfscreen-login-component/index.wxml'] = $gwx7_XC_8( './sub-package-comp/comp-list/mini-app-halfscreen-login-component/index.wxml' );
	;__wxRoute = "sub-package-comp/comp-list/mini-app-halfscreen-login-component/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-comp/comp-list/mini-app-halfscreen-login-component/index.js";define("sub-package-comp/comp-list/mini-app-halfscreen-login-component/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[9333],{lr2J:function(e,t,i){var n=i("BDsD"),o=i("dFJ9"),a=i("3+UJ"),r="/pages/webview/index?url="+encodeURIComponent("https://h5.m.goofish.com/wow/moyu/moyu-project/doc/pages/sc7J3aS9aFkA"),s="/pages/webview/index?url="+encodeURIComponent("https://h5.m.goofish.com/wow/moyu/moyu-project/doc/pages/6KC8yd5Z04wT"),c="/pages/webview/index?url="+encodeURIComponent("https://h5.m.goofish.com/wow/moyu/moyu-project/doc/pages/syeWLiRPtPrJ");Component({properties:{showLogin:{type:Boolean,value:!1},urlParam:{type:String,value:""},loginSource:{type:String,value:""},isNeedRefresh:{type:Boolean,value:!0},customSuccessToast:{type:String,value:""}},data:{showHalfScreenLogin:!1,showChecked:!1,image:{uncheckedIcon:"https://gw.alicdn.com/imgextra/i2/O1CN01FKR2gc23GTitMzvFe_!!6000000007228-2-tps-64-64.png",checkedIcon:"https://gw.alicdn.com/imgextra/i4/O1CN01iQgkxc1fmUd0eLLvp_!!6000000004049-2-tps-33-32.png",wechatIcon:"https://gw.alicdn.com/imgextra/i2/O1CN01XEHqTu1Z032ckEC0H_!!6000000003131-2-tps-96-96.png"},loginProtocal:[{title:"《用户服务协议》",link:r},{title:"《软件许可使用协议》",link:s},{title:"《隐私权协议》",link:c}]},methods:{success:function(){var e,t=this,i=a.EA.getEventHub(),o=i.EventHub,r=i.EVENT_LIST;if(o.emit(r.LOGIN_SUCCESS),this.triggerEvent("loginSuccess"),this.setData({showHalfScreenLogin:!1}),this.properties.isNeedRefresh&&setTimeout((function(){t.refresh()}),800),a.ap.otherReport("/idleFishWechatMiniProgram.pageLogin.wxMini_loginSuccess",this.getTrackParam()),!this.properties.isNeedRefresh){var s=getCurrentPages()[0],c=getApp();(0,a.Ix)(s.route,(0,n.pi)((0,n.pi)({},s.options),{scene:null===(e=c.globalData.launchOptions)||void 0===e?void 0:e.scene}))}},getTrackParam:function(){return{loginSource:this.properties.loginSource,isHalf:!0}},handleHideDrawer:function(){return(0,n.mG)(this,void 0,void 0,(function(){return(0,n.Jh)(this,(function(e){return this.triggerEvent("hideHalfLogin",{}),a.EA.$checkUserLogin()||a.ap.clkReport("/idleFishWechatMiniProgram.half_page_login.half_pageLogin_close",this.getTrackParam()),[2]}))}))},handleCheckClick:function(){a.ap.clkReport("/idleFishWechatMiniProgram.half_page_login.checkProtocol",(0,n.pi)({check:!this.data.showChecked},this.getTrackParam())),this.setData({showChecked:!this.data.showChecked})},handleOtherLoginClick:function(){return(0,n.mG)(this,void 0,void 0,(function(){return(0,n.Jh)(this,(function(e){switch(e.label){case 0:return a.ap.clkReport("/idleFishWechatMiniProgram.half_page_login.halfpage_Login_otherphone_Click",this.getTrackParam()),this.data.showChecked?[3,1]:((0,a.CF)("请确认同意协议后登录",!0,!1),[3,3]);case 1:return[4,a.EA.getAuthCode()];case 2:e.sent(),a.EA.decodePhoneNumber({phoneDetail:{},extParams:{pageId:"BIND_LOGIN_PAGE"}}),wx.navigateTo({url:"/pages/login/index?currentPage=PHONE_NUMBER_INPUT_PAGE&phoneNumber=&isMaskPhoneNumber=&agreeProtocol=true&type=half"}),e.label=3;case 3:return[2]}}))}))},handleClickProtocal:function(e){a.ap.clkReport("/idleFishWechatMiniProgram.half_page_login.half_pageLoginExpRules_click",this.getTrackParam());var t=e.target.dataset.link;wx.navigateTo({url:t})},handlePreWechatLoginClick:function(){this.data.showChecked?this.setData({showChecked:!0}):(0,a.CF)("请确认同意协议后登录",!0,!1)},showSuccessToast:function(){var e=this.data.customSuccessToast||"登录成功";(0,a.CF)(e,!0,!1)},handleWechatLoginClick:function(e){var t=e.detail;return(0,n.mG)(this,void 0,void 0,(function(){var e=this;return(0,n.Jh)(this,(function(i){switch(i.label){case 0:return a.ap.clkReport("/idleFishWechatMiniProgram.half_page_login.halfpage_LoginClick",this.getTrackParam()),"ok"===t.errMsg.split(":")[1]?(wx.showLoading({mask:!0,title:""}),[4,a.EA.getAuthCode()]):((0,a.CF)("登录失败",!0,!1),[2]);case 1:return i.sent(),[4,a.EA.decodePhoneNumber({phoneDetail:t}).then((function(t){var i=(t||{}).maskPhone,n=void 0===i?"":i;return t.sid||t.st?(e.showSuccessToast(),void e.success()):"need_change_bind"===t.actionResultCode?(wx.hideLoading(),a.ap.otherReport("/idleFishWechatMiniProgram.pageLogin.wxMini_needChangeBind",e.getTrackParam()),void e.confirmChangeBind(t)):(e.setData({phoneNumber:n}),wx.hideLoading(),void(0,a.WO)((0,o.N)({url:"/pages/login/index",query:{currentPage:"PHONE_NUMBER_INPUT_PAGE",phoneNumber:n,isMaskPhoneNumber:n,agreeProtocol:!0,type:"half"}})))})).catch((function(){a.ap.otherReport("/idleFishWechatMiniProgram.pageLogin.wxMini_loginFail",e.getTrackParam()),(0,a.CF)("登录失败",!0,!1)}))];case 2:return i.sent(),[2]}}))}))},refresh:function(){var e=getCurrentPages(),t=e[e.length-1],i=t.options,n="/"+(0,o.N)({url:t.route,query:i});(0,a.WO)(n,{redirect:!0})},confirmChangeBind:function(e){var t=this,i=e.scene,n=e.conToken,o=e.message;wx.showModal({title:"提示",content:o||"该账号已绑定其他账号，继续绑定将替换改账号，是否继续",success:function(e){e.confirm&&(wx.showLoading({mask:!0,title:""}),a.EA.changeBind({extParams:{conToken:n,scene:i}}).then((function(){a.ap.otherReport("/idleFishWechatMiniProgram.pageLogin.wxMini_changeBindSuccess",t.getTrackParam()),(0,a.CF)("换绑成功",!0,!1),t.success()})).catch((function(){a.ap.otherReport("/idleFishWechatMiniProgram.pageLogin.wxMini_changeBindFail",t.getTrackParam()),(0,a.CF)("换绑失败",!0,!1)})))}})}},observers:{showLogin:function(e){e&&this.setData({showHalfScreenLogin:!0})},showHalfScreenLogin:function(e){e&&a.ap.expReport("/idleFishWechatMiniProgram.half_page_login.half_pageLoginExpRules",this.getTrackParam())}},lifetimes:{ready:function(){return(0,n.mG)(this,void 0,void 0,(function(){var e,t,i;return(0,n.Jh)(this,(function(n){switch(n.label){case 0:return[4,getApp().globalData.silentLoginPromise.catch((function(){}))];case 1:return n.sent(),e=getCurrentPages(),t=e[e.length-1],i=this.data.urlParam,t.options[i]&&(a.EA.$checkUserLogin()||this.setData({showHalfScreenLogin:!0})),[2]}}))}))}},pageLifetimes:{show:function(){return(0,n.mG)(this,void 0,void 0,(function(){return(0,n.Jh)(this,(function(e){return a.EA.$checkUserLogin()&&this.data.showHalfScreenLogin&&(this.showSuccessToast(),this.success()),[2]}))}))}}})}},function(e){e.O(0,[9986,2993],(function(){return"lr2J",e(e.s="lr2J")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-comp/comp-list/mini-app-halfscreen-login-component/index.js'});require("sub-package-comp/comp-list/mini-app-halfscreen-login-component/index.js");$gwx7_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_9 || [];
function gz$gwx7_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'login-container'])
Z([[6],[[7],[3,'config']],[3,'returnUrl']])
Z([3,'登录'])
Z([[2,'==='],[[7],[3,'currentPage']],[[6],[[7],[3,'PAGE']],[3,'BIND_LOGIN_PAGE']]])
Z([3,'userinfo-login-page'])
Z([[7],[3,'protocolDlgVisible']])
Z([[6],[[7],[3,'lang']],[3,'loginProtocol']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'url']])
Z(z[6])
Z([3,'tapLoginProtocol'])
Z([3,'protocol-checkbox-container'])
Z([[6],[[7],[3,'config']],[3,'forceAgreeProtocol']])
Z([[2,'==='],[[7],[3,'currentPage']],[[6],[[7],[3,'PAGE']],[3,'PHONE_NUMBER_INPUT_PAGE']]])
Z([3,'phone-number-verify-page'])
Z([[6],[[7],[3,'config']],[3,'bindPhoneLogo']])
Z([3,'phone-number-input-con'])
Z([[2,'>'],[[6],[[7],[3,'phoneNumber']],[3,'length']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'phoneNumber']],[3,'length']],[1,0]])
Z([[6],[[7],[3,'lang']],[3,'regProtocol']])
Z(z[12])
Z(z[5])
Z(z[19])
Z(z[7])
Z(z[8])
Z([[2,'==='],[[7],[3,'currentPage']],[[6],[[7],[3,'PAGE']],[3,'VERIFY_CODE_PAGE']]])
Z([[4],[[5],[[5],[[5],[[5],[1,0]],[1,1]],[1,2]],[1,3]]])
Z([3,'item'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[[6],[[7],[3,'verifyCode']],[3,'length']]],[[2,'==='],[[7],[3,'verifyCodeInputStatus']],[1,'focus']]])
Z([[7],[3,'toastVisible']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_9=true;
var x=['./sub-package-comp/comp-list/mini-app-login-component/login/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_9_1()
var c9C=_n('view')
_rz(z,c9C,'class',0,e,s,gg)
var eDD=_mz(z,'navbar',['returnUrl',1,'title',1],[],e,s,gg)
_(c9C,eDD)
var o0C=_v()
_(c9C,o0C)
if(_oz(z,3,e,s,gg)){o0C.wxVkey=1
var bED=_n('view')
_rz(z,bED,'class',4,e,s,gg)
var oFD=_v()
_(bED,oFD)
if(_oz(z,5,e,s,gg)){oFD.wxVkey=1
var oHD=_v()
_(oFD,oHD)
var fID=function(hKD,cJD,oLD,gg){
var oND=_v()
_(oLD,oND)
if(_oz(z,8,hKD,cJD,gg)){oND.wxVkey=1
}
oND.wxXCkey=1
return oLD
}
oHD.wxXCkey=2
_2z(z,6,fID,e,s,gg,oHD,'item','index','index')
}
var xGD=_v()
_(bED,xGD)
if(_oz(z,9,e,s,gg)){xGD.wxVkey=1
var lOD=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
var aPD=_v()
_(lOD,aPD)
if(_oz(z,12,e,s,gg)){aPD.wxVkey=1
}
aPD.wxXCkey=1
_(xGD,lOD)
}
oFD.wxXCkey=1
xGD.wxXCkey=1
_(o0C,bED)
}
var lAD=_v()
_(c9C,lAD)
if(_oz(z,13,e,s,gg)){lAD.wxVkey=1
var tQD=_n('view')
_rz(z,tQD,'class',14,e,s,gg)
var eRD=_v()
_(tQD,eRD)
if(_oz(z,15,e,s,gg)){eRD.wxVkey=1
}
var xUD=_n('view')
_rz(z,xUD,'class',16,e,s,gg)
var oVD=_v()
_(xUD,oVD)
if(_oz(z,17,e,s,gg)){oVD.wxVkey=1
}
var fWD=_v()
_(xUD,fWD)
if(_oz(z,18,e,s,gg)){fWD.wxVkey=1
}
oVD.wxXCkey=1
fWD.wxXCkey=1
_(tQD,xUD)
var bSD=_v()
_(tQD,bSD)
if(_oz(z,19,e,s,gg)){bSD.wxVkey=1
var cXD=_v()
_(bSD,cXD)
if(_oz(z,20,e,s,gg)){cXD.wxVkey=1
}
cXD.wxXCkey=1
}
var oTD=_v()
_(tQD,oTD)
if(_oz(z,21,e,s,gg)){oTD.wxVkey=1
var hYD=_v()
_(oTD,hYD)
var oZD=function(o2D,c1D,l3D,gg){
var t5D=_v()
_(l3D,t5D)
if(_oz(z,24,o2D,c1D,gg)){t5D.wxVkey=1
}
t5D.wxXCkey=1
return l3D
}
hYD.wxXCkey=2
_2z(z,22,oZD,e,s,gg,hYD,'item','index','index')
}
eRD.wxXCkey=1
bSD.wxXCkey=1
oTD.wxXCkey=1
_(lAD,tQD)
}
var aBD=_v()
_(c9C,aBD)
if(_oz(z,25,e,s,gg)){aBD.wxVkey=1
var e6D=_v()
_(aBD,e6D)
var b7D=function(x9D,o8D,o0D,gg){
var cBE=_v()
_(o0D,cBE)
if(_oz(z,28,x9D,o8D,gg)){cBE.wxVkey=1
}
cBE.wxXCkey=1
return o0D
}
e6D.wxXCkey=2
_2z(z,26,b7D,e,s,gg,e6D,'item','index','item')
}
var tCD=_v()
_(c9C,tCD)
if(_oz(z,29,e,s,gg)){tCD.wxVkey=1
}
o0C.wxXCkey=1
lAD.wxXCkey=1
aBD.wxXCkey=1
tCD.wxXCkey=1
_(r,c9C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_9";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-comp/comp-list/mini-app-login-component/login/index.wxml'] = [$gwx7_XC_9, './sub-package-comp/comp-list/mini-app-login-component/login/index.wxml'];else __wxAppCode__['sub-package-comp/comp-list/mini-app-login-component/login/index.wxml'] = $gwx7_XC_9( './sub-package-comp/comp-list/mini-app-login-component/login/index.wxml' );
	;__wxRoute = "sub-package-comp/comp-list/mini-app-login-component/login/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-comp/comp-list/mini-app-login-component/login/index.js";define("sub-package-comp/comp-list/mini-app-login-component/login/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes"),(wx.mor_modules=wx.mor_modules||[]).push([[6672],{"ld/y":function(e,o,i){var t=i("BDsD"),n=i("pk4y"),a=function(e){var o=e.logkey,i=e.gmkey,a=e.gokey;a=(0,t.pi)((0,t.pi)({},a||{}),{release:"2.4.12"}),n.aplus_universal.record(o,i,a)},r=function(e){var o=e.logkey,i=e.gokey;a({logkey:o,gmkey:"EXP",gokey:i})},s=function(e){var o=e.logkey,i=e.gokey;a({logkey:o,gmkey:"CLK",gokey:i})},g={logo:"https://gw.alicdn.com/imgextra/i4/O1CN01tRFaVr2AKK4CI5SH4_!!6000000008184-2-tps-288-288.png",silentLogin:!0,forceAgreeProtocol:!1,mode:"page",cacheVerifyCodeStatus:!1,lang:{loginProtocol:["未注册闲鱼的手机号，登录时将自动注册，且代表您已同意以下协议：",{text:"用户协议",url:"/pages/demo-weixin/index"},"和",{text:"隐私协议",url:"/pages/demo-weixin/index"},"、",{text:"运营商协议",url:"/pages/demo-weixin/index"}],regProtocol:["未注册闲鱼的手机号，登录时将自动注册，且代表您已同意以下协议：",{text:"用户协议",url:"/pages/demo-weixin/index"},"和",{text:"隐私协议",url:"/pages/demo-weixin/index"},"、",{text:"运营商协议",url:"/pages/demo-weixin/index"}],forceAgreeProtocolTips:"请先阅读并同意协议",loginBtnText:"微信手机号一键登录",regBtnText:"登录/同意协议并注册",loginBtnIcon:"https://gw.alicdn.com/imgextra/i2/O1CN01XMkh181hc4YaCKLLy_!!6000000004297-2-tps-84-72.png",bindPhoneLogo:"",loginTipText:"登录后可继续当前操作",useAnotherPhone:"其他手机号登录"},countryAreaConfig:{countryList:[],defaultCountryCode:"CN"}},c="_deadtime";function l(){return"undefined"!=typeof tt&&"function"==typeof tt.login?tt:"undefined"!=typeof wx&&"function"==typeof wx.login?wx:"undefined"!=typeof ks&&"function"==typeof ks.login?ks:"undefined"!=typeof swan&&"function"==typeof swan.login?swan:"undefined"!=typeof my&&"function"==typeof my.getAuthCode?my:"undefined"!=typeof dd&&"function"==typeof dd.getAuthCode?dd:(console.error("no available for current platform"),null)}var h,u,d=i("3+UJ"),p="lastVerifyTime",f={BIND_LOGIN_PAGE:"BIND_LOGIN_PAGE",PHONE_NUMBER_INPUT_PAGE:"PHONE_NUMBER_INPUT_PAGE",VERIFY_CODE_PAGE:"VERIFY_CODE_PAGE"},m="/membership2021.malogin.ma.register",P={regVisit:m+".visit",silentSuc:m+".silent.success",silentFail:m+".silent.fail",regOther:m+".other",regAuth:m+".phone",viewLoginProtocol:m+".protocol.login.view",checkLoginProtocol:m+".protocol.login.check",authRefuse:m+".authorize.refuse",authAllow:m+".authorize.allow",regSuc:m+".phone.done",phoneVisit:m+".checkPhone.visit",phoneConfirm:m+".checkPhone.confirm",smsVisit:m+".smsCode.visit",smsSuc:m+".smsCode.done",smsResend:m+".smsCode.resend",getToken:m+".getCarrierToken"},k=["auth","changeBind","sendVerifyCode","decodePhone","getCarrierToken","sms","smsLogin"],y=function(e){return e&&11===e.length?e.substring(0,3)+" "+e.substring(3,7)+" "+e.substring(7,11):""},v=null,C="",L=null,_=1,w=null,x=((h={})[f.BIND_LOGIN_PAGE]=function(){var e=this,o=this.data.config.silentLogin,i=void 0===o||o;_=1,r({logkey:P.regVisit,gokey:L}),i?w.trySilentLogin(void 0,{skipWebViewCookie:!0}).then((function(o){wx.hideLoading(),a({logkey:P.silentSuc,gokey:L}),e.success(o,{source:"silentLogin"})})).catch((function(o){a({logkey:P.silentFail,gokey:L}),e.getSptoken(),e.fail(o,{type:"silentLogin"})})):this.getSptoken()},h[f.PHONE_NUMBER_INPUT_PAGE]=function(e){var o=e.phoneNumber,i=e.isMaskPhoneNumber,t=e.agreeProtocol;_=2,r({logkey:P.phoneVisit,gokey:L}),this.setData({phoneNumber:o,regProtocolChecked:"true"===t,isMaskPhoneNumber:!!i})},h[f.VERIFY_CODE_PAGE]=function(e){var o=e.phoneNumber;if(_=3,v)try{clearInterval(v)}catch(e){}r({logkey:P.smsVisit,gokey:L}),this.setData({phoneNumber:o,spacePhoneNumber:y(o)}),this.verifyCodeCounter()},h),N=((u={})[f.BIND_LOGIN_PAGE]=function(){var e=this,o=this.data.config.silentLogin,i=void 0===o||o;_=1,r({logkey:P.regVisit,gokey:L}),i?w.trySilentLogin(void 0,{skipWebViewCookie:!0}).then((function(o){wx.hideLoading(),a({logkey:P.silentSuc,gokey:L}),e.success(o,{source:"silentLogin"})})).catch((function(o){a({logkey:P.silentFail,gokey:L}),e.getSptoken(),e.fail(o,{type:"silentLogin"})})):this.getSptoken()},u[f.PHONE_NUMBER_INPUT_PAGE]=function(e){var o=e.phoneNumber,i=e.isMaskPhoneNumber,t=e.agreeProtocol;_=1,r({logkey:P.phoneVisit,gokey:L}),this.setData({phoneNumber:o,regProtocolChecked:"true"===t,isMaskPhoneNumber:!!i})},u[f.VERIFY_CODE_PAGE]=function(e){var o=e.phoneNumber;if(_=2,v)try{clearInterval(v)}catch(e){}r({logkey:P.smsVisit,gokey:L}),this.setData({phoneNumber:o,spacePhoneNumber:y(o)}),this.verifyCodeCounter()},u);Component({options:{addGlobalClass:!0},properties:{config:{type:Object,value:{}},login:{type:Object,value:{}}},data:{PAGE:f,verifyCode:"",carrierToken:"",maxCounterValue:60,counter:0,showPhoneLoginDlg:!1,isMaskPhoneNumber:!1,phoneNumber:"",spacePhoneNumber:"",currentPage:"",lang:{},loginProtocolChecked:!1,regProtocolChecked:!1,verifyCodeInputStatus:"focus",protocolDlgVisible:!1,dlgAuthPhoneNumber:!1,toastVisible:!1,isHalfLogin:!1,loginSource:"",toastText:""},methods:{getTrackParam:function(){return{loginSource:this.data.loginSource,isHalf:this.data.isHalfLogin}},success:function(e,o){void 0===o&&(o={});var i=this.data.config,n=i.success,a="component"===i.mode?1:_,r=w.getEventHub(),s=r.EventHub,g=r.EVENT_LIST;s.emit(g.LOGIN_SUCCESS),this.clearVerifyCodeInfo(),"function"==typeof n?n(e,(0,t.pi)({step:a},o)):wx.navigateBack({delta:a}),k.includes(null==o?void 0:o.source)&&d.ap.otherReport("/idleFishWechatMiniProgram.pageLogin.wxMini_loginSuccess",(0,t.pi)({type:null==o?void 0:o.source},this.getTrackParam()))},fail:function(e,o){var i=this.data.config.fail,n=w.getEventHub(),a=n.EventHub,r=n.EVENT_LIST;a.emit(r.LOGIN_FAIL),"function"==typeof i&&i(e,o),k.includes(null==o?void 0:o.type)&&d.ap.otherReport("/idleFishWechatMiniProgram.pageLogin.wxMini_loginFail",(0,t.pi)({type:null==o?void 0:o.type},this.getTrackParam()))},navigateTo:function(e){var o,i=e.currentPage,n=(0,t._T)(e,["currentPage"]),a=this.data.config.mode,r=getCurrentPages(),s=r[r.length-1],g=["currentPage="+i];if("component"===a)this.setData({currentPage:i,protocolDlgVisible:!1}),null===(o=x[i])||void 0===o||o.bind(this)(n);else{for(var c in n)g.push(c+"="+n[c]);var l="/"+s.route+"?"+g.join("&")+"&type="+(this.data.isHalfLogin?"half":"full")+"&source="+this.data.loginSource;wx.navigateTo({url:l})}},confirmChangeBind:function(e,o){var i=this,t=e.scene,n=e.conToken,r=e.message;wx.showModal({title:"提示",content:r||"该账号已绑定其他账号，继续绑定将替换改账号，是否继续",success:function(e){e.confirm&&(wx.showLoading(),w.changeBind({extParams:{conToken:n,scene:t}}).then((function(e){wx.hideLoading(),o&&a({logkey:o,gokey:L}),d.ap.otherReport("/idleFishWechatMiniProgram.pageLogin.wxMini_changeBindSuccess",i.getTrackParam()),i.success(e,{source:"changeBind"})})).catch((function(e){wx.hideLoading(),d.ap.otherReport("/idleFishWechatMiniProgram.pageLogin.wxMini_changeBindFail",i.getTrackParam()),i.fail(e,{type:"changeBind"})})))}})},simLogin:function(e){var o=this,i=e.maskPhone,t=this.data,n=t.carrierToken,r=t.phoneNumber,s=t.currentPage;w.simLogin({extParams:{loginId:r,accessToken:n,pageId:s}}).then((function(e){if("need_change_bind"===e.actionResultCode)return wx.hideLoading(),d.ap.otherReport("/idleFishWechatMiniProgram.pageLogin.wxMini_needChangeBind",o.getTrackParam()),void o.confirmChangeBind(e,P.regSuc);"sim_login_need_to_sms"!==e.actionResultCode?(wx.hideLoading(),a({logkey:P.regSuc,gokey:L}),o.success(e,{source:"sim"})):w.sendVerifyCode({extParams:{loginId:r,pageId:s}}).then((function(e){wx.hideLoading(),C=e.smsToken,o.setVerifyCodeIsSent({phoneNumber:r,smsToken:C,bizParams:w.bizParams}),o.navigateTo({currentPage:f.VERIFY_CODE_PAGE,phoneNumber:r})})).catch((function(e){wx.hideLoading(),o.fail(e,{type:"sendVerifyCode"}),o.navigateTo({currentPage:f.PHONE_NUMBER_INPUT_PAGE,phoneNumber:i,isMaskPhoneNumber:i})}))})).catch((function(e){wx.hideLoading(),o.fail(e,{type:"simLogin"})}))},otherPhoneLogin:function(){d.ap.clkReport("/idleFishWechatMiniProgram.pageLogin.wxMini_pageLoginClkPhoneLogin",this.getTrackParam()),s({logkey:P.regOther,gokey:L}),this.displayProtocolDlg(!1)||this.phoneLogin()},phoneLogin:function(e){var o=(void 0===e?{}:e).detail,i=void 0===o?{}:o;return(0,t.mG)(this,void 0,void 0,(function(){var e,o,n,a,r=this;return(0,t.Jh)(this,(function(t){switch(t.label){case 0:return e=this.data.config.authDone,o=this.data,n=o.PAGE,a=o.currentPage,"function"==typeof e&&e(i),s({logkey:P.regAuth,gokey:L}),d.ap.clkReport("/idleFishWechatMiniProgram.pageLogin.wxMini_pageLoginClkAcceptRules",this.getTrackParam()),i.iv?s({logkey:P.authAllow,gokey:L}):s({logkey:P.authRefuse,gokey:L}),this.setData({loginProtocolChecked:!0,protocolDlgVisible:!1}),wx.showLoading({mask:!0}),[4,w.getAuthCode()];case 1:return t.sent(),w.decodePhoneNumber({phoneDetail:i,extParams:{pageId:a}}).then((function(e){var o=e||{},i=o.maskPhone,t=void 0===i?"":i,a=o.forceSimLogin;return e.sid||e.st?(r.success(e,{source:"auth"}),void wx.hideLoading()):"need_change_bind"===e.actionResultCode?(wx.hideLoading(),void r.confirmChangeBind(e,P.regSuc)):(r.setData({phoneNumber:t}),void(!r.data.carrierToken&&!0!==a||!t?(wx.hideLoading(),r.navigateTo({currentPage:n.PHONE_NUMBER_INPUT_PAGE,phoneNumber:t,isMaskPhoneNumber:t,agreeProtocol:!0})):setTimeout((function(){r.simLogin({maskPhone:t})}),1e3)))})).catch((function(e){wx.hideLoading(),r.fail(e,{type:"decodePhone"})})),[2]}}))}))},hideProtocolDlg:function(){d.ap.clkReport("/idleFishWechatMiniProgram.pageLogin.wxMini_pageLoginClkCloseRules",this.getTrackParam()),d.ap.clkReport("/idleFishWechatMiniProgram.pageLogin.wxMini_pageLoginClkRejectRules",this.getTrackParam()),this.setData({protocolDlgVisible:!1})},displayProtocolDlg:function(e){void 0===e&&(e=!0);var o=this.data,i=o.config,t=void 0===i?{}:i,n=o.loginProtocolChecked;return d.ap.expReport("/idleFishWechatMiniProgram.pageLogin.wxMini_pageLoginExpRules",this.getTrackParam()),!(!t.forceAgreeProtocol||n||(this.setData({protocolDlgVisible:!0,dlgAuthPhoneNumber:e}),0))},handleLoginTap:function(e){d.ap.clkReport("/idleFishWechatMiniProgram.pageLogin.wxMini_pageLoginClkLogin",this.getTrackParam()),d.ap.clkReport("/idleFishWechatMiniProgram.pageLogin.wxMini_pageLoginClkWeChatLogin",this.getTrackParam());var o=this.data.config.loginTap;"function"==typeof o&&o(e)},tapLoginProtocol:function(e){var o=e.target.dataset.url;if(o)s({logkey:P.viewLoginProtocol,gokey:(0,t.pi)((0,t.pi)({},L),{url:o})}),wx.navigateTo({url:o});else{var i=!this.data.loginProtocolChecked;d.ap.clkReport("/idleFishWechatMiniProgram.pageLogin.wxMini_pageLoginCheckRules",(0,t.pi)((0,t.pi)({},this.getTrackParam()),{check:i,page:"register"})),s({logkey:P.checkLoginProtocol,gokey:(0,t.pi)((0,t.pi)({},L),{value:i})}),this.setData({loginProtocolChecked:i,regProtocolChecked:!this.data.regProtocolChecked})}},tapRegProtocol:function(e){var o=e.target.dataset.url;if(o)wx.navigateTo({url:o});else{var i=!this.data.regProtocolChecked;this.setData({regProtocolChecked:i}),d.ap.clkReport("/idleFishWechatMiniProgram.pageLogin.wxMini_pageLoginCheckRules",(0,t.pi)((0,t.pi)({},this.getTrackParam()),{check:i,page:"phoneLogin"}))}},handlePhoneNumberInput:function(e){var o=e.detail.value;this.setData({phoneNumber:o.replace(/[^\d]/,"")})},verifyCodeCounter:function(){var e=this;this.setData({counter:60},(function(){v=setInterval((function(){var o=e.data.counter;o<=0?clearInterval(v):e.setData({counter:o-1})}),1e3)}))},handleVerifyCodeFocus:function(){this.readClipboard(),this.setData({verifyCodeInputStatus:"focus"})},handleVerifyCodeBlur:function(){this.setData({verifyCodeInputStatus:"blur"})},smsLogin:function(e,o){void 0===e&&(e=function(){}),void 0===o&&(o=1e3);var i=null;return function(){i||(e.apply(this,arguments),i=setTimeout((function(){clearTimeout(i),i=null}),o))}}((function(e){var o=this,i=this.data,t=i.phoneNumber,n=i.currentPage;wx.showLoading({mask:!0}),w.smsLogin({extParams:{smsToken:C,pageId:n,loginId:t,smsCode:e}}).then((function(e){wx.hideLoading(),"need_change_bind"!==e.actionResultCode?(a({logkey:P.smsSuc,gokey:L}),o.success(e,{source:"sms"})):o.confirmChangeBind(e,P.smsSuc)})).catch((function(e){wx.hideLoading(),o.fail(e,{type:"smsLogin"})}))}),2e3),handleVerifyCodeInput:function(e){var o=e.detail.value.replace(/[^\d]/g,"");o.length>4||(this.setData({verifyCode:o}),4===o.length&&this.smsLogin(o))},clearPhoneNumber:function(){this.setData({phoneNumber:"",isMaskPhoneNumber:!1})},resendVerifyCode:function(){var e=this,o=this.data,i=o.phoneNumber,t=o.currentPage;s({logkey:P.smsResend,gokey:L}),wx.showLoading({mask:!0}),w.sendVerifyCode({extParams:{loginId:i,pageId:t}}).then((function(o){wx.hideLoading(),C=o.smsToken,e.verifyCodeCounter()})).catch((function(o){wx.hideLoading(),e.fail(o,{type:"resendVerifyCode"})}))},agreeRegProtocol:function(){var e=this;d.ap.clkReport("/idleFishWechatMiniProgram.pageLogin.wxMini_pageLoginClkAcceptRules",this.getTrackParam()),this.setData({regProtocolChecked:!0,displayProtocolDlg:!1},(function(){e.sendVerifyCode()}))},sendVerifyCode:function(){var e=this,o=this.data,i=o.phoneNumber,t=void 0===i?"":i,n=o.currentPage,a=o.config,r=o.regProtocolChecked;11===t.length?!a.forceAgreeProtocol||r?(s({logkey:P.phoneConfirm,gokey:L}),wx.showLoading({mask:!0}),w.sendVerifyCode({extParams:{loginId:t,pageId:n}}).then((function(o){wx.hideLoading(),C=o.smsToken,e.setVerifyCodeIsSent({phoneNumber:t,smsToken:C,bizParams:w.bizParams}),e.navigateTo({currentPage:f.VERIFY_CODE_PAGE,phoneNumber:t})})).catch((function(o){wx.hideLoading(),e.fail(o,{type:"sendVerifyCode"})}))):this.setData({protocolDlgVisible:!0}):wx.showToast({title:"请输入正确的手机号",icon:"none"})},getSptoken:function(){var e=this,o=w.config,i=o.carrierSDK,n=o.carrierCfg;i&&n&&i.getCarrierToken(n).then((function(o){o.spToken&&(e.setData({carrierToken:JSON.stringify(o)}),a({logkey:P.getToken,gokey:(0,t.pi)((0,t.pi)({},L),{success:!0,type:o.type})}))})).catch((function(o){console.warn("get carrier token error: ",o),a({logkey:P.getToken,gokey:(0,t.pi)((0,t.pi)({},L),{success:!1})}),e.fail(o,{type:"getCarrierToken"})}))},setVerifyCodeIsSent:function(e){var o=Date.now();!function(e,o,i){var t=l();if(!t)throw new Error("Not available for current platform");t.setStorageSync(e,o),i>0?t.setStorageSync(e+c,i):t.removeStorageSync(e+c)}(p,JSON.stringify(e),o+3e5)},getSentVerifyCodeInfo:function(){return function(e){var o=l();if(!o)throw new Error("Not available for current platform");var i=+o.getStorageSync(e+c);return i&&Date.now()>=i?(o.removeStorageSync(e+c),void o.removeStorageSync(e)):o.getStorageSync(e)}(p)},clearVerifyCodeInfo:function(){!function(e){var o=l();if(!o)throw new Error("Not available for current platform");o.removeStorageSync(e),o.removeStorageSync(e+c)}(p)},readClipboard:function(){var e=this;if(this.data.config.copyVerifyCode&&this.data.currentPage===f.VERIFY_CODE_PAGE){var o=d.OB.systemInfo;if(o){var i=o.system.split(" "),t=i[0],n=i[1];if("iOS"===t&&n.startsWith("16."))return}wx.getClipboardData({success:function(o){void 0===o&&(o={});var i=o.data,t=(void 0===i?"":i).match(/^\d{4}$/);t&&t[0]&&wx.showModal({content:"识别到您复制了"+t[0]+"，作为验证码自动填入？",success:function(o){var i=(void 0===o?{}:o).confirm;wx.setClipboardData({data:" "}),i&&(e.setData({verifyCode:t[0]}),e.smsLogin(t[0]))}})}})}},showToast:function(e){var o=this;this.data.toastVisible||(this.setData({toastVisible:!0,toastText:e}),setTimeout((function(){o.setData({toastVisible:!1})}),2e3))},setHalfLoginStatus:function(e){var o,i,t="half"===(null!==(i=null===(o=e[e.length-1])||void 0===o?void 0:o.options)&&void 0!==i?i:{}).type;this.setData({isHalfLogin:t}),t&&(x=N)},setLoginSource:function(e){var o=(e[e.length-1]||{}).options;if(null==o?void 0:o.source){var i=o.source;this.setData({loginSource:i})}else{var t=(e[e.length-2]||{}).route;if(!t)return void this.setData({loginSource:"unknown"});this.setData({loginSource:t.replace("/","_")})}}},lifetimes:{attached:function(){var e=getCurrentPages();this.setHalfLoginStatus(e),this.setLoginSource(e)},ready:function(){var e,o=this;if(d.ap.expReport("/idleFishWechatMiniProgram.pageLogin.wxMini_pageLoginExpLogin",this.getTrackParam()),w="function"==typeof getApp&&getApp().login?getApp().login:this.data.login){w.setConfig({showToast:function(e){o.showToast(e)}});var i=getCurrentPages(),n=i[i.length-1],a=n.options.currentPage||f.BIND_LOGIN_PAGE;switch(L=w.gokey,a){case f.BIND_LOGIN_PAGE:d.ap.expReport("/idleFishWechatMiniProgram.pageLogin.wxMini_pageLogin_register",this.getTrackParam());break;case f.PHONE_NUMBER_INPUT_PAGE:d.ap.expReport("/idleFishWechatMiniProgram.pageLogin.wxMini_pageLogin_phoneInput",this.getTrackParam());break;case f.VERIFY_CODE_PAGE:d.ap.expReport("/idleFishWechatMiniProgram.pageLogin.wxMini_pageLogin_smsInput",this.getTrackParam())}null===(e=x[a])||void 0===e||e.bind(this)(n.options);var r=(0,t.pi)((0,t.pi)({},g),this.data.config);this.setData({currentPage:a,config:r,lang:(0,t.pi)((0,t.pi)({},g.lang),this.data.config.lang||{})});var s=this.getSentVerifyCodeInfo();if(s&&"page"===r.mode&&r.cacheVerifyCodeStatus)try{var c=JSON.parse(s),l=c.phoneNumber,h=c.smsToken,u=c.bizParams;C=h,w.bizParams=u,a==f.BIND_LOGIN_PAGE?this.navigateTo({currentPage:f.PHONE_NUMBER_INPUT_PAGE,phoneNumber:l,isMaskPhoneNumber:"string"==typeof l&&l.indexOf("*")>-1,agreeProtocol:!0}):a===f.PHONE_NUMBER_INPUT_PAGE&&this.navigateTo({currentPage:f.VERIFY_CODE_PAGE,phoneNumber:l})}catch(e){}}else console.error("未初始化登录SDK")}}})}},function(e){e.O(0,[9986,2993],(function(){return"ld/y",e(e.s="ld/y")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-comp/comp-list/mini-app-login-component/login/index.js'});require("sub-package-comp/comp-list/mini-app-login-component/login/index.js");$gwx7_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_10 || [];
function gz$gwx7_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleRateDetail'])
Z([3,'rate-item'])
Z([3,'rate-user'])
Z([[6],[[6],[[7],[3,'item']],[3,'cardData']],[3,'rateTagList']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'买家']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'卖家']])
Z([[2,'&&'],[[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'cardData']],[3,'highQuality']]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'cardData']],[3,'rate']],[1,1]]])
Z([[6],[[6],[[7],[3,'item']],[3,'cardData']],[3,'highQuality']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'cardData']],[3,'pictCdnUrlList']],[[6],[[6],[[6],[[7],[3,'item']],[3,'cardData']],[3,'pictCdnUrlList']],[3,'length']]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'cardData']],[3,'appendRateList']],[[2,'>'],[[6],[[6],[[6],[[7],[3,'item']],[3,'cardData']],[3,'appendRateList']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[6],[[6],[[6],[[6],[[7],[3,'item']],[3,'cardData']],[3,'appendRateList']],[1,0]],[3,'picUrls']],[[6],[[6],[[6],[[6],[[6],[[7],[3,'item']],[3,'cardData']],[3,'appendRateList']],[1,0]],[3,'picUrls']],[3,'length']]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'cardData']],[3,'hostAppendRate']],[[6],[[6],[[6],[[7],[3,'item']],[3,'cardData']],[3,'hostAppendRate']],[3,'feedback']]])
Z([3,'append-rate-header'])
Z([[2,'==='],[[6],[[6],[[6],[[6],[[6],[[7],[3,'item']],[3,'cardData']],[3,'hostAppendRate']],[3,'rateTagList']],[1,0]],[3,'type']],[1,'买家']])
Z([[2,'==='],[[6],[[6],[[6],[[6],[[6],[[7],[3,'item']],[3,'cardData']],[3,'hostAppendRate']],[3,'rateTagList']],[1,0]],[3,'type']],[1,'卖家']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_10=true;
var x=['./sub-package-comp/comp-list/personal-rate-list/components/rate-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_10_1()
var oDE=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var aHE=_n('view')
_rz(z,aHE,'class',2,e,s,gg)
var bKE=_v()
_(aHE,bKE)
var oLE=function(oNE,xME,fOE,gg){
var hQE=_v()
_(fOE,hQE)
if(_oz(z,4,oNE,xME,gg)){hQE.wxVkey=1
}
var oRE=_v()
_(fOE,oRE)
if(_oz(z,5,oNE,xME,gg)){oRE.wxVkey=1
}
hQE.wxXCkey=1
oRE.wxXCkey=1
return fOE
}
bKE.wxXCkey=2
_2z(z,3,oLE,e,s,gg,bKE,'item','index','')
var tIE=_v()
_(aHE,tIE)
if(_oz(z,6,e,s,gg)){tIE.wxVkey=1
}
var eJE=_v()
_(aHE,eJE)
if(_oz(z,7,e,s,gg)){eJE.wxVkey=1
}
tIE.wxXCkey=1
eJE.wxXCkey=1
_(oDE,aHE)
var cEE=_v()
_(oDE,cEE)
if(_oz(z,8,e,s,gg)){cEE.wxVkey=1
}
var oFE=_v()
_(oDE,oFE)
if(_oz(z,9,e,s,gg)){oFE.wxVkey=1
var cSE=_v()
_(oFE,cSE)
if(_oz(z,10,e,s,gg)){cSE.wxVkey=1
}
cSE.wxXCkey=1
}
var lGE=_v()
_(oDE,lGE)
if(_oz(z,11,e,s,gg)){lGE.wxVkey=1
var oTE=_n('view')
_rz(z,oTE,'class',12,e,s,gg)
var lUE=_v()
_(oTE,lUE)
if(_oz(z,13,e,s,gg)){lUE.wxVkey=1
}
var aVE=_v()
_(oTE,aVE)
if(_oz(z,14,e,s,gg)){aVE.wxVkey=1
}
lUE.wxXCkey=1
aVE.wxXCkey=1
_(lGE,oTE)
}
cEE.wxXCkey=1
oFE.wxXCkey=1
lGE.wxXCkey=1
_(r,oDE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_10";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-comp/comp-list/personal-rate-list/components/rate-item/index.wxml'] = [$gwx7_XC_10, './sub-package-comp/comp-list/personal-rate-list/components/rate-item/index.wxml'];else __wxAppCode__['sub-package-comp/comp-list/personal-rate-list/components/rate-item/index.wxml'] = $gwx7_XC_10( './sub-package-comp/comp-list/personal-rate-list/components/rate-item/index.wxml' );
	;__wxRoute = "sub-package-comp/comp-list/personal-rate-list/components/rate-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-comp/comp-list/personal-rate-list/components/rate-item/index.js";define("sub-package-comp/comp-list/personal-rate-list/components/rate-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[1002],{hzz4:function(e,t,o){var i=o("dFJ9"),r=o("3+UJ");Component({properties:{item:{type:Object,value:{}}},lifetimes:{attached:function(){}},methods:{handleRateDetail:function(){var e,t=null===(e=this.properties.item)||void 0===e?void 0:e.cardData,o=t.tradeId,a=t.ratedUid,n=(0,i.N)({url:"https://h5.m.goofish.com/wow/moyu/moyu-project/wx-transaction/pages/remarkDetail",query:{tradeId:o,ratedUid:a}});r.ap.clkReport("/idleFishWechatMiniProgram.pageSellerHome.wxMini_pageSellerHome_commentdetailClk"),(0,r.WO)(n,{needLogin:!0})}}})}},function(e){e.O(0,[9986,2993],(function(){return"hzz4",e(e.s="hzz4")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-comp/comp-list/personal-rate-list/components/rate-item/index.js'});require("sub-package-comp/comp-list/personal-rate-list/components/rate-item/index.js");$gwx7_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_11 || [];
function gz$gwx7_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'==='],[[6],[[7],[3,'rateList']],[3,'length']],[1,0]]],[[2,'==='],[[6],[[7],[3,'rateFoldList']],[3,'length']],[1,0]]])
Z([[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'>'],[[6],[[7],[3,'rateList']],[3,'length']],[1,0]]],[[2,'>'],[[6],[[7],[3,'rateFoldList']],[3,'length']],[1,0]]])
Z([3,'rate'])
Z([[7],[3,'rateTabList']])
Z([3,'tabName'])
Z([3,'handleRateTabChange'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'rateTabIndex']],[[7],[3,'index']]],[1,'item-group-item item-group-item-active'],[1,'item-group-item']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'tabAttitude']])
Z([[6],[[7],[3,'item']],[3,'tabType']])
Z([3,'rate-clk'])
Z([3,'rate-clk-args'])
Z([3,'rate-exp'])
Z([3,'rate-exp-args'])
Z([[7],[3,'tabSticky']])
Z([[2,'==='],[[7],[3,'rateTabIndex']],[1,0]])
Z([[7],[3,'rateSelectList']])
Z(z[4])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z([[6],[[7],[3,'rateList']],[3,'length']])
Z([3,'rate-list'])
Z([3,'true'])
Z([[7],[3,'rateList']])
Z([3,'index'])
Z([[7],[3,'item']])
Z([[7],[3,'foldRateDesc']])
Z([[7],[3,'rateFoldList']])
Z(z[26])
Z([[7],[3,'foldRateShow']])
Z(z[27])
Z([3,'handleFetchMore'])
Z([[2,'&&'],[[7],[3,'hasMore']],[[2,'||'],[[2,'!'],[[7],[3,'foldRateDesc']]],[[2,'&&'],[[7],[3,'foldRateDesc']],[[7],[3,'foldRateShow']]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_11=true;
var x=['./sub-package-comp/comp-list/personal-rate-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_11_1()
var eXE=_v()
_(r,eXE)
if(_oz(z,0,e,s,gg)){eXE.wxVkey=1
}
var bYE=_v()
_(r,bYE)
if(_oz(z,1,e,s,gg)){bYE.wxVkey=1
var oZE=_n('view')
_rz(z,oZE,'class',2,e,s,gg)
var c4E=_v()
_(oZE,c4E)
var h5E=function(c7E,o6E,o8E,gg){
var a0E=_mz(z,'view',['bindtap',5,'class',1,'data-index',2,'data-tabattitude',3,'data-tabtype',4],[],c7E,o6E,gg)
var tAF=_mz(z,'tracker',['clkArg1',10,'clkArgs',1,'expArg1',2,'expArgs',3],[],c7E,o6E,gg)
_(a0E,tAF)
_(o8E,a0E)
return o8E
}
c4E.wxXCkey=4
_2z(z,3,h5E,e,s,gg,c4E,'item','index','tabName')
var x1E=_v()
_(oZE,x1E)
if(_oz(z,14,e,s,gg)){x1E.wxVkey=1
}
var o2E=_v()
_(oZE,o2E)
if(_oz(z,15,e,s,gg)){o2E.wxVkey=1
var eBF=_v()
_(o2E,eBF)
var bCF=function(xEF,oDF,oFF,gg){
var cHF=_mz(z,'tracker',['clkArg1',18,'clkArgs',1,'expArg1',2,'expArgs',3],[],xEF,oDF,gg)
_(oFF,cHF)
return oFF
}
eBF.wxXCkey=4
_2z(z,16,bCF,e,s,gg,eBF,'item','index','tabName')
}
var f3E=_v()
_(oZE,f3E)
if(_oz(z,22,e,s,gg)){f3E.wxVkey=1
}
var hIF=_mz(z,'view',['enableFlex',-1,'class',23,'scrollY',1],[],e,s,gg)
var cKF=_v()
_(hIF,cKF)
var oLF=function(aNF,lMF,tOF,gg){
var bQF=_n('rate-item')
_rz(z,bQF,'item',27,aNF,lMF,gg)
_(tOF,bQF)
return tOF
}
cKF.wxXCkey=4
_2z(z,25,oLF,e,s,gg,cKF,'item','index','index')
var oJF=_v()
_(hIF,oJF)
if(_oz(z,28,e,s,gg)){oJF.wxVkey=1
}
var oRF=_v()
_(hIF,oRF)
var xSF=function(fUF,oTF,cVF,gg){
var oXF=_v()
_(cVF,oXF)
if(_oz(z,31,fUF,oTF,gg)){oXF.wxVkey=1
var cYF=_n('rate-item')
_rz(z,cYF,'item',32,fUF,oTF,gg)
_(oXF,cYF)
}
oXF.wxXCkey=1
oXF.wxXCkey=3
return cVF
}
oRF.wxXCkey=4
_2z(z,29,xSF,e,s,gg,oRF,'item','index','index')
oJF.wxXCkey=1
_(oZE,hIF)
x1E.wxXCkey=1
o2E.wxXCkey=1
o2E.wxXCkey=3
f3E.wxXCkey=1
_(bYE,oZE)
}
var oZF=_n('appear')
_rz(z,oZF,'bind:appear',33,e,s,gg)
var l1F=_v()
_(oZF,l1F)
if(_oz(z,34,e,s,gg)){l1F.wxVkey=1
var a2F=_n('loading')
_(l1F,a2F)
}
l1F.wxXCkey=1
l1F.wxXCkey=3
_(r,oZF)
eXE.wxXCkey=1
bYE.wxXCkey=1
bYE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_11";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-comp/comp-list/personal-rate-list/index.wxml'] = [$gwx7_XC_11, './sub-package-comp/comp-list/personal-rate-list/index.wxml'];else __wxAppCode__['sub-package-comp/comp-list/personal-rate-list/index.wxml'] = $gwx7_XC_11( './sub-package-comp/comp-list/personal-rate-list/index.wxml' );
	;__wxRoute = "sub-package-comp/comp-list/personal-rate-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-comp/comp-list/personal-rate-list/index.js";define("sub-package-comp/comp-list/personal-rate-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[6986],{"gm/s":function(e,t,a){var r,i=a("BDsD"),o=a("3+UJ"),s=((r={})[1]="11",r[0]="12",r[-1]="13",r);Component({properties:{userId:{type:Number,value:0},tabSticky:{type:Boolean,value:!1},topDistance:{type:Number,value:176},self:{type:Boolean,value:!1},formScene:{type:String,value:""}},data:{rateTabList:[],rateList:[],rateFoldList:[],rateSelectList:[],rateTabIndex:0,rateSelectIndex:-1,reqData:{},hasMore:!0,requesting:!1,pageNumber:1,loading:!0,foldRateDesc:"",foldRateShow:!1},attached:function(){this.fetchData()},methods:{fetchData:function(){var e=this;if(!this.data.requesting){this.setData({requesting:!0});var t=(0,i.pi)({raterType:0,ratedUid:this.properties.userId,rateType:0,foldFlag:0,pageNumber:this.data.pageNumber,rowsPerPage:20},this.data.reqData);(0,o.Up)({api:"mtop.taobao.idle.rate.list",v:"6.0",data:t}).then((function(a){var r=a.data;r.cardList.forEach((function(e){var t,a,r;(null===(a=null===(t=e.cardData)||void 0===t?void 0:t.hostAppendRate)||void 0===a?void 0:a.rateTagList)&&(e.cardData.hostAppendRate.rateTagList=e.cardData.hostAppendRate.rateTagList.map((function(e){return-1!==e.text.indexOf("卖家")?e.type="卖家":e.type="买家",e}))),(null===(r=e.cardData)||void 0===r?void 0:r.rateTagList)&&(e.cardData.rateTagList=e.cardData.rateTagList.map((function(e){return-1!==e.text.indexOf("卖家")?e.type="卖家":e.type="买家",e})))})),r.rateTabDOList&&0!==t.queryCount&&e.setData({rateTabList:r.rateTabDOList.filter((function(e){return e.fixed})),rateSelectList:r.rateTabDOList.filter((function(e){return!e.fixed})).slice(0,8)},(function(){e.data.rateTabList&&e.data.rateTabList.length&&e.trackerReport("exp","/idleFishWechatMiniProgram.pageSellerHome.wxMini_pageSellerHome_comment_dimensionExp"),e.data.rateSelectList&&e.data.rateSelectList.length&&e.trackerReport("exp","/idleFishWechatMiniProgram.pageSellerHome.wxMini_pageSellerHome_comment_labelExp")}));var i={queryCount:0},o=e.data.pageNumber+1;(r.foldRateDesc||e.data.foldRateDesc)&&(i.foldFlag=1,r.foldRateDesc&&(o=1)),t.foldFlag?e.setData({rateFoldList:e.data.rateFoldList.concat(r.cardList),requesting:!1,loading:!1,pageNumber:o,reqData:i,hasMore:r.nextPage,foldRateDesc:r.foldRateDesc?r.foldRateDesc:e.data.foldRateDesc}):e.setData({rateList:e.data.rateList.concat(r.cardList),requesting:!1,loading:!1,pageNumber:o,reqData:i,hasMore:r.nextPage,foldRateDesc:r.foldRateDesc?r.foldRateDesc:e.data.foldRateDesc},(function(){r.foldRateDesc&&e.fetchData()}))})).catch((function(t){e.setData({requesting:!1})}))}},handleFetchMore:function(){this.fetchData()},handleRateTabChange:function(e){var t=this,a=e.currentTarget.dataset,r=a.tabtype,o=(a.tabattitude,a.index);this.trackerReport("clk","/idleFishWechatMiniProgram.pageSellerHome.wxMini_pageSellerHome_comment_dimensionClk"),this.setData({reqData:(0,i.pi)((0,i.pi)({},this.data.reqData),{rateType:r,pageNumber:1,foldFlag:0}),rateTabIndex:o,rateList:[],rateFoldList:[],foldRateDesc:"",loading:!0},(function(){t.fetchData()}))},handleRateSelectChange:function(e){var t=this,a=e.currentTarget.dataset,r=a.tabid,o=a.tabtype,n=a.tabattitude,d=a.index;this.trackerReport("clk","/idleFishWechatMiniProgram.pageSellerHome.wxMini_pageSellerHome_comment_labelClk"),this.data.rateSelectIndex===d?this.setData({rateSelectIndex:-1,reqData:{foldFlag:0,pageNumber:1},rateList:[],rateFoldList:[],pageNumber:1,foldRateDesc:"",loading:!0},(function(){t.fetchData()})):this.setData({rateSelectIndex:d,reqData:(0,i.pi)((0,i.pi)({},this.data.reqData),{rateType:o,extraTag:r+"-"+s[""+n],foldFlag:0,pageNumber:1}),rateList:[],rateFoldList:[],pageNumber:1,foldRateDesc:"",loading:!0},(function(){t.fetchData()}))},handleFoldRateShow:function(){this.setData({foldRateShow:!this.data.foldRateShow})},trackerReport:function(e,t,a){void 0===a&&(a={}),a=(0,i.pi)({type:this.properties.self?0:1,userId:this.properties.userId,formScene:this.properties.formScene},a),"clk"===e&&o.ap.clkReport(t,a),"exp"===e&&o.ap.expReport(t,a),"other"===e&&o.ap.otherReport(t,a)}}})}},function(e){e.O(0,[9986,2993],(function(){return"gm/s",e(e.s="gm/s")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-comp/comp-list/personal-rate-list/index.js'});require("sub-package-comp/comp-list/personal-rate-list/index.js");$gwx7_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_12 || [];
function gz$gwx7_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onVisibleChange'])
Z([3,'bottom'])
Z([3,'wx-sku-select-popup'])
Z([[7],[3,'innerVisible']])
Z([3,'handleSkuSelectAppear'])
Z([[2,'==='],[[7],[3,'hasError']],[1,true]])
Z([3,'handleClose'])
Z([3,'close-icon'])
Z([3,'48'])
Z([3,'https://gw.alicdn.com/imgextra/i2/O1CN01qqQ3SL20enpniMpGc_!!6000000006875-2-tps-72-72.png'])
Z(z[8])
Z([[2,'==='],[[7],[3,'hasError']],[1,false]])
Z([3,'wx-comp-sku-select'])
Z([3,'head-line'])
Z([3,'item-pic'])
Z([3,'144'])
Z([[6],[[7],[3,'voData']],[3,'itemPic']])
Z(z[15])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[8])
Z(z[16])
Z([3,'handleStepperAppear'])
Z([3,'handleBuyAmountChange'])
Z([3,'handleBuyAmountOverLimit'])
Z([[6],[[7],[3,'voData']],[3,'curInventory']])
Z([[6],[[7],[3,'voData']],[3,'curBuyAmount']])
Z([3,'handleBuy'])
Z([3,'buy-btn'])
Z([3,'立即购买'])
Z([3,'vertical'])
Z([3,'40rpx'])
Z([3,'加载中'])
Z([3,'spinner'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_12=true;
var x=['./sub-package-comp/comp-list/sku-select/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_12_1()
var e4F=_mz(z,'t-popup',['bind:visible-change',0,'placement',1,'tClass',1,'visible',2],[],e,s,gg)
var b5F=_n('appear')
_rz(z,b5F,'bind:appear',4,e,s,gg)
var o6F=_v()
_(b5F,o6F)
if(_oz(z,5,e,s,gg)){o6F.wxVkey=1
var x7F=_mz(z,'fish-image',['bind:click',6,'class',1,'height',2,'src',3,'width',4],[],e,s,gg)
_(o6F,x7F)
}
else if(_oz(z,11,e,s,gg)){o6F.wxVkey=2
var o8F=_n('view')
_rz(z,o8F,'class',12,e,s,gg)
var c0F=_n('view')
_rz(z,c0F,'class',13,e,s,gg)
var hAG=_mz(z,'fish-image',['class',14,'height',1,'src',2,'width',3],[],e,s,gg)
_(c0F,hAG)
var oBG=_mz(z,'fish-image',['bind:click',18,'class',1,'height',2,'src',3,'width',4],[],e,s,gg)
_(c0F,oBG)
_(o8F,c0F)
var f9F=_v()
_(o8F,f9F)
if(_oz(z,23,e,s,gg)){f9F.wxVkey=1
var cCG=_mz(z,'stepper',['bind:appear',24,'bind:change',1,'bind:overlimit',2,'max',3,'value',4],[],e,s,gg)
_(f9F,cCG)
}
var oDG=_mz(z,'fish-button',['bind:tap',29,'class',1,'text',2],[],e,s,gg)
_(o8F,oDG)
f9F.wxXCkey=1
f9F.wxXCkey=3
_(o6F,o8F)
}
else{o6F.wxVkey=3
var lEG=_mz(z,'t-loading',['layout',32,'size',1,'text',2,'theme',3],[],e,s,gg)
_(o6F,lEG)
}
o6F.wxXCkey=1
o6F.wxXCkey=3
o6F.wxXCkey=3
o6F.wxXCkey=3
_(e4F,b5F)
_(r,e4F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_12";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-comp/comp-list/sku-select/index.wxml'] = [$gwx7_XC_12, './sub-package-comp/comp-list/sku-select/index.wxml'];else __wxAppCode__['sub-package-comp/comp-list/sku-select/index.wxml'] = $gwx7_XC_12( './sub-package-comp/comp-list/sku-select/index.wxml' );
	;__wxRoute = "sub-package-comp/comp-list/sku-select/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-comp/comp-list/sku-select/index.js";define("sub-package-comp/comp-list/sku-select/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes"),(wx.mor_modules=wx.mor_modules||[]).push([[1632],{hWHw:function(e,t,r){var i=r("BDsD"),a=r("3+UJ"),n="$",o=function(e){var t=0;return Object.keys(e).forEach((function(r){var i=e[r];t+=parseFloat(i.quantity)})),t},u=function(e,t){void 0===e&&(e={}),void 0===t&&(t=[]);var r=t.map((function(e){return null==e?void 0:e.valueId})),i=0,a=0;return Object.keys(e).forEach((function(t){if(c(t,r)){var n=e[t],o=parseFloat(n.priceInCent)/100;i&&a?(i=Math.min(o,i),a=Math.max(o,a)):(i=o,a=o)}})),i===a?"¥"+i.toFixed(2):"¥"+i.toFixed(2)+"-"+a.toFixed(2)},l=function(e,t){void 0===e&&(e={}),void 0===t&&(t=[]);var r=t.map((function(e){return null==e?void 0:e.valueId})),i=0;return Object.keys(e).forEach((function(t){if(c(t,r)){var a=e[t];i+=parseFloat(a.quantity)}})),i},c=function(e,t){var r=null==e?void 0:e.split(n),i=!0;return null==t||t.forEach((function(e,t){i&&e&&e!==r[t]&&(i=!1)})),i},s=function(e,t){void 0===e&&(e=[]);var r=[];return e.forEach((function(e){t.find((function(t){return(null==t?void 0:t.propertyId)===e.propertyId}))||r.push(e.propertyText)})),r.length?"请选择 "+r.join("、"):"已选 "+t.map((function(e){return'"'+e.valueText+'"'})).join("、")},d=function(e,t){var r=e.skuList,a=void 0===r?[]:r,o=e.skuMap,c=void 0===o?{}:o,d=(0,i.ev)([],a,!0),v=t.map((function(e){return null==e?void 0:e.valueId})),f=[],h=[];Object.keys(c).forEach((function(e){if(function(e,t){var r=null==e?void 0:e.split(n),i=!1;return null==t||t.forEach((function(e,t){!i&&e&&e===r[t]&&(i=!0)})),i}(e,v)){f.push(e);var t=c[e];parseFloat(t.quantity)>0&&h.push(e)}}));var y=p(f,h);return d.forEach((function(e,r){var i=t[r];e.valueList.forEach((function(e){e.selected=e.valueId===(null==i?void 0:i.valueId),e.disabled=e.alwaysDisabled||y.includes(e.valueId)}))})),(0,i.pi)((0,i.pi)({},e),{priceText:u(c,t),selectText:s(a,t),skuList:d,curBuyAmount:1,curInventory:l(c,t)})},p=function(e,t){var r={};null==t||t.forEach((function(e){e.split(n).forEach((function(e){r[e]||(r[e]=!0)}))}));var i=[];return null==e||e.forEach((function(e){e.split(n).forEach((function(e){r[e]||i.push(e)}))})),i},v=function(e){return void 0===e&&(e=[]),e.map((function(e){return e.propertyText+":"+e.valueText})).join("|")};Component({properties:{visible:{type:Boolean,value:!1},itemId:{type:String,value:""},isRedirect:{type:Boolean,value:!1}},data:{innerVisible:!1,hasFetch:!1,hasError:null,curSelectedValueItem:[],voData:{itemPic:"",priceText:"",selectText:"",skuList:[],skuMap:{},curBuyAmount:1,curInventory:1}},observers:{visible:function(e){this.setData({innerVisible:e}),e&&!this.data.hasFetch&&this.fetchSkuData()},innerVisible:function(e){e||this.triggerEvent("close")}},methods:{fetchSkuData:function(){var e=this;(0,a.Up)({api:"mtop.taobao.idle.item.info",v:"2.0",data:{itemId:this.properties.itemId,includeSku:!0}}).then((function(t){var r,a=(0,i.pi)((0,i.pi)({},e.data.voData),function(e,t){void 0===t&&(t=[]);var r=function(e){var t,r={};return null===(t=e.idleItemPromotionSkuList)||void 0===t||t.forEach((function(e){var t,i=null===(t=e.propertyList)||void 0===t?void 0:t.map((function(e){return e.valueId})).join(n);r[i]=e})),r}(e),i=function(e,t){var r,i=[],a=null!==(r=e.idleItemPromotionSkuList)&&void 0!==r?r:[],n={},o={},u={};return a.forEach((function(e){var t;(null!==(t=e.propertyList)&&void 0!==t?t:[]).forEach((function(t){var r,a=""+t.propertyId,l=""+t.valueId,c=n[a];if(c){if(!o[l]){var s={valueId:l,valueText:t.valueText,valueSortOrder:t.valueSortOrder,disabled:!1,selected:!1,propertyId:a,propertyText:t.propertyText};o[l]=s,c.valueList.push(s)}}else{var d={valueId:l,valueText:t.valueText,valueSortOrder:t.valueSortOrder,propertyId:a,propertyText:t.propertyText,disabled:!1,selected:!1},p={propertyId:a,propertyText:t.propertyText,propertySortOrder:t.propertySortOrder,valueList:[d]};n[a]=p,o[l]=d,i.push(p)}var v=null!==(r=u[l])&&void 0!==r?r:0;u[l]=v?v+parseFloat(e.quantity):parseFloat(e.quantity)}))})),i.sort((function(e,t){return parseFloat(e.propertySortOrder)-parseFloat(t.propertySortOrder)})),i.forEach((function(e){e.valueList.sort((function(e,t){return parseFloat(e.valueSortOrder)-parseFloat(t.valueSortOrder)}))})),i.forEach((function(e){e.valueList.forEach((function(e){var t=u[e.valueId]<=0;e.disabled=t,e.alwaysDisabled=t}))})),i}(e);return{itemPic:e.absoluteMajorPicture,priceText:u(r,t),selectText:s(i,t),curInventory:o(r),skuList:i,skuMap:r}}(null!==(r=null==t?void 0:t.data)&&void 0!==r?r:{}));e.setData({voData:a,hasFetch:!0,hasError:!1})}),(function(){e.setData({hasError:!0})}))},onVisibleChange:function(e){var t;this.setData({innerVisible:null===(t=e.detail)||void 0===t?void 0:t.visible})},handleClose:function(){this.setData({innerVisible:!1})},handleBuyAmountChange:function(e){var t,r=null!==(t=e.detail)&&void 0!==t?t:{},n=r.value,o=r.type;this.setData({voData:(0,i.pi)((0,i.pi)({},this.data.voData),{curBuyAmount:n})}),a.ap.clkReport("/idleFishWechatMiniProgram.Page_xySkuSelect.Page_xySkuSelect_Button_counter",{type:o})},handleSkuSelect:function(e){var t=(e.currentTarget||{}).dataset||{},r=t.item,n=t.index;if(!r.disabled){var o=(0,i.ev)([],this.data.curSelectedValueItem,!0);o[n]=r.selected?null:r;var u=d(this.data.voData,o);this.setData({curSelectedValueItem:o,voData:u}),a.ap.clkReport("/idleFishWechatMiniProgram.Page_xySkuSelect.Page_xySkuSelect_Button_Sku",{item_id:this.properties.itemId})}},handleBuy:function(){var e=function(e,t,r){var i=null!=t?t:{},o=i.skuList,u=i.skuMap,l=void 0===u?{}:u,c=r.filter(Boolean),s=o.length;if(c.length===s){var d=l[r.map((function(e){return e.valueId})).join(n)];return d?{itemId:e,buyQuantity:t.curBuyAmount+"",inventory:t.curInventory+"",skuId:d.skuId,skuInfo:v(r)}:((0,a.CF)("购买失败"),null)}var p=[],f=c.map((function(e){return null==e?void 0:e.propertyId}));return o.forEach((function(e){f.includes(e.propertyId)||p.push(e.propertyText)})),(0,a.CF)("请选择 "+p.join(",")),null}(this.properties.itemId,this.data.voData,this.data.curSelectedValueItem);a.ap.clkReport("/idleFishWechatMiniProgram.Page_xySkuSelect.Page_xySkuSelect_Button_Confirm",{item_id:this.properties.itemId}),e&&(0,a.BZ)(e,this.properties.isRedirect)},handleStepperAppear:function(){a.ap.expReport("/idleFishWechatMiniProgram.Page_xySkuSelect.Page_xySkuSelect_counter")},handleSkuSelectAppear:function(){a.ap.expReport("/idleFishWechatMiniProgram.Page_xySkuSelect.Page_xySkuSelect",{item_id:this.properties.itemId})},handleBuyAmountOverLimit:function(e){var t;"plus"===(null===(t=e.detail)||void 0===t?void 0:t.type)&&(0,a.CF)("已超出商品库存上限啦")}}})}},function(e){e.O(0,[9986,2993],(function(){return"hWHw",e(e.s="hWHw")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-comp/comp-list/sku-select/index.js'});require("sub-package-comp/comp-list/sku-select/index.js");$gwx7_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_13 || [];
function gz$gwx7_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_13=true;
var x=['./sub-package-comp/pages/placeholder/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_13_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_13";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-comp/pages/placeholder/index.wxml'] = [$gwx7_XC_13, './sub-package-comp/pages/placeholder/index.wxml'];else __wxAppCode__['sub-package-comp/pages/placeholder/index.wxml'] = $gwx7_XC_13( './sub-package-comp/pages/placeholder/index.wxml' );
	;__wxRoute = "sub-package-comp/pages/placeholder/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-comp/pages/placeholder/index.js";define("sub-package-comp/pages/placeholder/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[285],{jbvb:function(){Page({onLoad:function(){wx.reLaunch({url:"/pages/home/index"})}})}},function(o){o(o.s="jbvb")}]);
},{isPage:true,isComponent:true,currentFile:'sub-package-comp/pages/placeholder/index.js'});require("sub-package-comp/pages/placeholder/index.js");