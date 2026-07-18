var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/playyard/activity-rules/index.json'] = {"navigationBarTitleText":"活动规则","usingComponents":{"exception":"../../../components/exception/index"}};
		__wxAppCode__['pages/playyard/component/coupon-item/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/playyard/component/share/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/playyard/component/toast/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/playyard/coupon/group.json'] = {"navigationStyle":"custom","enablePullDownRefresh":false,"usingComponents":{"exception":"../../../components/exception/index","custom-navigation":"../../../components/navigation/index","loading":"../../../components/loading/index","toast":"../component/toast/_index","bottomModal":"../../../components/bottomModal/index","dialog":"../../../components/dialog/_index"}};
		__wxAppCode__['pages/playyard/my-activity/index.json'] = {"navigationBarTitleText":"我的活动","usingComponents":{"coupon-item":"../component/coupon-item/_index","exception":"../../../components/exception/index","bottomModal":"../../../components/bottomModal/index"}};
		__wxAppCode__['pages/playyard/my-activity/share.json'] = {"navigationBarTitleText":"分享活动","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","usingComponents":{"dialog":"../../../components/dialog/_index"}};
		__wxAppCode__['pages/playyard/pay/wxpay.json'] = {"navigationBarTitleText":"支付订单","enablePullDownRefresh":true,"usingComponents":{}};
		__wxAppCode__['pages/playyard/share/index.json'] = {"navigationBarTitleText":"","navigationStyle":"custom","usingComponents":{"exception":"../../../components/exception/index","dialog":"../../../components/dialog/_index","custom-navigation":"../../../components/navigation/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/playyard/activity-rules/index.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/playyard/coupon/group.wxml"]=["./footer.wxml","./pages/playyard/component/project-select/_index.wxml",];__WXML_DEP__["./pages/playyard/my-activity/index.wxml"]=["./footer.wxml","./pages/playyard/component/project-select/_index.wxml",];__WXML_DEP__["./pages/playyard/my-activity/share.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/playyard/pay/wxpay.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/playyard/share/index.wxml"]=["./footer.wxml",];var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51 || [];
function gz$gwx51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_1)return __WXML_GLOBAL__.ops_cached.$gwx51_1
__WXML_GLOBAL__.ops_cached.$gwx51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'project-select'])
Z([3,'project-select-modal'])
Z([3,'body'])
Z([3,'hideProjectModal'])
Z([3,'doNothing'])
Z([3,'scroll-view-stats'])
Z(z[4])
Z([3,'project-content'])
Z([3,'title-container'])
Z([3,'title'])
Z([a,[[7],[3,'ipName']]])
Z(z[3])
Z([3,'close-modal'])
Z([[7],[3,'closeModalIcon']])
Z([3,'list'])
Z([3,'true'])
Z([3,'max-height: 1094rpx;min-height:468rpx'])
Z([[7],[3,'projectList']])
Z([3,'index'])
Z([3,'clickListBuyTicket'])
Z([3,'project-item'])
Z([[6],[[7],[3,'item']],[3,'projectId']])
Z([[6],[[7],[3,'item']],[3,'redirectUrl']])
Z([3,'info'])
Z([3,'name overflow'])
Z([a,[[6],[[7],[3,'item']],[3,'projectName']]])
Z([3,'address overflow'])
Z([a,[[6],[[7],[3,'item']],[3,'cityName']],[3,'\x26nbsp;']])
Z([a,[[6],[[7],[3,'item']],[3,'shopAddress']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'startTime']],[[6],[[7],[3,'item']],[3,'endTime']]])
Z([3,'time'])
Z([a,[[6],[[7],[3,'item']],[3,'startTime']]])
Z([3,'\x26nbsp;-\x26nbsp;'])
Z([a,[[6],[[7],[3,'item']],[3,'endTime']]])
Z(z[19])
Z([3,'btn-ticket'])
Z(z[21])
Z(z[22])
Z([3,'购票'])
})(__WXML_GLOBAL__.ops_cached.$gwx51_1);return __WXML_GLOBAL__.ops_cached.$gwx51_1
}
function gz$gwx51_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_2)return __WXML_GLOBAL__.ops_cached.$gwx51_2
__WXML_GLOBAL__.ops_cached.$gwx51_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'team-item'])
Z([3,'goToChatRoom'])
Z([3,'team-item scroll-view-stats'])
Z([[6],[[7],[3,'teamDetail']],[3,'groupChatId']])
Z([[6],[[7],[3,'teamDetail']],[3,'ipId']])
Z([[6],[[7],[3,'teamDetail']],[3,'groupChatStatus']])
Z([[6],[[7],[3,'teamDetail']],[3,'teamId']])
Z([3,'b_movie_d8t50530_mc'])
Z([[8],'custom',[[8],'yb_activity_id',[[6],[[7],[3,'teamDetail']],[3,'teamId']]]])
Z([3,'b_movie_ehk3qffm_mv'])
Z(z[8])
Z([3,'ip'])
Z([3,'ip-name'])
Z([a,[[6],[[7],[3,'teamDetail']],[3,'ipName']]])
Z([3,'ip-intro'])
Z([3,'intro-icon'])
Z([[6],[[7],[3,'icons']],[3,'timeIcon']])
Z([3,'intro-text'])
Z([a,[[6],[[7],[3,'teamDetail']],[3,'activityTime']]])
Z(z[14])
Z(z[15])
Z([[6],[[7],[3,'icons']],[3,'locationIcon']])
Z(z[17])
Z([a,[[6],[[7],[3,'teamDetail']],[3,'activityPlace']]])
Z([[2,'==='],[[6],[[7],[3,'teamDetail']],[3,'groupChatStatus']],[1,0]])
Z([3,'ip-intro last-intro'])
Z([3,'intro-icon notice'])
Z([[6],[[7],[3,'icons']],[3,'noticeIcon']])
Z(z[17])
Z([a,[[6],[[7],[3,'teamDetail']],[3,'demand']]])
Z(z[24])
Z([3,'status'])
Z([[2,'=='],[[6],[[7],[3,'teamDetail']],[3,'status']],[1,0]])
Z([3,'red-circle status-icon'])
Z([a,[3,'status-desc '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'teamDetail']],[3,'status']],[1,1]],[1,'end'],[1,'']]])
Z([a,[[6],[[7],[3,'teamDetail']],[3,'statusDesc']]])
Z(z[24])
Z([3,'team-item-footer'])
Z([3,'footer-left'])
Z([3,'member'])
Z(z[39])
Z([[6],[[7],[3,'teamDetail']],[3,'memberList']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([3,'member-img'])
Z([[2,'||'],[[6],[[7],[3,'member']],[3,'avatar']],[[6],[[7],[3,'icons']],[3,'defaultAvatar']]])
Z([a,[3,'member-num '],[[2,'?:'],[[6],[[6],[[7],[3,'teamDetail']],[3,'memberList']],[3,'length']],[1,''],[1,'nobody']]])
Z([a,[[6],[[7],[3,'teamDetail']],[3,'memberNum']],[3,'人']])
Z([3,'end-time'])
Z([a,[3,'邀约截止时间\x26nbsp;'],[[6],[[7],[3,'teamDetail']],[3,'endTime']]])
Z([3,'invite'])
Z([3,'team-item-btn invite scroll-view-stats'])
Z(z[5])
Z([[7],[3,'teamDetail']])
Z([3,'b_movie_6x1qbboc_mc'])
Z(z[8])
Z([3,'b_movie_6x1qbboc_mv'])
Z([[2,'+'],[[2,'+'],[1,'mine-item-invite-'],[[6],[[7],[3,'teamDetail']],[3,'teamId']]],[[7],[3,'index']]])
Z([3,'邀请'])
Z(z[1])
Z([3,'team-item-btn chat scroll-view-stats'])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z([3,'b_movie_d8t50530_mv'])
Z([[2,'+'],[[2,'+'],[1,'mine-item-chat-'],[[6],[[7],[3,'teamDetail']],[3,'teamId']]],[[7],[3,'index']]])
Z([3,'聊天'])
Z([[2,'&&'],[[6],[[7],[3,'teamDetail']],[3,'unRead']],[[2,'=='],[[6],[[7],[3,'teamDetail']],[3,'groupChatStatus']],[1,0]]])
Z([3,'red-circle msg'])
Z(z[37])
Z([3,'group-status-desc'])
Z([a,[[6],[[7],[3,'teamDetail']],[3,'groupChatStatusDesc']]])
Z([3,'deleteTeam'])
Z([3,'team-item-btn scroll-view-stats'])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z([3,'b_movie_3gdeauhr_mc'])
Z(z[8])
Z([3,'b_movie_3gdeauhr_mv'])
Z([[2,'+'],[[2,'+'],[1,'mine-item-delete-'],[[6],[[7],[3,'teamDetail']],[3,'teamId']]],[[7],[3,'index']]])
Z([3,'删除'])
})(__WXML_GLOBAL__.ops_cached.$gwx51_2);return __WXML_GLOBAL__.ops_cached.$gwx51_2
}
__WXML_GLOBAL__.ops_set.$gwx51=z;
__WXML_GLOBAL__.ops_init.$gwx51=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/playyard/component/project-select/_index.wxml','./pages/playyard/component/team-item/_index.wxml'];d_[x[0]]={}
d_[x[0]]["project-select"]=function(e,s,r,gg){
var z=gz$gwx51_1()
var b=x[0]+':project-select'
r.wxVkey=b
gg.f=$gdc(f_["./pages/playyard/component/project-select/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('bottomModal')
_rz(z,oB,'id',1,e,s,gg)
var xC=_n('view')
_rz(z,xC,'slot',2,e,s,gg)
var oD=_mz(z,'view',['catchtap',3,'catchtouchmove',1,'class',2],[],e,s,gg)
var fE=_mz(z,'view',['catchtap',6,'class',1],[],e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',8,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',9,e,s,gg)
var oH=_oz(z,10,e,s,gg)
_(hG,oH)
_(cF,hG)
var cI=_mz(z,'image',['catchtap',11,'class',1,'src',2],[],e,s,gg)
_(cF,cI)
_(fE,cF)
var oJ=_mz(z,'scroll-view',['class',14,'scrollY',1,'style',2],[],e,s,gg)
var lK=_v()
_(oJ,lK)
var aL=function(eN,tM,bO,gg){
var xQ=_mz(z,'view',['catchtap',19,'class',1,'data-projectId',2,'data-redirectUrl',3],[],eN,tM,gg)
var oR=_n('view')
_rz(z,oR,'class',23,eN,tM,gg)
var cT=_n('view')
_rz(z,cT,'class',24,eN,tM,gg)
var hU=_oz(z,25,eN,tM,gg)
_(cT,hU)
_(oR,cT)
var oV=_n('view')
_rz(z,oV,'class',26,eN,tM,gg)
var cW=_n('text')
cW.attr['decode']=true
var oX=_oz(z,27,eN,tM,gg)
_(cW,oX)
_(oV,cW)
var lY=_n('text')
var aZ=_oz(z,28,eN,tM,gg)
_(lY,aZ)
_(oV,lY)
_(oR,oV)
var fS=_v()
_(oR,fS)
if(_oz(z,29,eN,tM,gg)){fS.wxVkey=1
var t1=_n('view')
_rz(z,t1,'class',30,eN,tM,gg)
var e2=_n('text')
var b3=_oz(z,31,eN,tM,gg)
_(e2,b3)
_(t1,e2)
var o4=_n('text')
o4.attr['decode']=true
var x5=_oz(z,32,eN,tM,gg)
_(o4,x5)
_(t1,o4)
var o6=_n('text')
var f7=_oz(z,33,eN,tM,gg)
_(o6,f7)
_(t1,o6)
_(fS,t1)
}
fS.wxXCkey=1
_(xQ,oR)
var c8=_mz(z,'button',['catchtap',34,'class',1,'data-projectId',2,'data-redirectUrl',3],[],eN,tM,gg)
var h9=_oz(z,38,eN,tM,gg)
_(c8,h9)
_(xQ,c8)
_(bO,xQ)
return bO
}
lK.wxXCkey=2
_2z(z,17,aL,e,s,gg,lK,'item','index','index')
_(fE,oJ)
_(oD,fE)
_(xC,oD)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx51_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["team-item"]=function(e,s,r,gg){
var z=gz$gwx51_2()
var b=x[1]+':team-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/playyard/component/team-item/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',1,'class',1,'data-groupchatid',2,'data-ipid',3,'data-status',4,'data-teamid',5,'data-val_bid',6,'data-val_lab',7,'data-view_bid',8,'data-view_lab',9],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',11,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',12,e,s,gg)
var oH=_oz(z,13,e,s,gg)
_(hG,oH)
_(oD,hG)
var cI=_n('view')
_rz(z,cI,'class',14,e,s,gg)
var oJ=_mz(z,'image',['class',15,'src',1],[],e,s,gg)
_(cI,oJ)
var lK=_n('view')
_rz(z,lK,'class',17,e,s,gg)
var aL=_oz(z,18,e,s,gg)
_(lK,aL)
_(cI,lK)
_(oD,cI)
var tM=_n('view')
_rz(z,tM,'class',19,e,s,gg)
var eN=_mz(z,'image',['class',20,'src',1],[],e,s,gg)
_(tM,eN)
var bO=_n('view')
_rz(z,bO,'class',22,e,s,gg)
var oP=_oz(z,23,e,s,gg)
_(bO,oP)
_(tM,bO)
_(oD,tM)
var fE=_v()
_(oD,fE)
if(_oz(z,24,e,s,gg)){fE.wxVkey=1
var xQ=_n('view')
_rz(z,xQ,'class',25,e,s,gg)
var oR=_mz(z,'image',['class',26,'src',1],[],e,s,gg)
_(xQ,oR)
var fS=_n('view')
_rz(z,fS,'class',28,e,s,gg)
var cT=_oz(z,29,e,s,gg)
_(fS,cT)
_(xQ,fS)
_(fE,xQ)
}
var cF=_v()
_(oD,cF)
if(_oz(z,30,e,s,gg)){cF.wxVkey=1
var hU=_n('view')
_rz(z,hU,'class',31,e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,32,e,s,gg)){oV.wxVkey=1
var cW=_n('view')
_rz(z,cW,'class',33,e,s,gg)
_(oV,cW)
}
var oX=_n('text')
_rz(z,oX,'class',34,e,s,gg)
var lY=_oz(z,35,e,s,gg)
_(oX,lY)
_(hU,oX)
oV.wxXCkey=1
_(cF,hU)
}
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,36,e,s,gg)){xC.wxVkey=1
var aZ=_n('view')
_rz(z,aZ,'class',37,e,s,gg)
var t1=_n('view')
_rz(z,t1,'class',38,e,s,gg)
var e2=_n('view')
_rz(z,e2,'class',39,e,s,gg)
var b3=_v()
_(e2,b3)
var o4=function(o6,x5,f7,gg){
var h9=_v()
_(f7,h9)
if(_oz(z,43,o6,x5,gg)){h9.wxVkey=1
var o0=_mz(z,'image',['class',44,'src',1],[],o6,x5,gg)
_(h9,o0)
}
h9.wxXCkey=1
return f7
}
b3.wxXCkey=2
_2z(z,41,o4,e,s,gg,b3,'member','index','index')
var cAB=_n('text')
_rz(z,cAB,'class',46,e,s,gg)
var oBB=_oz(z,47,e,s,gg)
_(cAB,oBB)
_(e2,cAB)
_(t1,e2)
var lCB=_mz(z,'text',['decode',-1,'class',48],[],e,s,gg)
var aDB=_oz(z,49,e,s,gg)
_(lCB,aDB)
_(t1,lCB)
_(aZ,t1)
var tEB=_n('view')
var eFB=_mz(z,'view',['data-no_repeat_view',-1,'catchtap',50,'class',1,'data-status',2,'data-teamDetail',3,'data-val_bid',4,'data-val_lab',5,'data-view_bid',6,'data-view_key',7],[],e,s,gg)
var bGB=_oz(z,58,e,s,gg)
_(eFB,bGB)
_(tEB,eFB)
var oHB=_mz(z,'view',['data-no_repeat_view',-1,'catchtap',59,'class',1,'data-groupchatid',2,'data-ipid',3,'data-status',4,'data-teamid',5,'data-val_bid',6,'data-val_lab',7,'data-view_bid',8,'data-view_key',9],[],e,s,gg)
var oJB=_oz(z,69,e,s,gg)
_(oHB,oJB)
var xIB=_v()
_(oHB,xIB)
if(_oz(z,70,e,s,gg)){xIB.wxVkey=1
var fKB=_n('view')
_rz(z,fKB,'class',71,e,s,gg)
_(xIB,fKB)
}
xIB.wxXCkey=1
_(tEB,oHB)
_(aZ,tEB)
_(xC,aZ)
}
else{xC.wxVkey=2
var cLB=_n('view')
_rz(z,cLB,'class',72,e,s,gg)
var hMB=_n('view')
_rz(z,hMB,'class',73,e,s,gg)
var oNB=_oz(z,74,e,s,gg)
_(hMB,oNB)
_(cLB,hMB)
var cOB=_mz(z,'view',['data-no_repeat_view',-1,'catchtap',75,'class',1,'data-groupchatid',2,'data-ipid',3,'data-status',4,'data-teamid',5,'data-val_bid',6,'data-val_lab',7,'data-view_bid',8,'data-view_key',9],[],e,s,gg)
var oPB=_oz(z,85,e,s,gg)
_(cOB,oPB)
_(cLB,cOB)
_(xC,cLB)
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx51_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/playyard/component/project-select/_index.wxml'] = [$gwx51, './pages/playyard/component/project-select/_index.wxml'];else __wxAppCode__['pages/playyard/component/project-select/_index.wxml'] = $gwx51( './pages/playyard/component/project-select/_index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/playyard/component/team-item/_index.wxml'] = [$gwx51, './pages/playyard/component/team-item/_index.wxml'];else __wxAppCode__['pages/playyard/component/team-item/_index.wxml'] = $gwx51( './pages/playyard/component/team-item/_index.wxml' );
	;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/playyard/component/project-select/_index.wxss'))__COMMON_STYLESHEETS__['./pages/playyard/component/project-select/_index.wxss']=[".",[1],"project-content{background:#f5f5f5;border-radius:",[0,32]," ",[0,32]," 0 0;max-height:",[0,1094],";overflow-y:scroll}\n.",[1],"project-content .",[1],"title-container{background:#fff;border-radius:",[0,32]," ",[0,32]," 0 0;display:-webkit-flex;display:flex;height:",[0,108],";-webkit-justify-content:center;justify-content:center;line-height:",[0,108],";position:relative;text-align:center;width:100%}\n.",[1],"project-content .",[1],"title-container .",[1],"title{color:#333;font-family:PingFangSC-Medium;font-size:",[0,34],";font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,500],"}\n.",[1],"project-content .",[1],"title-container .",[1],"close-modal{cursor:pointer;height:",[0,32],";position:absolute;right:",[0,28],";top:",[0,40],";width:",[0,32],"}\n.",[1],"project-content .",[1],"list{box-sizing:border-box;margin-bottom:calc(env(safe-area-inset-bottom) - ",[0,30],");max-height:",[0,984],";min-height:",[0,468],";padding-left:",[0,30],";padding-right:",[0,30],"}\n.",[1],"project-content .",[1],"list .",[1],"project-item:first-child{margin-top:",[0,30],"}\n.",[1],"project-content .",[1],"list .",[1],"project-item{-webkit-align-items:center;align-items:center;background:#fff;border-radius:",[0,32],";box-sizing:border-box;display:-webkit-flex;display:flex;letter-spacing:0;margin-bottom:",[0,30],";padding:",[0,30],";position:relative}\n.",[1],"project-content .",[1],"list .",[1],"project-item .",[1],"name{color:#1d0826;font-family:PingFangSC-Medium;font-size:",[0,34],";font-weight:500;margin-bottom:",[0,16],";width:",[0,470],"}\n.",[1],"project-content .",[1],"list .",[1],"project-item .",[1],"address,.",[1],"project-content .",[1],"list .",[1],"project-item .",[1],"time{color:#1d0826;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;line-height:",[0,36],";max-width:",[0,470],"}\n.",[1],"project-content .",[1],"list .",[1],"project-item .",[1],"btn-ticket{-webkit-align-items:center;align-items:center;background:#000!important;border-radius:",[0,38],";color:#fff;display:-webkit-inline-flex;display:inline-flex;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;height:",[0,68],";-webkit-justify-content:center;justify-content:center;line-height:",[0,68],";width:",[0,140],"}\n.",[1],"project-content .",[1],"list .",[1],"project-item .",[1],"overflow{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"project-content .",[1],"list .",[1],"project-item:last-child{margin-bottom:",[0,142],"}\n",];
var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead(["[is\x3d\x22components/double-feed/index\x22]{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column}\n[is\x3d\x22pages/show/list/component/tab/index\x22]{box-sizing:border-box;-webkit-flex-shrink:0;flex-shrink:0;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/playyard/app.wxss"})();;__wxAppCode__['pages/playyard/component/project-select/_index.wxss'] = setCssToHead([[2,"./pages/playyard/component/project-select/_index.wxss"]],undefined,{path:"./pages/playyard/component/project-select/_index.wxss"});__wxAppCode__['pages/playyard/component/team-item/_index.wxss'] = setCssToHead([".",[1],"team-item{background-image:linear-gradient(135deg,#fff7fb,#f3f6ff);border:0 solid #e8e8e8;border-radius:",[0,32],";box-shadow:0 ",[0,2]," ",[0,12]," 0 rgba(0,0,0,.1);letter-spacing:0;margin:",[0,30]," ",[0,30]," 0}\n.",[1],"team-item .",[1],"red-circle{background-color:#f34;border-radius:50%;height:",[0,12],";width:",[0,12],"}\n.",[1],"team-item .",[1],"ip{background:#fff;border-radius:",[0,32],";letter-spacing:0;padding:",[0,30],";position:relative}\n.",[1],"team-item .",[1],"ip-name{color:#1d0826;font-family:PingFangSC-Medium;font-size:",[0,34],";font-weight:500;line-height:",[0,48],";margin-bottom:",[0,20],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,520],"}\n.",[1],"team-item .",[1],"ip-intro{-webkit-align-items:center;align-items:center;color:#1d0826;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;margin-bottom:",[0,8],";opacity:.7}\n.",[1],"team-item .",[1],"ip-intro .",[1],"intro-icon{height:",[0,24],";margin-right:",[0,8],";width:",[0,24],"}\n.",[1],"team-item .",[1],"ip-intro .",[1],"notice{margin-left:",[0,3],";margin-right:",[0,5],"}\n.",[1],"team-item .",[1],"ip-intro .",[1],"intro-text{line-height:",[0,36],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,600],"}\n.",[1],"team-item .",[1],"ip .",[1],"last-intro{margin-bottom:0}\n.",[1],"team-item .",[1],"ip .",[1],"status{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;position:absolute;right:",[0,30],";top:",[0,30],"}\n.",[1],"team-item .",[1],"ip .",[1],"status-icon{margin-right:",[0,10],"}\n.",[1],"team-item .",[1],"ip .",[1],"status-desc{color:#f34;font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;letter-spacing:0}\n.",[1],"team-item .",[1],"ip .",[1],"status-desc.",[1],"end{color:#1d0826;opacity:.4}\n.",[1],"team-item-btn{border:",[0,2]," solid #000;border-radius:",[0,34],";box-sizing:border-box;display:-webkit-inline-flex;display:inline-flex;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;height:",[0,68],";-webkit-justify-content:center;justify-content:center;line-height:",[0,68],";margin-left:",[0,20],";text-align:center;width:",[0,130],"}\n.",[1],"team-item-btn,.",[1],"team-item-footer{-webkit-align-items:center;align-items:center}\n.",[1],"team-item-footer{display:-webkit-flex;display:flex;-webkit-flex-wrap:nowrap;flex-wrap:nowrap;-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,30]," ",[0,24],"}\n.",[1],"team-item-footer .",[1],"footer-left{overflow:hidden}\n.",[1],"team-item-footer .",[1],"footer-left .",[1],"member{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,48],";margin-bottom:",[0,10],";position:relative}\n.",[1],"team-item-footer .",[1],"footer-left .",[1],"member-img{border:",[0,2]," solid #fff;border-radius:50%;height:",[0,48],";margin-left:",[0,-10],";width:",[0,48],"}\n.",[1],"team-item-footer .",[1],"footer-left .",[1],"member-img:nth-child(1){margin-left:0}\n.",[1],"team-item-footer .",[1],"footer-left .",[1],"member .",[1],"member-num{color:#1d0826;font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;margin-left:",[0,16],"}\n.",[1],"team-item-footer .",[1],"footer-left .",[1],"member .",[1],"nobody{margin-left:0}\n.",[1],"team-item-footer .",[1],"footer-left .",[1],"end-time{color:#1d0826;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400;line-height:",[0,32],";opacity:.7}\n.",[1],"team-item-footer .",[1],"group-status-desc{color:rgba(29,8,38,.7);font-size:",[0,26],"}\n.",[1],"team-item-footer .",[1],"invite{box-sizing:border-box;color:#1d0826!important}\n.",[1],"team-item-footer .",[1],"chat{background-color:#000;color:#fff;position:relative}\n.",[1],"team-item-footer .",[1],"msg{height:",[0,20],";position:absolute;right:",[0,-4],";top:",[0,-4],";width:",[0,20],"}\n.",[1],"team-item:last-child{margin-bottom:",[0,72],"}\n",],undefined,{path:"./pages/playyard/component/team-item/_index.wxss"});;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/playyard/');$gwx51_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51_XC_0 || [];
function gz$gwx51_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx51_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx51_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'fetchRulesData'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[2])
Z([3,'activity-rules'])
Z([[7],[3,'rules']])
Z([3,'rule-desc'])
Z([a,[[7],[3,'item']]])
})(__WXML_GLOBAL__.ops_cached.$gwx51_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx51_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx51_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx51_XC_0=true;
var x=['./pages/playyard/activity-rules/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx51_XC_0_1()
var oD=e_[x[0]].j
var fE=_mz(z,'exception',['bindrefresh',0,'errMsg',1,'type',1,'visible',2],[],e,s,gg)
_(r,fE)
var cF=_n('view')
_rz(z,cF,'class',4,e,s,gg)
var hG=_v()
_(cF,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_n('view')
_rz(z,tM,'class',6,oJ,cI,gg)
var eN=_oz(z,7,oJ,cI,gg)
_(tM,eN)
_(lK,tM)
return lK
}
hG.wxXCkey=2
_2z(z,5,oH,e,s,gg,hG,'item','index','')
_(r,cF)
_ic(x[1],e_,x[0],e,s,r,gg);
oD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx51_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/playyard/activity-rules/index.wxml'] = [$gwx51_XC_0, './pages/playyard/activity-rules/index.wxml'];else __wxAppCode__['pages/playyard/activity-rules/index.wxml'] = $gwx51_XC_0( './pages/playyard/activity-rules/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/playyard/activity-rules/index.wxss'] = setCssToHead([".",[1],"activity-rules{padding:",[0,28]," ",[0,40]," ",[0,40],"}\n.",[1],"activity-rules .",[1],"rule-desc{color:#000;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,44],";margin-top:",[0,20],";opacity:.75}\n",],undefined,{path:"./pages/playyard/activity-rules/index.wxss"});
}$gwx51_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51_XC_1 || [];
function gz$gwx51_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx51_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx51_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'gotoActivityDetail'])
Z([3,'coupon-item scroll-view-stats'])
Z([3,'b_movie_mfaota6j_mc'])
Z([[8],'custom',[[9],[[8],'yb_activity_id',[[6],[[7],[3,'couponInfo']],[3,'activityId']]],[[8],'tag_id',[[6],[[6],[[7],[3,'ACTIVITY_STATUS_DESC']],[[6],[[7],[3,'couponInfo']],[3,'activityStatus']]],[3,'content']]]]])
Z([3,'b_movie_mfaota6j_mv'])
Z([[2,'+'],[1,'coupon-item'],[[6],[[7],[3,'couponInfo']],[3,'activityId']]])
Z(z[3])
Z([[6],[[7],[3,'couponInfo']],[3,'activityId']])
Z([[6],[[7],[3,'btnInfo']],[3,'isShowMask']])
Z([3,'coupon-mask'])
Z([a,[3,'value-wrapper '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'couponInfo']],[3,'couponValueLen']],[1,2]],[1,'smaller-font'],[1,'']],[3,' '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'couponInfo']],[3,'couponValueLen']],[1,3]],[1,'smallest-font'],[1,'']]])
Z([3,'unit'])
Z([3,'￥'])
Z([3,'value'])
Z([a,[[6],[[7],[3,'couponInfo']],[3,'couponValueYuan']]])
Z([3,'coupon-desc'])
Z([3,'name'])
Z([a,[[6],[[7],[3,'couponInfo']],[3,'couponName']]])
Z([3,'expire-time'])
Z([a,[[6],[[7],[3,'couponInfo']],[3,'expireTimeDesc']]])
Z([3,'member-list'])
Z([3,'avatarUrl'])
Z([[6],[[7],[3,'couponInfo']],[3,'avatarList']])
Z([3,'index'])
Z([3,'avatar'])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
Z([3,'initiator'])
Z([3,'发起者'])
Z([3,'avatar-img'])
Z([[7],[3,'avatarUrl']])
Z([[6],[[7],[3,'couponInfo']],[3,'emptyCount']])
Z([3,'avatar-placeholder'])
Z([3,'rect1'])
Z([3,'rect2'])
Z([[2,'>'],[[6],[[7],[3,'couponInfo']],[3,'emptyCount']],[1,0]])
Z([3,'member-desc'])
Z([3,'差 '])
Z([3,'empty-num'])
Z([a,[[6],[[7],[3,'couponInfo']],[3,'emptyCount']]])
Z([3,' 人'])
Z([3,'coupon-status'])
Z([3,'status-tag'])
Z([3,'icon'])
Z([3,'widthFix'])
Z([[6],[[6],[[7],[3,'ACTIVITY_STATUS_DESC']],[[6],[[7],[3,'couponInfo']],[3,'activityStatus']]],[3,'icon']])
Z([a,[[6],[[6],[[7],[3,'ACTIVITY_STATUS_DESC']],[[6],[[7],[3,'couponInfo']],[3,'activityStatus']]],[3,'content']]])
Z([[6],[[7],[3,'btnInfo']],[3,'isDisabled']])
Z([3,'disabled-btn'])
Z([a,[[6],[[7],[3,'btnInfo']],[3,'text']]])
Z([3,'operation-btn-container'])
Z([[2,'&&'],[[6],[[7],[3,'btnInfo']],[3,'isShowCountDown']],[[7],[3,'leftTime']]])
Z([3,'count-down'])
Z([a,[[7],[3,'leftTime']],[3,'后结束']])
Z([3,'onBtnClick'])
Z([a,[3,'operation-btn '],[[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'btnInfo']],[3,'text']],[3,'length']],[1,4]],[1,'smaller-font'],[1,'']],[3,' scroll-view-stats']])
Z(z[7])
Z([[6],[[7],[3,'couponInfo']],[3,'businessType']])
Z([[6],[[7],[3,'couponInfo']],[3,'cityId']])
Z([3,'b_movie_m139xqcd_mc'])
Z([[8],'custom',[[9],[[8],'button',[[6],[[7],[3,'btnInfo']],[3,'text']]],[[8],'yb_activity_id',[[6],[[7],[3,'couponInfo']],[3,'activityId']]]]])
Z([3,'b_movie_m139xqcd_mv'])
Z([[2,'+'],[1,'coupon-item-btn'],[[6],[[7],[3,'couponInfo']],[3,'activityId']]])
Z(z[59])
Z([[2,'?:'],[[6],[[7],[3,'btnInfo']],[3,'isShare']],[1,'share'],[1,'']])
Z([a,z[48][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx51_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx51_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx51_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx51_XC_1=true;
var x=['./pages/playyard/component/coupon-item/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx51_XC_1_1()
var oP=_mz(z,'view',['data-no_repeat_view',-1,'catchtap',0,'class',1,'data-val_bid',1,'data-val_lab',2,'data-view_bid',3,'data-view_key',4,'data-view_lab',5,'key',6],[],e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,8,e,s,gg)){xQ.wxVkey=1
var oR=_n('view')
_rz(z,oR,'class',9,e,s,gg)
_(xQ,oR)
}
var fS=_n('view')
_rz(z,fS,'class',10,e,s,gg)
var cT=_n('span')
_rz(z,cT,'class',11,e,s,gg)
var hU=_oz(z,12,e,s,gg)
_(cT,hU)
_(fS,cT)
var oV=_n('span')
_rz(z,oV,'class',13,e,s,gg)
var cW=_oz(z,14,e,s,gg)
_(oV,cW)
_(fS,oV)
_(oP,fS)
var oX=_n('view')
_rz(z,oX,'class',15,e,s,gg)
var lY=_n('view')
_rz(z,lY,'class',16,e,s,gg)
var aZ=_oz(z,17,e,s,gg)
_(lY,aZ)
_(oX,lY)
var t1=_n('view')
_rz(z,t1,'class',18,e,s,gg)
var e2=_oz(z,19,e,s,gg)
_(t1,e2)
_(oX,t1)
var b3=_n('view')
_rz(z,b3,'class',20,e,s,gg)
var x5=_v()
_(b3,x5)
var o6=function(c8,f7,h9,gg){
var cAB=_n('view')
_rz(z,cAB,'class',24,c8,f7,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,25,c8,f7,gg)){oBB.wxVkey=1
var lCB=_n('view')
_rz(z,lCB,'class',26,c8,f7,gg)
var aDB=_oz(z,27,c8,f7,gg)
_(lCB,aDB)
_(oBB,lCB)
}
var tEB=_mz(z,'image',['class',28,'src',1],[],c8,f7,gg)
_(cAB,tEB)
oBB.wxXCkey=1
_(h9,cAB)
return h9
}
x5.wxXCkey=2
_2z(z,22,o6,e,s,gg,x5,'avatarUrl','index','index')
var eFB=_v()
_(b3,eFB)
var bGB=function(xIB,oHB,oJB,gg){
var cLB=_n('view')
_rz(z,cLB,'class',31,xIB,oHB,gg)
var hMB=_n('view')
_rz(z,hMB,'class',32,xIB,oHB,gg)
_(cLB,hMB)
var oNB=_n('view')
_rz(z,oNB,'class',33,xIB,oHB,gg)
_(cLB,oNB)
_(oJB,cLB)
return oJB
}
eFB.wxXCkey=2
_2z(z,30,bGB,e,s,gg,eFB,'item','index','')
var o4=_v()
_(b3,o4)
if(_oz(z,34,e,s,gg)){o4.wxVkey=1
var cOB=_n('view')
_rz(z,cOB,'class',35,e,s,gg)
var oPB=_oz(z,36,e,s,gg)
_(cOB,oPB)
var lQB=_n('span')
_rz(z,lQB,'class',37,e,s,gg)
var aRB=_oz(z,38,e,s,gg)
_(lQB,aRB)
_(cOB,lQB)
var tSB=_oz(z,39,e,s,gg)
_(cOB,tSB)
_(o4,cOB)
}
o4.wxXCkey=1
_(oX,b3)
_(oP,oX)
var eTB=_n('view')
_rz(z,eTB,'class',40,e,s,gg)
var oVB=_n('view')
_rz(z,oVB,'class',41,e,s,gg)
var xWB=_mz(z,'image',['class',42,'mode',1,'src',2],[],e,s,gg)
_(oVB,xWB)
var oXB=_oz(z,45,e,s,gg)
_(oVB,oXB)
_(eTB,oVB)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,46,e,s,gg)){bUB.wxVkey=1
var fYB=_n('view')
_rz(z,fYB,'class',47,e,s,gg)
var cZB=_oz(z,48,e,s,gg)
_(fYB,cZB)
_(bUB,fYB)
}
else{bUB.wxVkey=2
var h1B=_n('view')
_rz(z,h1B,'class',49,e,s,gg)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,50,e,s,gg)){o2B.wxVkey=1
var c3B=_n('view')
_rz(z,c3B,'class',51,e,s,gg)
var o4B=_oz(z,52,e,s,gg)
_(c3B,o4B)
_(o2B,c3B)
}
var l5B=_mz(z,'button',['data-no_repeat_view',-1,'catchtap',53,'class',1,'data-activityid',2,'data-businesstype',3,'data-cityid',4,'data-val_bid',5,'data-val_lab',6,'data-view_bid',7,'data-view_key',8,'data-view_lab',9,'openType',10],[],e,s,gg)
var a6B=_oz(z,64,e,s,gg)
_(l5B,a6B)
_(h1B,l5B)
o2B.wxXCkey=1
_(bUB,h1B)
}
bUB.wxXCkey=1
_(oP,eTB)
xQ.wxXCkey=1
_(r,oP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx51_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/playyard/component/coupon-item/_index.wxml'] = [$gwx51_XC_1, './pages/playyard/component/coupon-item/_index.wxml'];else __wxAppCode__['pages/playyard/component/coupon-item/_index.wxml'] = $gwx51_XC_1( './pages/playyard/component/coupon-item/_index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/playyard/component/coupon-item/_index.wxss'] = setCssToHead([".",[1],"coupon-item{-webkit-align-items:center;align-items:center;background-image:url(https://obj.pipi.cn/festatic/common/image/f2725d91aabe2a7a02fe6f97e1f48ec9.png);background-size:100% 100%;border-radius:",[0,24],";display:-webkit-flex;display:flex;height:",[0,208],";margin:",[0,30]," auto 0;overflow:hidden;position:relative;text-align:left;width:",[0,690],"}\n.",[1],"coupon-item .",[1],"coupon-mask{background:hsla(0,0%,100%,.5);height:100%;left:0;position:absolute;top:0;width:100%;z-index:10}\n.",[1],"coupon-item .",[1],"value-wrapper{box-sizing:border-box;color:#ff0b0b;display:table-cell;font-family:Arial-BoldMT;font-size:",[0,74],";font-weight:700;overflow:hidden;padding:0 ",[0,8],";text-align:center;vertical-align:bottom;width:",[0,170],"}\n.",[1],"coupon-item .",[1],"value-wrapper .",[1],"unit{font-family:DIN-Medium;font-size:",[0,42],";font-weight:500}\n.",[1],"coupon-item .",[1],"smaller-font{font-size:",[0,64],"}\n.",[1],"coupon-item .",[1],"smallest-font{font-size:",[0,58],"}\n.",[1],"coupon-item .",[1],"coupon-desc{margin-left:",[0,27],";width:",[0,292],"}\n.",[1],"coupon-item .",[1],"coupon-desc .",[1],"name{color:#a3091e;font-family:PingFangSC-Semibold;font-size:",[0,26],";font-weight:600}\n.",[1],"coupon-item .",[1],"coupon-desc .",[1],"expire-time{color:#a3091e;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;margin-top:",[0,10],";opacity:.5}\n.",[1],"coupon-item .",[1],"coupon-desc .",[1],"member-list{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;margin:",[0,30]," 0 0 ",[0,10],"}\n.",[1],"coupon-item .",[1],"coupon-desc .",[1],"member-list .",[1],"avatar{display:inline-block;height:",[0,44],";margin-left:",[0,-6],";position:relative;width:",[0,44],"}\n.",[1],"coupon-item .",[1],"coupon-desc .",[1],"member-list .",[1],"avatar .",[1],"initiator{background-image:linear-gradient(104deg,#ff7474 1%,#ff5353 98%);border-radius:",[0,16],";color:#fff;font-family:PingFangSC-Regular;font-size:",[0,18],";font-weight:400;height:",[0,22],";left:50%;line-height:",[0,22],";position:absolute;text-align:center;top:",[0,-18],";-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,63],"}\n.",[1],"coupon-item .",[1],"coupon-desc .",[1],"member-list .",[1],"avatar .",[1],"avatar-img{border:",[0,2]," solid hsla(0,0%,100%,.5);border-radius:50%;height:100%;width:100%}\n.",[1],"coupon-item .",[1],"coupon-desc .",[1],"member-list .",[1],"avatar-placeholder{background:#ffc9c8;border:",[0,2]," solid hsla(0,0%,100%,.5);border-radius:50%;display:inline-block;height:",[0,44],";margin-left:",[0,-6],";position:relative;width:",[0,44],"}\n.",[1],"coupon-item .",[1],"coupon-desc .",[1],"member-list .",[1],"avatar-placeholder .",[1],"rect1,.",[1],"coupon-item .",[1],"coupon-desc .",[1],"member-list .",[1],"avatar-placeholder .",[1],"rect2{background:#fff;border-radius:",[0,2],";height:",[0,4],";left:50%;position:absolute;top:50%;-webkit-transform:translateX(-50%) translateY(-50%);transform:translateX(-50%) translateY(-50%);width:",[0,16],"}\n.",[1],"coupon-item .",[1],"coupon-desc .",[1],"member-list .",[1],"avatar-placeholder .",[1],"rect2{height:",[0,16],";width:",[0,4],"}\n.",[1],"coupon-item .",[1],"coupon-desc .",[1],"member-list .",[1],"member-desc{color:#a3093b;display:table-cell;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400;line-height:",[0,44],";margin-left:",[0,5],";vertical-align:bottom}\n.",[1],"coupon-item .",[1],"coupon-desc .",[1],"member-list .",[1],"member-desc .",[1],"empty-num{color:#ff2a2a;font-family:PingFangSC-Medium;font-size:",[0,34],";font-weight:500}\n.",[1],"coupon-item .",[1],"coupon-status{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:100%;-webkit-justify-content:center;justify-content:center;position:relative;width:",[0,228],"}\n.",[1],"coupon-item .",[1],"coupon-status .",[1],"status-tag{background:rgba(189,5,0,.2);border-radius:0 ",[0,24]," 0 ",[0,24],";color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,22],";font-weight:600;height:",[0,38],";line-height:",[0,38],";padding:0 ",[0,20],";position:absolute;right:0;top:0}\n.",[1],"coupon-item .",[1],"coupon-status .",[1],"status-tag .",[1],"icon{margin-right:",[0,6],";width:",[0,18],"}\n.",[1],"coupon-item .",[1],"coupon-status .",[1],"disabled-btn{color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,28],";font-weight:600}\n.",[1],"coupon-item .",[1],"coupon-status .",[1],"operation-btn-container{position:absolute;z-index:20}\n.",[1],"coupon-item .",[1],"coupon-status .",[1],"operation-btn-container .",[1],"count-down{background-image:url(https://obj.pipi.cn/festatic/common/image/b8a6edbfb2404f5df58a5244f9bbf6e4.png);background-size:100% 100%;color:#fff;font-family:PingFangSC-Medium;font-size:",[0,20],";font-weight:500;height:",[0,35],";line-height:",[0,26],";margin-bottom:",[0,8],";text-align:center;width:",[0,184],"}\n.",[1],"coupon-item .",[1],"coupon-status .",[1],"operation-btn-container .",[1],"operation-btn{background-image:linear-gradient(0deg,#ffe7b2,#fff7e4);border-radius:",[0,34],";color:#f12f19!important;font-family:PingFangSC-Semibold;font-size:",[0,32],";font-weight:600;height:",[0,68],";line-height:",[0,68],";padding:0;text-align:center;width:",[0,184],"}\n.",[1],"coupon-item .",[1],"coupon-status .",[1],"operation-btn-container .",[1],"operation-btn::after{border:none}\n.",[1],"coupon-item .",[1],"coupon-status .",[1],"operation-btn-container .",[1],"smaller-font{font-size:",[0,26],"}\n",],undefined,{path:"./pages/playyard/component/coupon-item/_index.wxss"});
}$gwx51_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51_XC_2 || [];
function gz$gwx51_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx51_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx51_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'_closeModal'])
Z([3,'doNothing'])
Z([3,'share-modal'])
Z([[7],[3,'animationData']])
Z(z[2])
Z([a,[3,'share-content '],[[2,'?:'],[[7],[3,'isIphoneSpecial']],[1,'iphoneSpecial'],[1,'']]])
Z([3,'hide'])
Z([3,'clear-button-style item'])
Z([3,'user-share'])
Z([3,'share'])
Z([3,'image-container friend'])
Z([3,'image'])
Z([3,'widthFix'])
Z([3,'https://p0.meituan.net/scarlett/372cc83af4d4f816784f4cd45c8b36ce1490.png'])
Z([3,'text'])
Z([3,'分享给好友'])
Z([[7],[3,'showSaveImgBtn']])
Z([3,'_jumpToShare'])
Z(z[8])
Z([[7],[3,'teamDetail']])
Z([3,'image-container save-img'])
Z(z[12])
Z(z[13])
Z([3,'https://obj.pipi.cn/festatic/common/media/1660548840734-saveImg.png'])
Z(z[15])
Z([3,'保存到相册并分享'])
})(__WXML_GLOBAL__.ops_cached.$gwx51_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx51_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx51_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx51_XC_2=true;
var x=['./pages/playyard/component/share/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx51_XC_2_1()
var e8B=_v()
_(r,e8B)
if(_oz(z,0,e,s,gg)){e8B.wxVkey=1
var b9B=_mz(z,'view',['bindtap',1,'catchtouchmove',1,'class',2],[],e,s,gg)
var o0B=_mz(z,'view',['animation',4,'catchtap',1,'class',2],[],e,s,gg)
var oBC=_mz(z,'button',['catchtap',7,'class',1,'data-type',2,'openType',3],[],e,s,gg)
var fCC=_n('view')
_rz(z,fCC,'class',11,e,s,gg)
var cDC=_mz(z,'image',['class',12,'mode',1,'src',2],[],e,s,gg)
_(fCC,cDC)
_(oBC,fCC)
var hEC=_n('text')
_rz(z,hEC,'class',15,e,s,gg)
var oFC=_oz(z,16,e,s,gg)
_(hEC,oFC)
_(oBC,hEC)
_(o0B,oBC)
var xAC=_v()
_(o0B,xAC)
if(_oz(z,17,e,s,gg)){xAC.wxVkey=1
var cGC=_mz(z,'view',['bindtap',18,'class',1,'data-teamDetail',2],[],e,s,gg)
var oHC=_n('view')
_rz(z,oHC,'class',21,e,s,gg)
var lIC=_mz(z,'image',['class',22,'mode',1,'src',2],[],e,s,gg)
_(oHC,lIC)
_(cGC,oHC)
var aJC=_n('text')
_rz(z,aJC,'class',25,e,s,gg)
var tKC=_oz(z,26,e,s,gg)
_(aJC,tKC)
_(cGC,aJC)
_(xAC,cGC)
}
xAC.wxXCkey=1
_(b9B,o0B)
_(e8B,b9B)
}
e8B.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx51_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/playyard/component/share/_index.wxml'] = [$gwx51_XC_2, './pages/playyard/component/share/_index.wxml'];else __wxAppCode__['pages/playyard/component/share/_index.wxml'] = $gwx51_XC_2( './pages/playyard/component/share/_index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/playyard/component/share/_index.wxss'] = setCssToHead([".",[1],"share-modal{background-color:rgba(0,0,0,.4);bottom:0;left:0;position:fixed;top:0;width:100%;z-index:9}\n.",[1],"share-modal .",[1],"share-content{background-color:#f2f2f2;bottom:0;box-sizing:border-box;display:-webkit-flex;display:flex;height:108px;-webkit-justify-content:center;justify-content:center;left:0;padding-top:",[0,33],";position:absolute;width:100%}\n.",[1],"share-modal .",[1],"share-content.",[1],"iphoneSpecial{height:120px;padding-bottom:15px}\n.",[1],"share-modal .",[1],"share-content .",[1],"item{-webkit-align-items:center;align-items:center;background-color:initial!important;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin:0 ",[0,80],";padding:0;text-align:center}\n.",[1],"share-modal .",[1],"share-content .",[1],"item .",[1],"image-container{-webkit-align-items:center;align-items:center;background-color:#09bb07;border-radius:",[0,16],";display:-webkit-flex;display:flex;height:",[0,100],";-webkit-justify-content:center;justify-content:center;width:",[0,100],"}\n.",[1],"share-modal .",[1],"share-content .",[1],"item .",[1],"image-container .",[1],"image{height:auto;width:",[0,64],"}\n.",[1],"share-modal .",[1],"share-content .",[1],"item .",[1],"text{color:#666;font-size:",[0,24],";line-height:",[0,24],";margin-top:",[0,12],"}\n.",[1],"share-modal .",[1],"share-content .",[1],"item::after{border:none}\n.",[1],"share-modal .",[1],"share-content .",[1],"item .",[1],"copy{background-color:#fff}\n.",[1],"share-modal .",[1],"share-content .",[1],"item .",[1],"friend{background-image:linear-gradient(180deg,#00de6d,#08c261)}\n.",[1],"share-modal .",[1],"share-content .",[1],"item .",[1],"save-img{background-image:linear-gradient(180deg,#86b2fa,#729af1)}\n.",[1],"clear-button-style{background-color:initial!important;border-radius:0;margin:0;padding:0}\n.",[1],"clear-button-style::after{border:none}\n.",[1],"clear-button-style:active,.",[1],"clear-button-style:hover{background-color:initial!important}\n",],undefined,{path:"./pages/playyard/component/share/_index.wxss"});
}$gwx51_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51_XC_3 || [];
function gz$gwx51_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx51_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx51_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([[2,'?:'],[[7],[3,'maskCloseable']],[1,'closeToast'],[1,'']])
Z([3,'toast'])
Z([a,[3,'toast-warp toast-warp-'],[[7],[3,'type']]])
Z([3,'toast-text'])
Z([[7],[3,'text']])
})(__WXML_GLOBAL__.ops_cached.$gwx51_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx51_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx51_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx51_XC_3=true;
var x=['./pages/playyard/component/toast/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx51_XC_3_1()
var bMC=_v()
_(r,bMC)
if(_oz(z,0,e,s,gg)){bMC.wxVkey=1
var oNC=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var xOC=_n('view')
_rz(z,xOC,'class',3,e,s,gg)
var oPC=_mz(z,'rich-text',['class',4,'nodes',1],[],e,s,gg)
_(xOC,oPC)
_(oNC,xOC)
_(bMC,oNC)
}
bMC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx51_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/playyard/component/toast/_index.wxml'] = [$gwx51_XC_3, './pages/playyard/component/toast/_index.wxml'];else __wxAppCode__['pages/playyard/component/toast/_index.wxml'] = $gwx51_XC_3( './pages/playyard/component/toast/_index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/playyard/component/toast/_index.wxss'] = setCssToHead([".",[1],"toast{-webkit-align-items:center;align-items:center;background-color:initial;bottom:0;-webkit-justify-content:center;justify-content:center;left:0;position:fixed;right:0;top:0;z-index:99999}\n.",[1],"toast,.",[1],"toast .",[1],"toast-warp{display:-webkit-flex;display:flex}\n.",[1],"toast .",[1],"toast-warp{background-color:rgba(0,0,0,.8);border-radius:",[0,18],";color:#fff;font-family:PingFangSC-Regular;font-size:",[0,26],";line-height:",[0,38],";max-width:",[0,464],";padding:",[0,24]," ",[0,36],";text-align:center;word-break:break-word;z-index:1000}\n.",[1],"toast .",[1],"toast-error,.",[1],"toast .",[1],"toast-loading,.",[1],"toast .",[1],"toast-success{display:inline-block;height:",[0,36],";margin-right:",[0,12],";vertical-align:",[0,-8],";width:",[0,36],"}\n.",[1],"toast .",[1],"toast-seat-select{height:",[0,78],";margin-right:",[0,16],";vertical-align:",[0,-30],";width:",[0,76],"}\n.",[1],"toast .",[1],"toast-text-seat-select{line-height:",[0,78],"}\n.",[1],"toast .",[1],"toast-warp-seat-select{border-radius:",[0,38],";padding:0 ",[0,36],";white-space:nowrap}\n.",[1],"toast .",[1],"toast-warp-seat-error{display:inline-block;padding:",[0,60]," ",[0,42],"}\n.",[1],"toast .",[1],"toast-seat-error{display:block;height:",[0,48],";margin-bottom:",[0,30],";width:",[0,208],"}\n.",[1],"toast .",[1],"toast-text{display:inline-block}\n",],undefined,{path:"./pages/playyard/component/toast/_index.wxss"});
}$gwx51_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51_XC_4 || [];
function gz$gwx51_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx51_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx51_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'position: fixed; z-index: 10'])
Z([[7],[3,'backImageStyle']])
Z([[7],[3,'beforeBackHooks']])
Z([a,[3,'background: '],[[7],[3,'navBackground']],[3,'; ']])
Z([3,'customNavigtaion'])
Z([[7],[3,'navigationText']])
Z([[7],[3,'navigationTextStyle']])
Z([3,'onPullDownRefresh'])
Z([3,'onPageScroll'])
Z([3,'py-coupon'])
Z([1,100])
Z([1,true])
Z(z[10])
Z([[7],[3,'refresherTriggered']])
Z([3,'height: 100vh'])
Z([3,'py-coupon-header'])
Z([[2,'!'],[[7],[3,'groupInfoLoading']]])
Z([3,'py-coupon-body'])
Z([3,'visitProject'])
Z([3,'ip scroll-view-stats'])
Z([3,'b_movie_x269s8o9_mc'])
Z([[8],'custom',[[7],[3,'bidCustom']]])
Z([3,'b_movie_x269s8o9_mv'])
Z(z[21])
Z([3,'ip-poster'])
Z([a,[3,'background: url('],[[2,'||'],[[6],[[7],[3,'ipInfo']],[3,'ipPoster']],[[7],[3,'defaultPoster']]],[3,');background-size: 100% 100%']])
Z([3,'ip-info'])
Z([3,'ip-info-name overflow'])
Z([a,[[6],[[7],[3,'ipInfo']],[3,'ipName']]])
Z([[2,'&&'],[[6],[[7],[3,'ipInfo']],[3,'ipLabel']],[[6],[[6],[[7],[3,'ipInfo']],[3,'ipLabel']],[3,'length']]])
Z([3,'ip-info-tags overflow'])
Z([3,'tag'])
Z([[6],[[7],[3,'ipInfo']],[3,'ipLabel']])
Z([3,'index'])
Z(z[31])
Z([a,[[7],[3,'tag']]])
Z([[2,'!='],[[7],[3,'index']],[[2,'-'],[[6],[[6],[[7],[3,'ipInfo']],[3,'ipLabel']],[3,'length']],[1,1]]])
Z([3,'line'])
Z([[6],[[7],[3,'ipInfo']],[3,'showPrice']])
Z([3,'price-desc'])
Z([3,'price'])
Z([a,[3,'￥'],[[6],[[7],[3,'ipInfo']],[3,'projectAmount']]])
Z([3,'起'])
Z([3,'ip-arrow-container'])
Z([3,'ip-arrow-icon'])
Z([3,'activity'])
Z([3,'coupon-stock'])
Z([3,'lightning'])
Z([[7],[3,'lightning']])
Z([3,'content'])
Z([a,[3,'限量'],[[6],[[7],[3,'good']],[3,'stock']],[3,'份']])
Z([3,'coupon-list'])
Z([[6],[[7],[3,'good']],[3,'couponList']])
Z(z[33])
Z([3,'list-item'])
Z([3,'label'])
Z([a,z[3][1],[[6],[[7],[3,'item']],[3,'labelBg']]])
Z([a,[[6],[[7],[3,'item']],[3,'label']]])
Z(z[40])
Z(z[39])
Z(z[41][1])
Z([3,'price-content overflow'])
Z([a,[[6],[[7],[3,'item']],[3,'amount']]])
Z([3,'limit'])
Z([a,[[6],[[7],[3,'item']],[3,'useLimit']]])
Z([3,'name'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([a,[3,'coupon-rule overflow '],[[2,'?:'],[[7],[3,'showCountdown']],[1,'countdownClass'],[1,'']]])
Z([a,[[7],[3,'couponRule']]])
Z([[2,'!'],[[7],[3,'acInfoLoading']]])
Z([3,'activity-detail'])
Z([3,'incentive'])
Z([[7],[3,'showSuccessIcon']])
Z([3,'incentive-success'])
Z([[7],[3,'successIcon']])
Z([a,[3,'incentive-text '],[[2,'?:'],[[2,'==='],[[7],[3,'btnStatus']],[[6],[[7],[3,'BTN_STATUS']],[3,'INVITE']]],[1,'invite'],[1,'']]])
Z([[7],[3,'incentive']])
Z([3,'user-list'])
Z([a,[3,'margin-bottom: '],[[2,'?:'],[[7],[3,'showCountdown']],[1,'26rpx'],[1,'62rpx']]])
Z([[7],[3,'users']])
Z(z[33])
Z([3,'user'])
Z([[6],[[7],[3,'item']],[3,'userId']])
Z([3,'user-avatar'])
Z([a,z[25][1],[[6],[[7],[3,'item']],[3,'avatar']],z[25][3]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'userType']],[1,'master']])
Z([3,'avatar-tag'])
Z([3,'发起者'])
Z([3,'user-nickname'])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'nickName']],[1,'猫眼用户']]])
Z([3,'user-placeholder'])
Z([3,'user-icon'])
Z([[7],[3,'showCountdown']])
Z([3,'countdown'])
Z([3,'times'])
Z([[7],[3,'countdownInfo']])
Z(z[33])
Z([3,'countdown-item'])
Z([a,[[2,'||'],[[7],[3,'item']],[1,00]]])
Z([3,'time-word'])
Z([3,'后结束'])
Z([[2,'==='],[[7],[3,'btnStatus']],[[6],[[7],[3,'BTN_STATUS']],[3,'INVITE']]])
Z([3,'shareSubscribeMsg'])
Z([3,'clear-button-style invite-btn scroll-view-stats'])
Z([3,'b_movie_kfp993lu_mc'])
Z([[8],'custom',[[9],[[10],[[7],[3,'bidCustom']]],[[8],'button',[[6],[[7],[3,'BTN_TEXT']],[[7],[3,'btnStatus']]]]]])
Z([3,'b_movie_kfp993lu_mv'])
Z(z[105])
Z([3,'share'])
Z([a,[3,'background: url(\x27'],[[7],[3,'btnBg']],[3,'\x27);background-size: 100% 100%']])
Z([3,'clickBtn'])
Z(z[103])
Z(z[104])
Z(z[105])
Z(z[106])
Z(z[105])
Z([[2,'==='],[[7],[3,'btnStatus']],[[6],[[7],[3,'BTN_STATUS']],[3,'COUPON_USED']]])
Z([a,z[109][1],z[109][2],z[109][3]])
Z([3,'ac-info-loading'])
Z([3,'loading-icon'])
Z([[7],[3,'loadingIcon']])
Z([3,'links'])
Z([3,'gotoAcRule'])
Z([3,'link rule'])
Z([3,'b_movie_k33zp4l8_mc'])
Z(z[21])
Z([3,'活动规则'])
Z([3,'gotoCouponList'])
Z([3,'link'])
Z([3,'b_movie_t9ntm9w0_mc'])
Z(z[21])
Z([3,'领券记录'])
Z([[7],[3,'showBanner']])
Z([3,'gotoIpList'])
Z([3,'banner scroll-view-stats'])
Z([3,'b_movie_qmo3x4e3_mc'])
Z(z[21])
Z([3,'b_movie_qmo3x4e3_mv'])
Z(z[21])
Z([3,'widthFix'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1669104113315-banner.png'])
Z([[9],[[9],[[8],'projectList',[[7],[3,'projectList']]],[[8],'ipName',[[7],[3,'ipName']]]],[[8],'closeModalIcon',[[7],[3,'closeModalIcon']]]])
Z([3,'project-select'])
Z([[7],[3,'isShowSuccessModal']])
Z([3,'hideSuccessModal'])
Z([3,'doNothing'])
Z([3,'success-modal-mask scroll-view-stats'])
Z(z[145])
Z([3,'join-modal-content'])
Z([3,'modal-bg back-img'])
Z([[6],[[7],[3,'successModalImgs']],[3,'modalBackBg']])
Z(z[144])
Z([3,'close-container'])
Z([3,'fork'])
Z([[7],[3,'modalBodyAnimation']])
Z([3,'modal-body-bg'])
Z([3,'tip'])
Z([3,'恭喜你'])
Z(z[156])
Z([a,[3,'获得'],[[6],[[7],[3,'BUSINESS_TYPE_TIP']],[[7],[3,'businessType']]],[3,'红包']])
Z([3,'coupon-container'])
Z([a,[3,'coupon '],[[7],[3,'modalCouponClass']]])
Z([a,[[7],[3,'curUserAmount']]])
Z([3,'coupon-unit'])
Z([3,'元'])
Z([3,'useCoupon'])
Z([3,'use-coupon-btn'])
Z([3,'modal-bg up-img'])
Z([[6],[[7],[3,'successModalImgs']],[3,'modalUpBg']])
Z([3,'closeHintDialog'])
Z([3,'hint-dialog'])
Z(z[170])
Z([[7],[3,'isShowHintDialog']])
Z([1,false])
Z(z[145])
Z([3,'hint-content'])
Z([3,'body'])
Z([3,'title'])
Z([3,'您今日的发起次数已达上限'])
Z([3,'desc'])
Z([3,'明天再来看看吧'])
Z(z[127])
Z([3,'check-others-btn'])
Z([3,'看领券记录'])
Z(z[169])
Z([3,'close-icon'])
Z([[7],[3,'closeModalIcon']])
Z([3,'onRefresh'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[189])
})(__WXML_GLOBAL__.ops_cached.$gwx51_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx51_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx51_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx51_XC_4=true;
var x=['./pages/playyard/coupon/group.wxml','../component/project-select/_index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx51_XC_4_1()
var cRC=e_[x[0]].i
var hSC=e_[x[0]].j
_ai(cRC,x[1],e_,x[0],1,1)
var cUC=_n('view')
_rz(z,cUC,'style',0,e,s,gg)
var oVC=_mz(z,'custom-navigation',['showBackImage',-1,'backImageStyle',1,'beforeBackHooks',1,'customStyle',2,'id',3,'navigationText',4,'navigationTextStyle',5],[],e,s,gg)
_(cUC,oVC)
_(r,cUC)
var lWC=_mz(z,'scroll-view',['scrollY',-1,'bindrefresherrefresh',7,'bindscroll',1,'class',2,'lowerThreshold',3,'refresherEnabled',4,'refresherThreshold',5,'refresherTriggered',6,'style',7],[],e,s,gg)
var tYC=_n('view')
_rz(z,tYC,'class',15,e,s,gg)
_(lWC,tYC)
var aXC=_v()
_(lWC,aXC)
if(_oz(z,16,e,s,gg)){aXC.wxVkey=1
var eZC=_n('view')
_rz(z,eZC,'class',17,e,s,gg)
var o2C=_mz(z,'view',['catchtap',18,'class',1,'data-val_bid',2,'data-val_lab',3,'data-view_bid',4,'data-view_lab',5],[],e,s,gg)
var x3C=_mz(z,'view',['class',24,'style',1],[],e,s,gg)
_(o2C,x3C)
var o4C=_n('view')
_rz(z,o4C,'class',26,e,s,gg)
var h7C=_n('view')
_rz(z,h7C,'class',27,e,s,gg)
var o8C=_oz(z,28,e,s,gg)
_(h7C,o8C)
_(o4C,h7C)
var f5C=_v()
_(o4C,f5C)
if(_oz(z,29,e,s,gg)){f5C.wxVkey=1
var c9C=_n('view')
_rz(z,c9C,'class',30,e,s,gg)
var o0C=_v()
_(c9C,o0C)
var lAD=function(tCD,aBD,eDD,gg){
var xGD=_n('text')
_rz(z,xGD,'class',34,tCD,aBD,gg)
var oHD=_oz(z,35,tCD,aBD,gg)
_(xGD,oHD)
_(eDD,xGD)
var oFD=_v()
_(eDD,oFD)
if(_oz(z,36,tCD,aBD,gg)){oFD.wxVkey=1
var fID=_n('view')
_rz(z,fID,'class',37,tCD,aBD,gg)
_(oFD,fID)
}
oFD.wxXCkey=1
return eDD
}
o0C.wxXCkey=2
_2z(z,32,lAD,e,s,gg,o0C,'tag','index','index')
_(f5C,c9C)
}
var c6C=_v()
_(o4C,c6C)
if(_oz(z,38,e,s,gg)){c6C.wxVkey=1
var cJD=_n('view')
_rz(z,cJD,'class',39,e,s,gg)
var hKD=_n('text')
_rz(z,hKD,'class',40,e,s,gg)
var oLD=_oz(z,41,e,s,gg)
_(hKD,oLD)
_(cJD,hKD)
var cMD=_n('text')
var oND=_oz(z,42,e,s,gg)
_(cMD,oND)
_(cJD,cMD)
_(c6C,cJD)
}
f5C.wxXCkey=1
c6C.wxXCkey=1
_(o2C,o4C)
var lOD=_n('view')
_rz(z,lOD,'class',43,e,s,gg)
var aPD=_n('view')
_rz(z,aPD,'class',44,e,s,gg)
_(lOD,aPD)
_(o2C,lOD)
_(eZC,o2C)
var tQD=_n('view')
_rz(z,tQD,'class',45,e,s,gg)
var bSD=_n('view')
_rz(z,bSD,'class',46,e,s,gg)
var oTD=_mz(z,'image',['class',47,'src',1],[],e,s,gg)
_(bSD,oTD)
var xUD=_n('text')
_rz(z,xUD,'class',49,e,s,gg)
var oVD=_oz(z,50,e,s,gg)
_(xUD,oVD)
_(bSD,xUD)
_(tQD,bSD)
var fWD=_n('view')
_rz(z,fWD,'class',51,e,s,gg)
var cXD=_v()
_(fWD,cXD)
var hYD=function(c1D,oZD,o2D,gg){
var a4D=_n('view')
_rz(z,a4D,'class',54,c1D,oZD,gg)
var t5D=_mz(z,'view',['class',55,'style',1],[],c1D,oZD,gg)
var e6D=_oz(z,57,c1D,oZD,gg)
_(t5D,e6D)
_(a4D,t5D)
var b7D=_n('view')
_rz(z,b7D,'class',58,c1D,oZD,gg)
var o8D=_n('text')
_rz(z,o8D,'class',59,c1D,oZD,gg)
var x9D=_oz(z,60,c1D,oZD,gg)
_(o8D,x9D)
_(b7D,o8D)
var o0D=_n('view')
_rz(z,o0D,'class',61,c1D,oZD,gg)
var fAE=_oz(z,62,c1D,oZD,gg)
_(o0D,fAE)
_(b7D,o0D)
_(a4D,b7D)
var cBE=_n('view')
_rz(z,cBE,'class',63,c1D,oZD,gg)
var hCE=_oz(z,64,c1D,oZD,gg)
_(cBE,hCE)
_(a4D,cBE)
var oDE=_n('view')
_rz(z,oDE,'class',65,c1D,oZD,gg)
var cEE=_oz(z,66,c1D,oZD,gg)
_(oDE,cEE)
_(a4D,oDE)
_(o2D,a4D)
return o2D
}
cXD.wxXCkey=2
_2z(z,52,hYD,e,s,gg,cXD,'item','index','index')
_(tQD,fWD)
var oFE=_n('view')
_rz(z,oFE,'class',67,e,s,gg)
var lGE=_oz(z,68,e,s,gg)
_(oFE,lGE)
_(tQD,oFE)
var eRD=_v()
_(tQD,eRD)
if(_oz(z,69,e,s,gg)){eRD.wxVkey=1
var aHE=_n('view')
_rz(z,aHE,'class',70,e,s,gg)
var eJE=_n('view')
_rz(z,eJE,'class',71,e,s,gg)
var bKE=_v()
_(eJE,bKE)
if(_oz(z,72,e,s,gg)){bKE.wxVkey=1
var oLE=_mz(z,'image',['class',73,'src',1],[],e,s,gg)
_(bKE,oLE)
}
var xME=_mz(z,'rich-text',['class',75,'nodes',1],[],e,s,gg)
_(eJE,xME)
bKE.wxXCkey=1
_(aHE,eJE)
var oNE=_mz(z,'view',['class',77,'style',1],[],e,s,gg)
var fOE=_v()
_(oNE,fOE)
var cPE=function(oRE,hQE,cSE,gg){
var lUE=_n('view')
_rz(z,lUE,'class',81,oRE,hQE,gg)
var aVE=_v()
_(lUE,aVE)
if(_oz(z,82,oRE,hQE,gg)){aVE.wxVkey=1
var tWE=_mz(z,'view',['class',83,'style',1],[],oRE,hQE,gg)
var eXE=_v()
_(tWE,eXE)
if(_oz(z,85,oRE,hQE,gg)){eXE.wxVkey=1
var bYE=_n('view')
_rz(z,bYE,'class',86,oRE,hQE,gg)
var oZE=_oz(z,87,oRE,hQE,gg)
_(bYE,oZE)
_(eXE,bYE)
}
eXE.wxXCkey=1
_(aVE,tWE)
var x1E=_n('text')
_rz(z,x1E,'class',88,oRE,hQE,gg)
var o2E=_oz(z,89,oRE,hQE,gg)
_(x1E,o2E)
_(aVE,x1E)
}
else{aVE.wxVkey=2
var f3E=_n('view')
_rz(z,f3E,'class',90,oRE,hQE,gg)
var c4E=_n('view')
_rz(z,c4E,'class',91,oRE,hQE,gg)
_(f3E,c4E)
_(aVE,f3E)
}
aVE.wxXCkey=1
_(cSE,lUE)
return cSE
}
fOE.wxXCkey=2
_2z(z,79,cPE,e,s,gg,fOE,'item','index','index')
_(aHE,oNE)
var tIE=_v()
_(aHE,tIE)
if(_oz(z,92,e,s,gg)){tIE.wxVkey=1
var h5E=_n('view')
_rz(z,h5E,'class',93,e,s,gg)
var o6E=_n('view')
_rz(z,o6E,'class',94,e,s,gg)
var c7E=_v()
_(o6E,c7E)
var o8E=function(a0E,l9E,tAF,gg){
var bCF=_n('view')
_rz(z,bCF,'class',97,a0E,l9E,gg)
var oDF=_oz(z,98,a0E,l9E,gg)
_(bCF,oDF)
_(tAF,bCF)
return tAF
}
c7E.wxXCkey=2
_2z(z,95,o8E,e,s,gg,c7E,'item','index','index')
_(h5E,o6E)
var xEF=_n('view')
_rz(z,xEF,'class',99,e,s,gg)
var oFF=_oz(z,100,e,s,gg)
_(xEF,oFF)
_(h5E,xEF)
_(tIE,h5E)
}
var fGF=_v()
_(aHE,fGF)
if(_oz(z,101,e,s,gg)){fGF.wxVkey=1
var cHF=_mz(z,'button',['catchtap',102,'class',1,'data-val_bid',2,'data-val_lab',3,'data-view_bid',4,'data-view_lab',5,'openType',6,'style',7],[],e,s,gg)
_(fGF,cHF)
}
else{fGF.wxVkey=2
var hIF=_mz(z,'button',['catchtap',110,'class',1,'data-val_bid',2,'data-val_lab',3,'data-view_bid',4,'data-view_lab',5,'disabled',6,'style',7],[],e,s,gg)
_(fGF,hIF)
}
fGF.wxXCkey=1
tIE.wxXCkey=1
_(eRD,aHE)
}
else{eRD.wxVkey=2
var oJF=_n('view')
_rz(z,oJF,'class',118,e,s,gg)
var cKF=_mz(z,'image',['class',119,'src',1],[],e,s,gg)
_(oJF,cKF)
_(eRD,oJF)
}
var oLF=_n('view')
_rz(z,oLF,'class',121,e,s,gg)
var lMF=_mz(z,'view',['catchtap',122,'class',1,'data-val_bid',2,'data-val_lab',3],[],e,s,gg)
var aNF=_oz(z,126,e,s,gg)
_(lMF,aNF)
_(oLF,lMF)
var tOF=_mz(z,'view',['catchtap',127,'class',1,'data-val_bid',2,'data-val_lab',3],[],e,s,gg)
var ePF=_oz(z,131,e,s,gg)
_(tOF,ePF)
_(oLF,tOF)
_(tQD,oLF)
eRD.wxXCkey=1
_(eZC,tQD)
var b1C=_v()
_(eZC,b1C)
if(_oz(z,132,e,s,gg)){b1C.wxVkey=1
var bQF=_mz(z,'image',['catchtap',133,'class',1,'data-val_bid',2,'data-val_lab',3,'data-view_bid',4,'data-view_lab',5,'mode',6,'src',7],[],e,s,gg)
_(b1C,bQF)
}
b1C.wxXCkey=1
_(aXC,eZC)
}
aXC.wxXCkey=1
_(r,lWC)
var oRF=_v()
_(r,oRF)
var xSF=_oz(z,142,e,s,gg)
var oTF=_gd(x[0],xSF,e_,d_)
if(oTF){
var fUF=_1z(z,141,e,s,gg) || {}
var cur_globalf=gg.f
oRF.wxXCkey=3
oTF(fUF,fUF,oRF,gg)
gg.f=cur_globalf
}
else _w(xSF,x[0],1,5082)
var oTC=_v()
_(r,oTC)
if(_oz(z,143,e,s,gg)){oTC.wxVkey=1
var cVF=_mz(z,'view',['bindtap',144,'catchtouchmove',1,'class',2],[],e,s,gg)
var hWF=_mz(z,'view',['catchtap',147,'class',1],[],e,s,gg)
var oXF=_mz(z,'image',['class',149,'src',1],[],e,s,gg)
_(hWF,oXF)
var cYF=_mz(z,'view',['catchtap',151,'class',1],[],e,s,gg)
var oZF=_n('view')
_rz(z,oZF,'class',153,e,s,gg)
_(cYF,oZF)
_(hWF,cYF)
var l1F=_mz(z,'view',['animation',154,'class',1],[],e,s,gg)
var a2F=_n('view')
_rz(z,a2F,'class',156,e,s,gg)
var t3F=_oz(z,157,e,s,gg)
_(a2F,t3F)
_(l1F,a2F)
var e4F=_n('view')
_rz(z,e4F,'class',158,e,s,gg)
var b5F=_oz(z,159,e,s,gg)
_(e4F,b5F)
_(l1F,e4F)
var o6F=_n('view')
_rz(z,o6F,'class',160,e,s,gg)
var x7F=_n('view')
_rz(z,x7F,'class',161,e,s,gg)
var o8F=_oz(z,162,e,s,gg)
_(x7F,o8F)
_(o6F,x7F)
var f9F=_n('text')
_rz(z,f9F,'class',163,e,s,gg)
var c0F=_oz(z,164,e,s,gg)
_(f9F,c0F)
_(o6F,f9F)
_(l1F,o6F)
var hAG=_mz(z,'view',['catchtap',165,'class',1],[],e,s,gg)
_(l1F,hAG)
_(hWF,l1F)
var oBG=_mz(z,'image',['class',167,'src',1],[],e,s,gg)
_(hWF,oBG)
_(cVF,hWF)
_(oTC,cVF)
}
var cCG=_mz(z,'dialog',['bindtap',169,'customClass',1,'id',2,'isShow',3,'isShowCloseBtn',4],[],e,s,gg)
var oDG=_mz(z,'view',['catchtap',174,'class',1,'slot',2],[],e,s,gg)
var lEG=_n('view')
_rz(z,lEG,'class',177,e,s,gg)
var aFG=_oz(z,178,e,s,gg)
_(lEG,aFG)
_(oDG,lEG)
var tGG=_n('view')
_rz(z,tGG,'class',179,e,s,gg)
var eHG=_oz(z,180,e,s,gg)
_(tGG,eHG)
_(oDG,tGG)
var bIG=_mz(z,'view',['bindtap',181,'class',1],[],e,s,gg)
var oJG=_oz(z,183,e,s,gg)
_(bIG,oJG)
_(oDG,bIG)
var xKG=_mz(z,'image',['bindtap',184,'class',1,'src',2],[],e,s,gg)
_(oDG,xKG)
_(cCG,oDG)
_(r,cCG)
var oLG=_mz(z,'exception',['bindrefresh',187,'errMsg',1,'type',2,'visible',3],[],e,s,gg)
_(r,oLG)
var fMG=_n('toast')
_(r,fMG)
_ic(x[2],e_,x[0],e,s,r,gg);
oTC.wxXCkey=1
cRC.pop()
hSC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx51_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/playyard/coupon/group.wxml'] = [$gwx51_XC_4, './pages/playyard/coupon/group.wxml'];else __wxAppCode__['pages/playyard/coupon/group.wxml'] = $gwx51_XC_4( './pages/playyard/coupon/group.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/playyard/coupon/group.wxss'] = setCssToHead([[2,"./pages/playyard/component/project-select/_index.wxss"],"body{min-height:100%;padding:0}\n.",[1],"py-coupon{background-color:#f2e3fa;background-image:url(https://obj.pipi.cn/festatic/common/media/1668590161727-pg-bg.png);position:relative;text-align:center}\n.",[1],"py-coupon,.",[1],"py-coupon-header{background-repeat:no-repeat;background-size:100% auto}\n.",[1],"py-coupon-header{background-image:url(https://obj.pipi.cn/festatic/common/media/1668596685398-header.png);display:-webkit-flex;display:flex;height:",[0,310],";-webkit-justify-content:center;justify-content:center}\n.",[1],"py-coupon-body{padding:0 ",[0,30]," ",[0,160],"}\n.",[1],"py-coupon .",[1],"ip{-webkit-align-items:center;align-items:center;background-clip:padding-box,border-box;background-image:linear-gradient(136deg,#ffeff7,#ffe9f2 31%,#fff6fb);background-origin:padding-box,border-box;background:#fff;border:",[0,2]," solid transparent;border-radius:",[0,32],";display:-webkit-flex;display:flex;margin-bottom:",[0,26],";padding:",[0,24],";position:relative}\n.",[1],"py-coupon .",[1],"ip-poster{border:",[0,2]," solid #fff;border-radius:",[0,8],";-webkit-flex:none;flex:none;height:",[0,128],";width:",[0,96],"}\n.",[1],"py-coupon .",[1],"ip-info{font-family:PingFangSC-Medium;margin-left:",[0,26],";text-align:left}\n.",[1],"py-coupon .",[1],"ip-info-name{color:#1d0725;font-size:",[0,34],";font-weight:700;letter-spacing:0;line-height:",[0,48],";margin-bottom:",[0,4],";max-width:",[0,438],"}\n.",[1],"py-coupon .",[1],"ip-info-tags{margin-bottom:",[0,10],";width:",[0,438],"}\n.",[1],"py-coupon .",[1],"ip-info .",[1],"tag{color:#1d0826;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:lighter;letter-spacing:0;line-height:",[0,34],";opacity:.7}\n.",[1],"py-coupon .",[1],"ip-info .",[1],"line{background:#e8e8e8;display:inline-block;height:",[0,16],";margin:0 ",[0,8],";width:",[0,2],"}\n.",[1],"py-coupon .",[1],"ip-info .",[1],"price-desc{color:#f24;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400;letter-spacing:0;line-height:",[0,24],";text-align:left}\n.",[1],"py-coupon .",[1],"ip-info .",[1],"price{font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;line-height:",[0,36],";margin-right:",[0,4],"}\n.",[1],"py-coupon .",[1],"ip-arrow-container{-webkit-align-items:center;align-items:center;background:rgba(29,7,37,.05);border-radius:",[0,58],";display:-webkit-flex;display:flex;height:",[0,58],";-webkit-justify-content:center;justify-content:center;position:absolute;right:",[0,28],";top:50%;-webkit-transform:translate(0,-50%);transform:translate(0,-50%);width:",[0,58],"}\n.",[1],"py-coupon .",[1],"ip-arrow-icon{background-image:url(https://obj.pipi.cn/festatic/common/media/1668494752798-arrow-icon.png);background-size:100% 100%;height:",[0,26],";width:",[0,26],"}\n.",[1],"py-coupon .",[1],"activity{background:#fff;border-radius:",[0,32],";margin-bottom:",[0,54],";padding-bottom:",[0,40],";position:relative;text-align:center}\n.",[1],"py-coupon .",[1],"coupon-stock{-webkit-align-items:center;align-items:center;background-image:linear-gradient(146deg,#ffe080,#fff8d1 51%,#ffe36c);border-radius:0 ",[0,32]," 0 ",[0,32],";box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,40],";-webkit-justify-content:center;justify-content:center;padding:",[0,6]," ",[0,22],";position:absolute;right:0;text-align:center;top:0}\n.",[1],"py-coupon .",[1],"coupon-stock .",[1],"lightning{height:",[0,22],";width:",[0,24],"}\n.",[1],"py-coupon .",[1],"coupon-stock .",[1],"content{color:#723b21;font-family:PingFangSC-Semibold;font-size:",[0,22],";font-weight:600;letter-spacing:0;line-height:",[0,32],"}\n.",[1],"py-coupon .",[1],"coupon-list{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,50]," ",[0,44]," 0}\n.",[1],"py-coupon .",[1],"coupon-list .",[1],"list-item{background-image:url(https://obj.pipi.cn/festatic/common/media/1668477868441-couponBg.png);background-size:100% 100%;border-radius:",[0,20],";box-sizing:border-box;color:#ff168a;height:",[0,190],";margin-bottom:",[0,20],";padding-top:",[0,22],";position:relative;text-align:center;width:",[0,292],"}\n.",[1],"py-coupon .",[1],"coupon-list .",[1],"list-item .",[1],"label{border-radius:",[0,20]," 0 ",[0,20]," 0;color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,20],";font-weight:600;height:",[0,34],";left:0;letter-spacing:0;line-height:",[0,34],";padding:",[0,2]," ",[0,12],";position:absolute;text-align:center;top:0}\n.",[1],"py-coupon .",[1],"coupon-list .",[1],"list-item .",[1],"price{-webkit-align-items:flex-end;align-items:flex-end;color:#ff168a;display:-webkit-flex;display:flex;font-family:FZLTCHJW--GB1-0;font-size:",[0,58],";-webkit-justify-content:center;justify-content:center;letter-spacing:0;line-height:",[0,70],";text-align:center}\n.",[1],"py-coupon .",[1],"coupon-list .",[1],"list-item .",[1],"price-content{font-weight:bolder;max-width:",[0,160],"}\n.",[1],"py-coupon .",[1],"coupon-list .",[1],"list-item .",[1],"price-desc{color:#ff168a;font-family:PingFangSC-Medium;font-size:",[0,42],";font-weight:500;line-height:",[0,58],";margin-right:",[0,4],"}\n.",[1],"py-coupon .",[1],"coupon-list .",[1],"list-item .",[1],"limit{font-size:",[0,20],";line-height:",[0,28],";margin-bottom:",[0,22],";opacity:.7}\n.",[1],"py-coupon .",[1],"coupon-list .",[1],"list-item .",[1],"limit,.",[1],"py-coupon .",[1],"coupon-list .",[1],"list-item .",[1],"name{color:#ff168a;font-family:PingFangSC-Regular;font-weight:400;letter-spacing:0;text-align:center}\n.",[1],"py-coupon .",[1],"coupon-list .",[1],"list-item .",[1],"name{font-size:",[0,24],";opacity:.75}\n.",[1],"py-coupon .",[1],"coupon-rule{color:#890346;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;letter-spacing:0;line-height:",[0,28],";margin:0 auto ",[0,54],";max-width:",[0,610],";opacity:.6;text-align:center}\n.",[1],"py-coupon .",[1],"coupon-rule.",[1],"countdownClass{margin-bottom:",[0,28],"}\n.",[1],"py-coupon .",[1],"activity-detail{position:relative}\n.",[1],"py-coupon .",[1],"activity-detail .",[1],"incentive{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;margin-bottom:",[0,36],"}\n.",[1],"py-coupon .",[1],"activity-detail .",[1],"incentive-success{height:",[0,50],";margin-right:",[0,8],";width:",[0,50],"}\n.",[1],"py-coupon .",[1],"activity-detail .",[1],"incentive-text{color:#890346;font-family:PingFangSC-Semibold;font-size:",[0,38],";font-weight:600;letter-spacing:0;line-height:",[0,52],";max-width:",[0,650],";overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"py-coupon .",[1],"activity-detail .",[1],"incentive .",[1],"invite{font-size:",[0,34],";line-height:",[0,48],"}\n.",[1],"py-coupon .",[1],"activity-detail .",[1],"incentive-group-num{color:#ff2487;display:inline-block;font-family:FZLTTHJW--GB1-0;font-size:",[0,36],";font-weight:bolder;letter-spacing:0;line-height:",[0,40],";margin:",[0,4]," ",[0,8]," 0;text-align:center;vertical-align:top}\n.",[1],"py-coupon .",[1],"activity-detail .",[1],"user-list{-webkit-align-items:flex-start;align-items:flex-start;margin-bottom:",[0,62],";max-width:100%}\n.",[1],"py-coupon .",[1],"activity-detail .",[1],"user-list,.",[1],"py-coupon .",[1],"activity-detail .",[1],"user-list .",[1],"user{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"py-coupon .",[1],"activity-detail .",[1],"user-list .",[1],"user{-webkit-align-items:center;align-items:center;-webkit-flex-direction:column;flex-direction:column;position:relative;width:",[0,120],"}\n.",[1],"py-coupon .",[1],"activity-detail .",[1],"user-list .",[1],"user-avatar{background-size:100% 100%;border-radius:50%;height:",[0,76],";position:relative;width:",[0,76],"}\n.",[1],"py-coupon .",[1],"activity-detail .",[1],"user-list .",[1],"user .",[1],"avatar-tag{background-image:linear-gradient(104deg,#ff61ab,#ff3895 99%);border-radius:",[0,16],";color:#fff;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;height:",[0,30],";left:0;letter-spacing:0;line-height:",[0,30],";position:absolute;text-align:center;top:",[0,-15],";width:",[0,76],"}\n.",[1],"py-coupon .",[1],"activity-detail .",[1],"user-list .",[1],"user-nickname{color:#890346;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;letter-spacing:0;line-height:",[0,28],";opacity:.6;overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap;width:",[0,120],"}\n.",[1],"py-coupon .",[1],"activity-detail .",[1],"user-list .",[1],"user-placeholder{border:",[0,2]," dashed rgba(137,3,70,.3);border-radius:50%;box-sizing:border-box;height:",[0,76],";position:relative;width:",[0,76],"}\n.",[1],"py-coupon .",[1],"activity-detail .",[1],"user-list .",[1],"user-icon{background-image:url(https://obj.pipi.cn/festatic/common/media/1668478292457-user-icon.png);background-size:100% 100%;height:",[0,30],";left:50%;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,30],"}\n.",[1],"py-coupon .",[1],"activity-detail .",[1],"user-list .",[1],"user .",[1],"vertical{-webkit-transform:translate(-50%,-50%) rotate(-270deg);transform:translate(-50%,-50%) rotate(-270deg)}\n.",[1],"py-coupon .",[1],"activity-detail .",[1],"countdown{margin-bottom:",[0,26],"}\n.",[1],"py-coupon .",[1],"activity-detail .",[1],"countdown,.",[1],"py-coupon .",[1],"activity-detail .",[1],"countdown .",[1],"times{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"py-coupon .",[1],"activity-detail .",[1],"countdown .",[1],"countdown-item{background:#890346;border-radius:",[0,10],";color:#fff;font-family:DIN-Black;font-size:",[0,28],";font-weight:bolder;height:",[0,36],";letter-spacing:0;line-height:",[0,36],";margin-right:",[0,24],";padding-top:",[0,1],";position:relative;text-align:center;vertical-align:bottom;width:",[0,48],"}\n.",[1],"py-coupon .",[1],"activity-detail .",[1],"countdown .",[1],"countdown-item:not(:last-child)::after{color:#b3030e;content:\x22:\x22;font-family:FZLTCHJW--GB1-0;font-size:",[0,24],";height:",[0,36],";letter-spacing:0;line-height:",[0,36],";position:absolute;right:",[0,-12],";text-align:center;top:0}\n.",[1],"py-coupon .",[1],"activity-detail .",[1],"countdown-item:last-child{margin-right:",[0,13],"}\n.",[1],"py-coupon .",[1],"activity-detail .",[1],"countdown .",[1],"time-word{color:#890346;font-family:FZLTCHJW--GB1-0;font-size:",[0,30],";font-weight:bolder;letter-spacing:0;line-height:",[0,34],";text-align:center}\n.",[1],"py-coupon .",[1],"activity-detail .",[1],"invite-btn{background-size:100% 100%;height:",[0,94],";position:relative;width:",[0,574],"}\n.",[1],"py-coupon .",[1],"ac-info-loading{display:-webkit-flex;display:flex;height:",[0,402],";-webkit-justify-content:center;justify-content:center;width:100%}\n.",[1],"py-coupon .",[1],"ac-info-loading .",[1],"loading-icon{-webkit-animation:spin 1s linear infinite;animation:spin 1s linear infinite;height:",[0,58],";margin-top:",[0,126],";width:",[0,58],"}\n.",[1],"py-coupon .",[1],"links{-webkit-align-items:center;align-items:center;color:#1d0725;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;height:",[0,22],";-webkit-justify-content:center;justify-content:center;letter-spacing:0;line-height:",[0,34],";margin-top:",[0,32],";opacity:.6;text-align:center}\n.",[1],"py-coupon .",[1],"links .",[1],"link{position:relative;width:",[0,144],"}\n.",[1],"py-coupon .",[1],"links .",[1],"rule{position:relative}\n.",[1],"py-coupon .",[1],"links .",[1],"rule::after{background:#9e4152;content:\x22\x22;height:",[0,22],";opacity:.2;position:absolute;right:0;top:",[0,6],";width:",[0,2],"}\n.",[1],"py-coupon .",[1],"banner{background:#fff0f8;border-radius:",[0,32],";height:",[0,164],";margin:0 auto;width:",[0,690],"}\n.",[1],"py-coupon .",[1],"overflow{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"hint-dialog{border-radius:",[0,30],"!important}\n.",[1],"hint-content{padding:",[0,42],";position:relative}\n.",[1],"hint-content .",[1],"title{color:#1d0826;font-family:PingFangSC-Medium;font-size:",[0,34],";font-weight:500;margin-top:",[0,34],";text-align:center}\n.",[1],"hint-content .",[1],"desc{color:#1d0826;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,48],";margin-top:",[0,12],";opacity:.7;text-align:center}\n.",[1],"hint-content .",[1],"check-others-btn{background:#000;border-radius:",[0,44],";color:#fff;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;height:",[0,88],";line-height:",[0,88],";margin-top:",[0,42],";text-align:center;width:100%}\n.",[1],"hint-content .",[1],"close-icon{height:",[0,32],";position:absolute;right:",[0,40],";top:",[0,40],";width:",[0,32],"}\n.",[1],"success-modal-mask{background-color:rgba(0,0,0,.7);bottom:0;left:0;overflow:hidden;position:fixed;right:0;top:0;z-index:99}\n.",[1],"join-modal-content,.",[1],"success-modal-mask{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"join-modal-content{border-radius:",[0,30],";height:",[0,772],";position:relative;width:",[0,750],"}\n.",[1],"join-modal-content .",[1],"close-container{-webkit-align-items:center;align-items:center;-webkit-animation-delay:.5s;animation-delay:.5s;-webkit-animation-duration:1s;animation-duration:1s;-webkit-animation-fill-mode:forwards;animation-fill-mode:forwards;-webkit-animation-name:closeIconCircle;animation-name:closeIconCircle;border-radius:50%;bottom:0;cursor:pointer;display:-webkit-flex;display:flex;height:",[0,58],";-webkit-justify-content:center;justify-content:center;left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,58],";z-index:4}\n.",[1],"join-modal-content .",[1],"fork{display:inline-block;font-size:0;line-height:0;-webkit-transform:rotate(45deg);vertical-align:middle}\n.",[1],"join-modal-content .",[1],"fork,.",[1],"join-modal-content .",[1],"fork::after{-webkit-animation-delay:.5s;animation-delay:.5s;-webkit-animation-duration:1s;animation-duration:1s;-webkit-animation-fill-mode:forwards;animation-fill-mode:forwards;-webkit-animation-name:closeIconFork;animation-name:closeIconFork;border-radius:",[0,4],";height:",[0,4],";width:",[0,40],"}\n.",[1],"join-modal-content .",[1],"fork::after{content:\x22\x22;display:block;-webkit-transform:rotate(-90deg)}\n.",[1],"join-modal-content .",[1],"modal-bg{bottom:0;height:",[0,1624],";left:0;pointer-events:none;position:absolute;right:0;top:",[0,-460],";width:",[0,750],"}\n.",[1],"join-modal-content .",[1],"back-img{z-index:1}\n.",[1],"join-modal-content .",[1],"up-img{height:",[0,1640],";left:",[0,-20],";top:",[0,-460],";width:",[0,788],";z-index:3}\n.",[1],"join-modal-content .",[1],"modal-body{display:-webkit-flex;display:flex;position:relative}\n.",[1],"join-modal-content .",[1],"modal-body-bg{-webkit-animation-duration:.6s;animation-duration:.6s;-webkit-animation-fill-mode:forwards;animation-fill-mode:forwards;-webkit-animation-name:modalBody;animation-name:modalBody;background-image:url(data:image/png;base64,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);background-size:100% 100%;box-sizing:border-box;height:",[0,686],";margin-bottom:",[0,80],";overflow:hidden;padding-top:",[0,180],";position:relative;width:",[0,662],";z-index:2}\n.",[1],"join-modal-content .",[1],"modal-body-bg .",[1],"tip{color:#fff2da;font-family:PingFangSC-Medium;font-size:",[0,40],";letter-spacing:0;line-height:",[0,56],";margin-left:",[0,149],"}\n.",[1],"join-modal-content .",[1],"modal-body-bg .",[1],"use-coupon-btn{background-image:url(https://obj.pipi.cn/festatic/common/image/5e86b0139e6e29dbc983d3f6a968e5fa.png);background-size:100% 100%;bottom:",[0,-30],";height:",[0,210],";left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,468],"}\n.",[1],"join-modal-content .",[1],"modal-body-bg .",[1],"coupon-container{display:-webkit-flex;display:flex;margin-left:",[0,137],"}\n.",[1],"join-modal-content .",[1],"modal-body-bg .",[1],"coupon{color:#fff;font-family:DINCond-Black;font-size:",[0,240],";font-weight:bolder;letter-spacing:",[0,-10],";line-height:",[0,250],";text-align:center}\n.",[1],"join-modal-content .",[1],"modal-body-bg .",[1],"long{font-family:DINCond-Black;font-size:",[0,210],";font-weight:lighter;letter-spacing:",[0,-10],";line-height:",[0,250],";margin-top:",[0,10],"}\n.",[1],"join-modal-content .",[1],"modal-body-bg .",[1],"coupon-unit{color:#fff;font-family:FZLTZCHK--GBK1-0;font-size:",[0,60],";font-weight:bolder;letter-spacing:0;line-height:",[0,72],";margin-left:",[0,8],";margin-top:",[0,150],";text-align:center}\n@-webkit-keyframes closeIconCircle{0%{border:",[0,2]," solid hsla(0,0%,100%,0)}\n100%{border:",[0,2]," solid #fff}\n}@keyframes closeIconCircle{0%{border:",[0,2]," solid hsla(0,0%,100%,0)}\n100%{border:",[0,2]," solid #fff}\n}@-webkit-keyframes closeIconFork{0%{background-color:hsla(0,0%,100%,0)}\n100%{background-color:#fff}\n}@keyframes closeIconFork{0%{background-color:hsla(0,0%,100%,0)}\n100%{background-color:#fff}\n}@-webkit-keyframes modalBody{0%{opacity:.5;-webkit-transform:scale(.5,.5);transform:scale(.5,.5)}\n100%{opacity:1;-webkit-transform:scale(1,1);transform:scale(1,1)}\n}@keyframes modalBody{0%{opacity:.5;-webkit-transform:scale(.5,.5);transform:scale(.5,.5)}\n100%{opacity:1;-webkit-transform:scale(1,1);transform:scale(1,1)}\n}@-webkit-keyframes modalCoupon{0%{opacity:0}\n100%{opacity:1}\n}@keyframes modalCoupon{0%{opacity:0}\n100%{opacity:1}\n}@-webkit-keyframes spin{from{-webkit-transform:rotate(0);transform:rotate(0)}\nto{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes spin{from{-webkit-transform:rotate(0);transform:rotate(0)}\nto{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/playyard/coupon/group.wxss:1:51)",{path:"./pages/playyard/coupon/group.wxss"});
}$gwx51_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51_XC_5 || [];
function gz$gwx51_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx51_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx51_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'initData'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[2])
Z([3,'my-activity'])
Z([3,'mine-tab scroll-view-stats'])
Z([3,'b_movie_ekzsigt6_mv'])
Z([3,'tabClick'])
Z([a,[3,'mine-tab-title '],[[2,'?:'],[[2,'==='],[[7],[3,'businessType']],[1,2]],[1,'mine-tab-active'],[1,'']]])
Z([3,'2'])
Z([3,'领券记录'])
Z(z[7])
Z([a,z[8][1],[[2,'?:'],[[2,'==='],[[7],[3,'businessType']],[1,1]],[1,'mine-tab-active'],[1,'']]])
Z([3,'1'])
Z([3,'一起看电影'])
Z([[2,'==='],[[7],[3,'businessType']],[1,2]])
Z([3,'nav-container'])
Z([3,'switchStatusTab'])
Z([a,[3,'nav-btn total '],[[2,'?:'],[[2,'==='],[[7],[3,'activityStatus']],[[6],[[7],[3,'ACTIVITY_STATUS']],[3,'TOTAL']]],[1,'active'],[1,'']]])
Z([[6],[[7],[3,'ACTIVITY_STATUS']],[3,'TOTAL']])
Z([a,[3,'全部 '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'couponCount']],[3,'total']],[1,0]],[[6],[[7],[3,'couponCount']],[3,'total']],[1,'']]])
Z(z[17])
Z([a,[3,'nav-btn success '],[[2,'?:'],[[2,'==='],[[7],[3,'activityStatus']],[[6],[[7],[3,'ACTIVITY_STATUS']],[3,'SUCCESS']]],[1,'active'],[1,'']]])
Z([[6],[[7],[3,'ACTIVITY_STATUS']],[3,'SUCCESS']])
Z([a,[3,'已成功 '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'couponCount']],[3,'success']],[1,0]],[[6],[[7],[3,'couponCount']],[3,'success']],[1,'']]])
Z(z[17])
Z([a,[3,'nav-btn ongoing '],[[2,'?:'],[[2,'==='],[[7],[3,'activityStatus']],[[6],[[7],[3,'ACTIVITY_STATUS']],[3,'ONGOING']]],[1,'active'],[1,'']]])
Z([[6],[[7],[3,'ACTIVITY_STATUS']],[3,'ONGOING']])
Z([a,[3,'进行中 '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'couponCount']],[3,'ongoing']],[1,0]],[[6],[[7],[3,'couponCount']],[3,'ongoing']],[1,'']]])
Z(z[17])
Z([a,[3,'nav-btn failed '],[[2,'?:'],[[2,'==='],[[7],[3,'activityStatus']],[[6],[[7],[3,'ACTIVITY_STATUS']],[3,'FAILED']]],[1,'active'],[1,'']]])
Z([[6],[[7],[3,'ACTIVITY_STATUS']],[3,'FAILED']])
Z([a,[3,'已失败 '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'couponCount']],[3,'failed']],[1,0]],[[6],[[7],[3,'couponCount']],[3,'failed']],[1,'']]])
Z([3,'coupon-list'])
Z([3,'changeSwiper'])
Z([3,'coupon-list-swiper'])
Z([[7],[3,'activityStatus']])
Z([3,'height: calc(100vh - 176rpx)'])
Z([3,'status'])
Z([[7],[3,'ACTIVITY_STATUS_KEYS']])
Z([3,'index'])
Z([3,'onPullDownRefresh'])
Z([3,'viewReport'])
Z([3,'fetchCouponList'])
Z([3,'scroller-list scroll-view-stats'])
Z([1,true])
Z([[7],[3,'refresherTriggered']])
Z(z[45])
Z([[2,'>'],[[6],[[6],[[7],[3,'couponData']],[[7],[3,'status']]],[3,'length']],[1,0]])
Z([[6],[[7],[3,'couponData']],[[7],[3,'status']]])
Z([3,'activityId'])
Z([3,'gotoProject'])
Z(z[0])
Z([[7],[3,'item']])
Z([3,'safe-bottom'])
Z([[2,'!'],[[7],[3,'couponLoading']]])
Z([3,'empty-data'])
Z([3,'empty-icon'])
Z([[7],[3,'emptyIcon']])
Z([3,'desc'])
Z([3,'暂无记录'])
Z([[9],[[9],[[8],'projectList',[[7],[3,'projectList']]],[[8],'ipName',[[7],[3,'ipName']]]],[[8],'closeModalIcon',[[7],[3,'closeModalIcon']]]])
Z([3,'project-select'])
Z([[2,'==='],[[7],[3,'businessType']],[1,1]])
Z(z[41])
Z([3,'movieBottom'])
Z([3,'together'])
Z(z[45])
Z([[7],[3,'movieTriggered']])
Z(z[45])
Z([[7],[3,'activityList']])
Z(z[40])
Z([[2,'&&'],[[7],[3,'activityList']],[[6],[[7],[3,'activityList']],[3,'length']]])
Z([3,'toToMovieDetail'])
Z([3,'cinema-item scroll-view-stats'])
Z([[6],[[7],[3,'item']],[3,'activityId']])
Z([[6],[[6],[[7],[3,'item']],[3,'button']],[3,'isClick']])
Z([[6],[[7],[3,'item']],[3,'movieId']])
Z([[6],[[7],[3,'item']],[3,'activityOrderId']])
Z([[6],[[6],[[7],[3,'item']],[3,'button']],[3,'status']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'stid',[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'joinStatus']],[1,1]],[1,0],[1,1]]],[[8],'movie_id',[[6],[[7],[3,'item']],[3,'movieId']]]],[[8],'cinemaid',[[6],[[7],[3,'item']],[3,'cinemaId']]]],[[8],'status',[[6],[[7],[3,'button']],[3,'status']]]],[[8],'index',[[7],[3,'index']]]],[[8],'custom',[[9],[[9],[[8],'activity_id',[[7],[3,'activityId']]],[[8],'project_id',[[7],[3,'projectId']]]],[[8],'role',[[6],[[7],[3,'item']],[3,'joinStatus']]]]]])
Z([3,'b_movie_vg6xrm68_mv'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'joinStatus']],[1,1]],[[2,'==='],[[6],[[7],[3,'item']],[3,'joinStatus']],[1,2]]])
Z([3,'cinema-tag'])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'joinStatus']],[1,1]],[1,'我已发起'],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'joinStatus']],[1,2]],[1,'我已加入'],[1,'']]]])
Z([3,'cinema-name'])
Z([a,[[6],[[7],[3,'item']],[3,'projectName']]])
Z([3,'screen-address'])
Z([3,'screen-cinema'])
Z([a,[[6],[[7],[3,'item']],[3,'cinemaName']]])
Z([[6],[[7],[3,'item']],[3,'hallName']])
Z([3,'screen-hall'])
Z([a,[[6],[[7],[3,'item']],[3,'hallName']]])
Z([3,'time-view'])
Z([3,'time-logo'])
Z([3,'https://obj.pipi.cn/festatic/common/image/a5ff45f374453845176965695d5d6db1.png'])
Z([3,'cinema-time'])
Z([a,[3,'观影时间: '],[[6],[[7],[3,'item']],[3,'formatExpectTime']]])
Z([3,'people-view'])
Z([3,'people-logo'])
Z([3,'https://obj.pipi.cn/festatic/common/image/03682130fd30c8ddb59f88e7593f3c1d.png'])
Z([3,'people-initiate'])
Z([3,'nick'])
Z([a,[[6],[[7],[3,'item']],[3,'creatorName']]])
Z([3,'initiate'])
Z([3,'发起'])
Z([[6],[[7],[3,'item']],[3,'statusDescLen']])
Z([3,'people-lack'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'activityStatusDesc']],[1,0]]])
Z([3,'people-red'])
Z([a,[[6],[[7],[3,'item']],[3,'surplusNum']]])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'activityStatusDesc']],[1,1]]])
Z(z[107])
Z([a,[[6],[[7],[3,'item']],[3,'activityStatusDesc']]])
Z([3,'handle-view'])
Z([3,'money-view'])
Z([3,'money-symbol'])
Z([3,'￥'])
Z([3,'money-amount'])
Z([a,[[6],[[7],[3,'item']],[3,'formatPrice']]])
Z([3,'handle-right'])
Z([3,'cut-time'])
Z([a,[[6],[[7],[3,'item']],[3,'timeDesc']]])
Z([3,'handleBtn'])
Z([a,[3,'handle-btn handle-black '],[[6],[[7],[3,'item']],[3,'btnClass']]])
Z(z[75])
Z([[6],[[7],[3,'item']],[3,'cinemaId']])
Z(z[76])
Z([[6],[[7],[3,'item']],[3,'orderId']])
Z([[6],[[7],[3,'item']],[3,'movePic']])
Z([[7],[3,'index']])
Z(z[77])
Z([[6],[[7],[3,'item']],[3,'movieName']])
Z(z[78])
Z([[6],[[7],[3,'item']],[3,'projectId']])
Z([[6],[[7],[3,'item']],[3,'joinStatus']])
Z([[6],[[7],[3,'item']],[3,'ticketOrderId']])
Z(z[79])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'button']],[3,'info']]])
Z([[2,'||'],[[2,'!'],[[7],[3,'activityList']]],[[2,'!'],[[6],[[7],[3,'activityList']],[3,'length']]]])
Z([3,'none-activity'])
Z([3,'no-img'])
Z([3,'https://obj.pipi.cn/festatic/common/image/7128ff3bc4644357c30d1c8154ffb720.png'])
Z([3,'no-text'])
Z([3,'暂无活动'])
Z([[7],[3,'isShowShare']])
Z([3,'doNothing'])
Z([3,'popup-view'])
Z([3,'share-view'])
Z([3,'b_movie_hnqzotf1_mv'])
Z([[9],[[9],[[8],'movie_id',[[7],[3,'movieId']]],[[8],'project_id',[[7],[3,'projectId']]]],[[8],'activity_id',[[7],[3,'activityId']]]])
Z([3,'choice-view'])
Z([3,'shareFriend'])
Z([3,'choice-item share-friend'])
Z([3,'movie'])
Z([3,'share'])
Z([3,'choice-img'])
Z([3,'https://obj.pipi.cn/festatic/common/image/cec7d4113d7e64589a9c4d0350ec9172.png'])
Z([3,'choice-title'])
Z([3,'推荐给好友'])
Z([3,'goToSharePic'])
Z([3,'choice-item'])
Z(z[156])
Z([3,'https://obj.pipi.cn/festatic/common/image/de7a1434601fe6a62d84b83d6130fcef.png'])
Z(z[158])
Z([3,'保存图片分享'])
Z([3,'handleShareCard'])
Z([3,'share-cancel'])
Z([3,'取消'])
})(__WXML_GLOBAL__.ops_cached.$gwx51_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx51_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx51_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx51_XC_5=true;
var x=['./pages/playyard/my-activity/index.wxml','../component/project-select/_index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx51_XC_5_1()
var hOG=e_[x[0]].i
var oPG=e_[x[0]].j
_ai(hOG,x[1],e_,x[0],1,1)
var cQG=_mz(z,'exception',['bindrefresh',0,'errMsg',1,'type',1,'visible',2],[],e,s,gg)
_(r,cQG)
var oRG=_n('view')
_rz(z,oRG,'class',4,e,s,gg)
var eVG=_mz(z,'view',['class',5,'data-view_bid',1],[],e,s,gg)
var bWG=_mz(z,'view',['catchtap',7,'class',1,'data-index',2],[],e,s,gg)
var oXG=_oz(z,10,e,s,gg)
_(bWG,oXG)
_(eVG,bWG)
var xYG=_mz(z,'view',['catchtap',11,'class',1,'data-index',2],[],e,s,gg)
var oZG=_oz(z,14,e,s,gg)
_(xYG,oZG)
_(eVG,xYG)
_(oRG,eVG)
var lSG=_v()
_(oRG,lSG)
if(_oz(z,15,e,s,gg)){lSG.wxVkey=1
var f1G=_n('view')
_rz(z,f1G,'class',16,e,s,gg)
var c2G=_mz(z,'view',['catchtap',17,'class',1,'data-status',2],[],e,s,gg)
var h3G=_oz(z,20,e,s,gg)
_(c2G,h3G)
_(f1G,c2G)
var o4G=_mz(z,'view',['catchtap',21,'class',1,'data-status',2],[],e,s,gg)
var c5G=_oz(z,24,e,s,gg)
_(o4G,c5G)
_(f1G,o4G)
var o6G=_mz(z,'view',['catchtap',25,'class',1,'data-status',2],[],e,s,gg)
var l7G=_oz(z,28,e,s,gg)
_(o6G,l7G)
_(f1G,o6G)
var a8G=_mz(z,'view',['catchtap',29,'class',1,'data-status',2],[],e,s,gg)
var t9G=_oz(z,32,e,s,gg)
_(a8G,t9G)
_(f1G,a8G)
_(lSG,f1G)
var e0G=_n('view')
_rz(z,e0G,'class',33,e,s,gg)
var bAH=_mz(z,'swiper',['bindchange',34,'class',1,'current',2,'style',3],[],e,s,gg)
var oBH=_v()
_(bAH,oBH)
var xCH=function(fEH,oDH,cFH,gg){
var oHH=_n('swiper-item')
var cIH=_mz(z,'scroll-view',['bindrefresherrefresh',41,'bindscroll',1,'bindscrolltolower',2,'class',3,'refresherEnabled',4,'refresherTriggered',5,'scrollY',6],[],fEH,oDH,gg)
var oJH=_v()
_(cIH,oJH)
if(_oz(z,48,fEH,oDH,gg)){oJH.wxVkey=1
var lKH=_v()
_(oJH,lKH)
var aLH=function(eNH,tMH,bOH,gg){
var xQH=_mz(z,'coupon-item',['bind:gotoProject',51,'bind:onTimesup',1,'couponInfo',2],[],eNH,tMH,gg)
_(bOH,xQH)
return bOH
}
lKH.wxXCkey=4
_2z(z,49,aLH,fEH,oDH,gg,lKH,'item','index','activityId')
var oRH=_n('view')
_rz(z,oRH,'class',54,fEH,oDH,gg)
_(oJH,oRH)
}
else if(_oz(z,55,fEH,oDH,gg)){oJH.wxVkey=2
var fSH=_n('view')
_rz(z,fSH,'class',56,fEH,oDH,gg)
var cTH=_mz(z,'image',['class',57,'src',1],[],fEH,oDH,gg)
_(fSH,cTH)
var hUH=_n('view')
_rz(z,hUH,'calss',59,fEH,oDH,gg)
var oVH=_oz(z,60,fEH,oDH,gg)
_(hUH,oVH)
_(fSH,hUH)
_(oJH,fSH)
}
oJH.wxXCkey=1
oJH.wxXCkey=3
_(oHH,cIH)
_(cFH,oHH)
return cFH
}
oBH.wxXCkey=4
_2z(z,39,xCH,e,s,gg,oBH,'status','index','index')
_(e0G,bAH)
_(lSG,e0G)
var cWH=_v()
_(lSG,cWH)
var oXH=_oz(z,62,e,s,gg)
var lYH=_gd(x[0],oXH,e_,d_)
if(lYH){
var aZH=_1z(z,61,e,s,gg) || {}
var cur_globalf=gg.f
cWH.wxXCkey=3
lYH(aZH,aZH,cWH,gg)
gg.f=cur_globalf
}
else _w(oXH,x[0],1,2516)
}
var aTG=_v()
_(oRG,aTG)
if(_oz(z,63,e,s,gg)){aTG.wxVkey=1
var t1H=_mz(z,'scroll-view',['bindrefresherrefresh',64,'bindscrolltolower',1,'class',2,'refresherEnabled',3,'refresherTriggered',4,'scrollY',5],[],e,s,gg)
var b3H=_v()
_(t1H,b3H)
var o4H=function(o6H,x5H,f7H,gg){
var h9H=_v()
_(f7H,h9H)
if(_oz(z,72,o6H,x5H,gg)){h9H.wxVkey=1
var o0H=_mz(z,'view',['data-no_repeat_view',-1,'catchtap',73,'class',1,'data-activity',2,'data-click',3,'data-movie',4,'data-order',5,'data-status',6,'data-val_lab',7,'data-view_bid',8],[],o6H,x5H,gg)
var cAI=_v()
_(o0H,cAI)
if(_oz(z,82,o6H,x5H,gg)){cAI.wxVkey=1
var oBI=_n('view')
_rz(z,oBI,'class',83,o6H,x5H,gg)
var lCI=_oz(z,84,o6H,x5H,gg)
_(oBI,lCI)
_(cAI,oBI)
}
var aDI=_n('view')
_rz(z,aDI,'class',85,o6H,x5H,gg)
var tEI=_oz(z,86,o6H,x5H,gg)
_(aDI,tEI)
_(o0H,aDI)
var eFI=_n('view')
_rz(z,eFI,'class',87,o6H,x5H,gg)
var oHI=_n('text')
_rz(z,oHI,'class',88,o6H,x5H,gg)
var xII=_oz(z,89,o6H,x5H,gg)
_(oHI,xII)
_(eFI,oHI)
var bGI=_v()
_(eFI,bGI)
if(_oz(z,90,o6H,x5H,gg)){bGI.wxVkey=1
var oJI=_n('text')
_rz(z,oJI,'class',91,o6H,x5H,gg)
var fKI=_oz(z,92,o6H,x5H,gg)
_(oJI,fKI)
_(bGI,oJI)
}
bGI.wxXCkey=1
_(o0H,eFI)
var cLI=_n('view')
_rz(z,cLI,'class',93,o6H,x5H,gg)
var hMI=_mz(z,'image',['noneBg',-1,'class',94,'src',1],[],o6H,x5H,gg)
_(cLI,hMI)
var oNI=_n('text')
_rz(z,oNI,'class',96,o6H,x5H,gg)
var cOI=_oz(z,97,o6H,x5H,gg)
_(oNI,cOI)
_(cLI,oNI)
_(o0H,cLI)
var oPI=_n('view')
_rz(z,oPI,'class',98,o6H,x5H,gg)
var aRI=_mz(z,'image',['noneBg',-1,'class',99,'src',1],[],o6H,x5H,gg)
_(oPI,aRI)
var tSI=_n('view')
_rz(z,tSI,'class',101,o6H,x5H,gg)
var eTI=_n('text')
_rz(z,eTI,'class',102,o6H,x5H,gg)
var bUI=_oz(z,103,o6H,x5H,gg)
_(eTI,bUI)
_(tSI,eTI)
var oVI=_n('text')
_rz(z,oVI,'class',104,o6H,x5H,gg)
var xWI=_oz(z,105,o6H,x5H,gg)
_(oVI,xWI)
_(tSI,oVI)
_(oPI,tSI)
var lQI=_v()
_(oPI,lQI)
if(_oz(z,106,o6H,x5H,gg)){lQI.wxVkey=1
var oXI=_n('text')
_rz(z,oXI,'class',107,o6H,x5H,gg)
var fYI=_oz(z,108,o6H,x5H,gg)
_(oXI,fYI)
var cZI=_n('text')
_rz(z,cZI,'class',109,o6H,x5H,gg)
var h1I=_oz(z,110,o6H,x5H,gg)
_(cZI,h1I)
_(oXI,cZI)
var o2I=_oz(z,111,o6H,x5H,gg)
_(oXI,o2I)
_(lQI,oXI)
}
else{lQI.wxVkey=2
var c3I=_n('text')
_rz(z,c3I,'class',112,o6H,x5H,gg)
var o4I=_oz(z,113,o6H,x5H,gg)
_(c3I,o4I)
_(lQI,c3I)
}
lQI.wxXCkey=1
_(o0H,oPI)
var l5I=_n('view')
_rz(z,l5I,'class',114,o6H,x5H,gg)
var a6I=_n('view')
_rz(z,a6I,'class',115,o6H,x5H,gg)
var t7I=_n('text')
_rz(z,t7I,'class',116,o6H,x5H,gg)
var e8I=_oz(z,117,o6H,x5H,gg)
_(t7I,e8I)
_(a6I,t7I)
var b9I=_n('text')
_rz(z,b9I,'class',118,o6H,x5H,gg)
var o0I=_oz(z,119,o6H,x5H,gg)
_(b9I,o0I)
_(a6I,b9I)
_(l5I,a6I)
var xAJ=_n('view')
_rz(z,xAJ,'class',120,o6H,x5H,gg)
var oBJ=_n('text')
_rz(z,oBJ,'class',121,o6H,x5H,gg)
var fCJ=_oz(z,122,o6H,x5H,gg)
_(oBJ,fCJ)
_(xAJ,oBJ)
var cDJ=_mz(z,'button',['catchtap',123,'class',1,'data-activity',2,'data-cinema',3,'data-click',4,'data-dorder',5,'data-img',6,'data-index',7,'data-movie',8,'data-name',9,'data-order',10,'data-project',11,'data-stid',12,'data-ticket',13,'data-type',14],[],o6H,x5H,gg)
var hEJ=_oz(z,138,o6H,x5H,gg)
_(cDJ,hEJ)
_(xAJ,cDJ)
_(l5I,xAJ)
_(o0H,l5I)
cAI.wxXCkey=1
_(h9H,o0H)
}
h9H.wxXCkey=1
return f7H
}
b3H.wxXCkey=2
_2z(z,70,o4H,e,s,gg,b3H,'item','index','index')
var e2H=_v()
_(t1H,e2H)
if(_oz(z,139,e,s,gg)){e2H.wxVkey=1
var oFJ=_n('view')
_rz(z,oFJ,'class',140,e,s,gg)
var cGJ=_mz(z,'image',['class',141,'src',1],[],e,s,gg)
_(oFJ,cGJ)
var oHJ=_n('text')
_rz(z,oHJ,'class',143,e,s,gg)
var lIJ=_oz(z,144,e,s,gg)
_(oHJ,lIJ)
_(oFJ,oHJ)
_(e2H,oFJ)
}
e2H.wxXCkey=1
_(aTG,t1H)
}
var tUG=_v()
_(oRG,tUG)
if(_oz(z,145,e,s,gg)){tUG.wxVkey=1
var aJJ=_mz(z,'view',['catchtouchmove',146,'class',1],[],e,s,gg)
var tKJ=_mz(z,'view',['class',148,'data-view_bid',1,'data-view_lab',2],[],e,s,gg)
var eLJ=_n('view')
_rz(z,eLJ,'class',151,e,s,gg)
var bMJ=_mz(z,'button',['catchtap',152,'class',1,'data-tab',2,'openType',3],[],e,s,gg)
var oNJ=_mz(z,'image',['class',156,'src',1],[],e,s,gg)
_(bMJ,oNJ)
var xOJ=_n('text')
_rz(z,xOJ,'class',158,e,s,gg)
var oPJ=_oz(z,159,e,s,gg)
_(xOJ,oPJ)
_(bMJ,xOJ)
_(eLJ,bMJ)
var fQJ=_mz(z,'view',['catchtap',160,'class',1],[],e,s,gg)
var cRJ=_mz(z,'image',['class',162,'src',1],[],e,s,gg)
_(fQJ,cRJ)
var hSJ=_n('text')
_rz(z,hSJ,'class',164,e,s,gg)
var oTJ=_oz(z,165,e,s,gg)
_(hSJ,oTJ)
_(fQJ,hSJ)
_(eLJ,fQJ)
_(tKJ,eLJ)
var cUJ=_mz(z,'view',['catchtap',166,'class',1],[],e,s,gg)
var oVJ=_oz(z,168,e,s,gg)
_(cUJ,oVJ)
_(tKJ,cUJ)
_(aJJ,tKJ)
_(tUG,aJJ)
}
lSG.wxXCkey=1
lSG.wxXCkey=3
aTG.wxXCkey=1
tUG.wxXCkey=1
_(r,oRG)
_ic(x[2],e_,x[0],e,s,r,gg);
hOG.pop()
oPG.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx51_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/playyard/my-activity/index.wxml'] = [$gwx51_XC_5, './pages/playyard/my-activity/index.wxml'];else __wxAppCode__['pages/playyard/my-activity/index.wxml'] = $gwx51_XC_5( './pages/playyard/my-activity/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/playyard/my-activity/index.wxss'] = setCssToHead([[2,"./pages/playyard/component/project-select/_index.wxss"],".",[1],"my-activity .",[1],"mine-tab{background-color:#fff;left:0;position:fixed;top:0;width:100%;z-index:999}\n.",[1],"my-activity .",[1],"mine-tab,.",[1],"my-activity .",[1],"mine-tab-title{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,88],";-webkit-justify-content:center;justify-content:center}\n.",[1],"my-activity .",[1],"mine-tab-title{color:#666;-webkit-flex:1;flex:1;font-family:PingFangSC-Regular;font-size:",[0,30],"}\n.",[1],"my-activity .",[1],"mine-tab-active{color:#333;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;position:relative}\n.",[1],"my-activity .",[1],"mine-tab .",[1],"mine-tab-active::after{background:#f03d37;border-radius:",[0,4],";bottom:0;content:\x22\x22;height:",[0,6],";left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,76],"}\n.",[1],"my-activity .",[1],"nav-container{background:#fff;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin-top:",[0,88],";padding:",[0,16]," ",[0,32],"}\n.",[1],"my-activity .",[1],"nav-container .",[1],"nav-btn{background-color:#f9f9f9;border-radius:",[0,28],";color:#333;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;height:",[0,56],";line-height:",[0,56],";text-align:center;width:",[0,160],"}\n.",[1],"my-activity .",[1],"nav-container .",[1],"active{background:#fff1f1;color:#f34;font-family:PingFangSC-Semibold;font-weight:600}\n.",[1],"my-activity .",[1],"coupon-list .",[1],"coupon-list-swiper{height:100%}\n.",[1],"my-activity .",[1],"coupon-list .",[1],"coupon-list-swiper .",[1],"scroller-list{height:100%;position:relative}\n.",[1],"my-activity .",[1],"coupon-list .",[1],"coupon-list-swiper .",[1],"scroller-list .",[1],"empty-data{color:#1d0826;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;left:50%;line-height:",[0,40],";margin-top:",[0,30],";position:absolute;text-align:center;top:40%;-webkit-transform:translateX(-50%) translateY(-50%);transform:translateX(-50%) translateY(-50%)}\n.",[1],"my-activity .",[1],"coupon-list .",[1],"coupon-list-swiper .",[1],"scroller-list .",[1],"safe-bottom{height:",[0,45],"}\n.",[1],"my-activity .",[1],"coupon-list .",[1],"coupon-list-swiper .",[1],"scroller-list .",[1],"empty-icon{height:",[0,184],";width:",[0,272],"}\n.",[1],"my-activity .",[1],"together{box-sizing:border-box;height:calc(100vh - ",[0,88],");margin-top:",[0,88],";padding:",[0,30],"}\n.",[1],"my-activity .",[1],"together .",[1],"cinema-item{background:#fff;border-radius:",[0,24],";margin-bottom:",[0,24],";overflow:hidden;padding:",[0,24],";position:relative}\n.",[1],"my-activity .",[1],"together .",[1],"cinema-item:last-child{margin-bottom:0}\n.",[1],"my-activity .",[1],"together .",[1],"cinema-tag{background:rgba(29,8,38,.05);border-radius:0 ",[0,24],";color:#1d0826;font-family:PingFangSC-Medium;font-size:",[0,22],";font-weight:500;height:",[0,32],";line-height:",[0,32],";padding:",[0,4]," ",[0,18],";position:absolute;right:0;top:0}\n.",[1],"my-activity .",[1],"together .",[1],"cinema-name{color:#1d0826;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;height:",[0,42],";line-height:",[0,42],";margin-bottom:",[0,10],";max-width:",[0,544],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"my-activity .",[1],"together .",[1],"cinema-address,.",[1],"my-activity .",[1],"together .",[1],"screen-address{color:#1d0826;font-family:PingFangSC-Regular;font-size:",[0,26],";height:",[0,36],";line-height:",[0,36],";margin-bottom:",[0,30],";opacity:.7;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"my-activity .",[1],"together .",[1],"screen-cinema{max-width:3.5rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"my-activity .",[1],"together .",[1],"screen-hall{-webkit-flex:1;flex:1;margin-left:.1rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"my-activity .",[1],"together .",[1],"time-view{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:flex-start;justify-content:flex-start;margin-bottom:",[0,10],"}\n.",[1],"my-activity .",[1],"together .",[1],"people-logo,.",[1],"my-activity .",[1],"together .",[1],"time-logo{height:",[0,24],";margin-right:",[0,10],";width:",[0,24],"}\n.",[1],"my-activity .",[1],"together .",[1],"cinema-time,.",[1],"my-activity .",[1],"together .",[1],"people-initiate,.",[1],"my-activity .",[1],"together .",[1],"people-lack{color:#1d0826;font-family:PingFangSC-Regular;font-size:",[0,26],";height:",[0,36],";line-height:",[0,36],";white-space:nowrap}\n.",[1],"my-activity .",[1],"together .",[1],"people-lack{-webkit-flex:1;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"my-activity .",[1],"together .",[1],"people-initiate{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;margin-right:",[0,20],";position:relative}\n.",[1],"my-activity .",[1],"together .",[1],"people-initiate .",[1],"nick{display:inline-block;max-width:",[0,236],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"my-activity .",[1],"together .",[1],"people-initiate .",[1],"initiate{color:#1d0826;font-family:PingFangSC-Regular;font-size:",[0,26],";height:",[0,36],";line-height:",[0,36],"}\n.",[1],"my-activity .",[1],"together .",[1],"people-initiate::after{background:#d8d8d8;content:\x22\x22;height:",[0,20],";position:absolute;right:",[0,-10],";top:",[0,8],";width:",[0,2],"}\n.",[1],"my-activity .",[1],"together .",[1],"cinema-time{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"my-activity .",[1],"together .",[1],"people-view{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:flex-start;justify-content:flex-start;margin-bottom:",[0,30],"}\n.",[1],"my-activity .",[1],"together .",[1],"people-red{color:#f24;font-family:PingFangSC-Regular;font-size:",[0,26],"}\n.",[1],"my-activity .",[1],"together .",[1],"handle-view{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"my-activity .",[1],"together .",[1],"money-symbol{color:#f24;font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;height:",[0,36],";line-height:",[0,36],"}\n.",[1],"my-activity .",[1],"together .",[1],"money-amount{color:#f24;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;height:",[0,42],";line-height:",[0,42],"}\n.",[1],"my-activity .",[1],"together .",[1],"handle-right{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"my-activity .",[1],"together .",[1],"cut-time{color:rgba(29,8,38,.7);font-family:PingFangSC-Regular;font-size:",[0,26],";height:",[0,36],";line-height:",[0,36],";margin-right:",[0,16],"}\n.",[1],"my-activity .",[1],"together .",[1],"handle-btn{border:0;border-radius:",[0,38],";box-sizing:border-box;font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;height:",[0,62],";line-height:",[0,62],";padding:0;text-align:center;width:",[0,144],"}\n.",[1],"my-activity .",[1],"together .",[1],"handle-btn::after{border:none}\n.",[1],"my-activity .",[1],"together .",[1],"handle-black{background-color:#000!important;border:",[0,2]," solid #000;color:#fff}\n.",[1],"my-activity .",[1],"together .",[1],"handle-white{background-color:#fff!important;border:",[0,2]," solid #000;color:#000!important}\n.",[1],"my-activity .",[1],"together .",[1],"handle-gray{background-color:#ccc!important;border:none;color:#fff!important}\n.",[1],"popup-view{background:rgba(0,0,0,.7);top:0;z-index:1000}\n.",[1],"popup-view,.",[1],"share-view{bottom:0;left:0;position:fixed;right:0}\n.",[1],"share-view{background:#f6f6f6;z-index:1001}\n.",[1],"share-view .",[1],"choice-view{display:-webkit-flex;display:flex;padding:",[0,56]," 0}\n.",[1],"share-view .",[1],"choice-item{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center}\n.",[1],"share-view .",[1],"choice-img{height:",[0,120],";margin-bottom:",[0,16],";width:",[0,120],"}\n.",[1],"share-view .",[1],"share-friend{background-color:#f5f5f5!important}\n.",[1],"share-view .",[1],"share-friend::after{border:none}\n.",[1],"share-view .",[1],"choice-title{color:#666;font-family:PingFangSC-Regular;font-size:",[0,22],";line-height:",[0,32],"}\n.",[1],"share-view .",[1],"share-cancel{background-color:#fff;color:#333;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;padding:",[0,24]," 0 ",[0,90],";text-align:center}\n.",[1],"none-activity{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;-webkit-justify-content:center;justify-content:center}\n.",[1],"none-activity .",[1],"no-img{height:",[0,200],";margin-bottom:",[0,44],";width:",[0,200],"}\n.",[1],"none-activity .",[1],"no-text{color:#666;font-family:PingFangSC-Regular;font-size:",[0,26],";text-align:center}\n",],undefined,{path:"./pages/playyard/my-activity/index.wxss"});
}$gwx51_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51_XC_6 || [];
function gz$gwx51_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx51_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx51_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'booking-share'])
Z([3,'share-img'])
Z([3,'widthFix'])
Z([[7],[3,'shareUrl']])
Z([3,'share-btn'])
Z([3,'btn-title'])
Z([3,'saveShareImg'])
Z(z[5])
Z([3,'保存到相册'])
Z([3,'btn-msg'])
Z([3,'请先将图片保存到相册，然后再分享'])
Z([3,'dialog-sign'])
Z([3,'dialogEnsure'])
})(__WXML_GLOBAL__.ops_cached.$gwx51_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx51_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx51_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx51_XC_6=true;
var x=['./pages/playyard/my-activity/share.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx51_XC_6_1()
var aXJ=e_[x[0]].j
var tYJ=_n('view')
_rz(z,tYJ,'class',0,e,s,gg)
var eZJ=_mz(z,'image',['class',1,'mode',1,'src',2],[],e,s,gg)
_(tYJ,eZJ)
var b1J=_n('view')
_rz(z,b1J,'class',4,e,s,gg)
var o2J=_n('view')
_rz(z,o2J,'class',5,e,s,gg)
var x3J=_mz(z,'view',['catchtap',6,'class',1],[],e,s,gg)
var o4J=_oz(z,8,e,s,gg)
_(x3J,o4J)
_(o2J,x3J)
var f5J=_n('view')
_rz(z,f5J,'class',9,e,s,gg)
var c6J=_oz(z,10,e,s,gg)
_(f5J,c6J)
_(o2J,f5J)
_(b1J,o2J)
_(tYJ,b1J)
_(r,tYJ)
var h7J=_mz(z,'dialog',['customClass',11,'id',1],[],e,s,gg)
_(r,h7J)
_ic(x[1],e_,x[0],e,s,r,gg);
aXJ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx51_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/playyard/my-activity/share.wxml'] = [$gwx51_XC_6, './pages/playyard/my-activity/share.wxml'];else __wxAppCode__['pages/playyard/my-activity/share.wxml'] = $gwx51_XC_6( './pages/playyard/my-activity/share.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/playyard/my-activity/share.wxss'] = setCssToHead([".",[1],"booking-share{position:relative}\n.",[1],"booking-share .",[1],"share-img{padding-bottom:",[0,210],";width:100%}\n.",[1],"booking-share .",[1],"share-btn{background:#fff;border-radius:",[0,32]," ",[0,32]," 0 0;bottom:0;left:0;padding:",[0,24]," ",[0,30]," ",[0,88],";position:fixed;right:0}\n.",[1],"booking-share .",[1],"share-btn .",[1],"btn-title{background:#000;border-radius:",[0,44],";color:#fff;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:700;height:",[0,88],";line-height:",[0,88],";margin-bottom:",[0,10],";text-align:center;width:100%}\n.",[1],"booking-share .",[1],"share-btn .",[1],"btn-msg{color:rgba(29,8,38,.5);font-family:PingFangSC-Regular;font-size:",[0,26],";height:",[0,36],";line-height:",[0,36],";text-align:center}\n.",[1],"booking-share .",[1],"share-btn .",[1],"share-long-point{color:#666;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:700;letter-spacing:",[0,1.76],";line-height:",[0,36],";text-align:center}\n",],undefined,{path:"./pages/playyard/my-activity/share.wxss"});
}$gwx51_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51_XC_7 || [];
function gz$gwx51_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx51_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx51_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx51_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx51_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx51_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx51_XC_7=true;
var x=['./pages/playyard/pay/wxpay.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx51_XC_7_1()
var c9J=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
c9J.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx51_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/playyard/pay/wxpay.wxml'] = [$gwx51_XC_7, './pages/playyard/pay/wxpay.wxml'];else __wxAppCode__['pages/playyard/pay/wxpay.wxml'] = $gwx51_XC_7( './pages/playyard/pay/wxpay.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/playyard/pay/wxpay.wxss'] = setCssToHead([],undefined,{path:"./pages/playyard/pay/wxpay.wxss"});
}$gwx51_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51_XC_8 || [];
function gz$gwx51_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx51_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx51_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'border-color: #000'])
Z([[7],[3,'customStyle']])
Z([3,'page-container'])
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'sp-container'])
Z([3,'user'])
Z([3,'avatar'])
Z([[6],[[7],[3,'userInfo']],[3,'avatar']])
Z([3,'info'])
Z([3,'name'])
Z([a,[[6],[[7],[3,'userInfo']],[3,'nickname']]])
Z([3,'text'])
Z([3,'邀请你一起玩'])
Z([3,'ip'])
Z([3,'poster'])
Z([[6],[[7],[3,'teamDetail']],[3,'ipPoster']])
Z([3,'ip-name'])
Z([a,[[6],[[7],[3,'teamDetail']],[3,'ipName']]])
Z([3,'ip-desc'])
Z([3,'share-poster-icon'])
Z([[7],[3,'timeIcon']])
Z([a,[[6],[[7],[3,'teamDetail']],[3,'activityTime']]])
Z(z[18])
Z(z[19])
Z([[7],[3,'locationIcon']])
Z([3,'ip-desc-text'])
Z([a,[[6],[[7],[3,'teamDetail']],[3,'activityPlace']]])
Z([3,'saveImage'])
Z([3,'save'])
Z([3,'保存图片'])
Z([3,'dialog-sign'])
Z([3,'dialogEnsure'])
})(__WXML_GLOBAL__.ops_cached.$gwx51_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx51_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx51_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx51_XC_8=true;
var x=['./pages/playyard/share/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx51_XC_8_1()
var lAK=e_[x[0]].j
var aBK=_mz(z,'custom-navigation',['showBackImage',-1,'backImageStyle',0,'customStyle',1],[],e,s,gg)
_(r,aBK)
var tCK=_n('view')
_rz(z,tCK,'class',2,e,s,gg)
var eDK=_v()
_(tCK,eDK)
if(_oz(z,3,e,s,gg)){eDK.wxVkey=1
var bEK=_n('view')
_rz(z,bEK,'class',4,e,s,gg)
var oFK=_n('view')
_rz(z,oFK,'class',5,e,s,gg)
var xGK=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(oFK,xGK)
var oHK=_n('view')
_rz(z,oHK,'class',8,e,s,gg)
var fIK=_n('view')
_rz(z,fIK,'class',9,e,s,gg)
var cJK=_oz(z,10,e,s,gg)
_(fIK,cJK)
_(oHK,fIK)
var hKK=_n('text')
_rz(z,hKK,'class',11,e,s,gg)
var oLK=_oz(z,12,e,s,gg)
_(hKK,oLK)
_(oHK,hKK)
_(oFK,oHK)
_(bEK,oFK)
var cMK=_n('view')
_rz(z,cMK,'class',13,e,s,gg)
var oNK=_mz(z,'image',['class',14,'src',1],[],e,s,gg)
_(cMK,oNK)
var lOK=_n('view')
_rz(z,lOK,'class',16,e,s,gg)
var aPK=_oz(z,17,e,s,gg)
_(lOK,aPK)
_(cMK,lOK)
var tQK=_n('view')
_rz(z,tQK,'class',18,e,s,gg)
var eRK=_mz(z,'image',['class',19,'src',1],[],e,s,gg)
_(tQK,eRK)
var bSK=_n('text')
var oTK=_oz(z,21,e,s,gg)
_(bSK,oTK)
_(tQK,bSK)
_(cMK,tQK)
var xUK=_n('view')
_rz(z,xUK,'class',22,e,s,gg)
var oVK=_mz(z,'image',['class',23,'src',1],[],e,s,gg)
_(xUK,oVK)
var fWK=_n('view')
_rz(z,fWK,'class',25,e,s,gg)
var cXK=_oz(z,26,e,s,gg)
_(fWK,cXK)
_(xUK,fWK)
_(cMK,xUK)
_(bEK,cMK)
var hYK=_mz(z,'view',['bindtap',27,'class',1],[],e,s,gg)
var oZK=_oz(z,29,e,s,gg)
_(hYK,oZK)
_(bEK,hYK)
_(eDK,bEK)
}
eDK.wxXCkey=1
_(r,tCK)
var c1K=_mz(z,'dialog',['customClass',30,'id',1],[],e,s,gg)
_(r,c1K)
_ic(x[1],e_,x[0],e,s,r,gg);
lAK.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx51_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/playyard/share/index.wxml'] = [$gwx51_XC_8, './pages/playyard/share/index.wxml'];else __wxAppCode__['pages/playyard/share/index.wxml'] = $gwx51_XC_8( './pages/playyard/share/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/playyard/share/index.wxss'] = setCssToHead([".",[1],"page-container{background:url(https://obj.pipi.cn/festatic/common/media/1660549037532-sp-pagebg.png)no-repeat;background-size:100% 100%;height:",[0,1428],";padding-top:",[0,20],"}\n.",[1],"sp-container{letter-spacing:0;margin-bottom:",[0,76],";margin-left:",[0,96],"}\n.",[1],"sp-container .",[1],"user{background-image:url(https://obj.pipi.cn/festatic/common/media/1660384199241-sc-down.png);background-size:100%;box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,242],";padding:",[0,68]," ",[0,30]," ",[0,30],";width:",[0,594],"}\n.",[1],"sp-container .",[1],"user .",[1],"avatar{border-radius:50%;height:",[0,80],";margin-right:",[0,20],";width:",[0,80],"}\n.",[1],"sp-container .",[1],"user .",[1],"info{color:#1d0725;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"sp-container .",[1],"user .",[1],"info .",[1],"name{color:#1d0725;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;line-height:",[0,42],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,380],"}\n.",[1],"sp-container .",[1],"user .",[1],"info .",[1],"text{font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,34],";opacity:.7}\n.",[1],"sp-container .",[1],"ip{background:url(https://obj.pipi.cn/festatic/common/media/1660384195752-sc-up.png)no-repeat;background-color:initial;background-size:100%;border-radius:",[0,30],";box-sizing:border-box;margin-top:",[0,-70],";padding:",[0,30]," ",[0,30]," ",[0,44],";width:",[0,564],"}\n.",[1],"sp-container .",[1],"ip .",[1],"poster{border-radius:",[0,20],";height:",[0,670],";margin-bottom:",[0,30],";width:",[0,500],"}\n.",[1],"sp-container .",[1],"ip-name{color:#1d0725;font-family:PingFangSC-Medium;font-size:",[0,32],";font-weight:500;line-height:",[0,44],";margin-bottom:",[0,20],";opacity:.9;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,500],"}\n.",[1],"sp-container .",[1],"ip-desc{-webkit-align-items:center;align-items:center;color:#472453;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;line-height:1;margin-bottom:",[0,14],";opacity:.8}\n.",[1],"sp-container .",[1],"ip-desc .",[1],"share-poster-icon{-webkit-flex:none;flex:none;height:",[0,28],";margin-right:",[0,18],";width:",[0,28],"}\n.",[1],"sp-container .",[1],"ip-desc:first-child{margin-top:",[0,16],"}\n.",[1],"sp-container .",[1],"ip-desc-text{color:#472453;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;letter-spacing:0;line-height:",[0,36],";opacity:.8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,450],"}\n.",[1],"sp-container .",[1],"save{background:#000;border-radius:",[0,44],";color:#fff;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;height:",[0,88],";line-height:",[0,88],";margin-top:",[0,76],";text-align:center;width:",[0,566],"}\n",],undefined,{path:"./pages/playyard/share/index.wxss"});
}