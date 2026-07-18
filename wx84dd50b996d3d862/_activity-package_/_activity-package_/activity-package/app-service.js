var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['activity-package/auto-show0929/components/spec-card/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/auto-show0929/index.json'] = {"backgroundColor":"#330F77","backgroundColorTop":"#330F77","backgroundColorBottom":"#330F77","usingComponents":{"pageLoading":"/component/common/page-loading/index","spec-card":"./components/spec-card/index","van-popup":"../miniprogram_npm/@vant/weapp/popup/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/ball/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/business/components/address/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/business/components/award-box/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/business/components/contact-box/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/business/components/count-timer/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/business/components/devoted-card-box/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/business/components/failed-box/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/business/components/leave-box/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/business/components/login-float-box/index.json'] = {"component":true,"usingComponents":{"van-popup":"/activity-package/miniprogram_npm/@vant/weapp/popup/index","award-box":"/activity-package/business/components/award-box/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/business/components/login-guide-box/index.json'] = {"component":true,"usingComponents":{"van-popup":"/activity-package/miniprogram_npm/@vant/weapp/popup/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/business/components/lottery-card/index.json'] = {"component":true,"usingComponents":{"count-timer":"/activity-package/business/components/count-timer/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/business/components/lottery-item/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/business/components/lottery-list-share-poster/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/business/components/more-active/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/business/components/poster/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/business/components/rule-box/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/business/components/share-poster-img/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/business/components/share-poster/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/business/components/speed-log-list/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/business/components/subscribe-box/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/business/contact-officer/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/business/contact/index.json'] = {"usingComponents":{"contact-box":"/activity-package/business/components/contact-box/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/business/index/index.json'] = {"usingComponents":{"van-popup":"/activity-package/miniprogram_npm/@vant/weapp/popup/index","subscribe-box":"/activity-package/business/components/subscribe-box/index","count-timer":"/activity-package/business/components/count-timer/index","failed-box":"/activity-package/business/components/failed-box/index","rule-box":"/activity-package/business/components/rule-box/index","address":"/activity-package/business/components/address/index","poster":"/activity-package/business/components/poster/index","page-loading":"/component/common/page-loading/index","contact-box":"/activity-package/business/components/contact-box/index","app-share-popup":"/component/app-share-popup/index","share-poster":"/activity-package/business/components/share-poster/index","share-poster-img":"/activity-package/business/components/share-poster-img/index","more-active":"/activity-package/business/components/more-active/index","leave-box":"/activity-package/business/components/leave-box/index","login-float-box":"/activity-package/business/components/login-float-box/index","devoted-card-box":"/activity-package/business/components/devoted-card-box/index","login-guide-box":"/activity-package/business/components/login-guide-box/index","speed-log-list":"/activity-package/business/components/speed-log-list/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/business/list/index.json'] = {"navigationBarTextStyle":"white","usingComponents":{"page-loading":"/component/common/page-loading/index","login-float-box":"/activity-package/business/components/login-float-box/index","list-nodata":"/component/common/list-nodata/index","van-popup":"/activity-package/miniprogram_npm/@vant/weapp/popup/index","rule-box":"/activity-package/business/components/rule-box/index","login-guide-box":"/activity-package/business/components/login-guide-box/index","lottery-item":"/activity-package/business/components/lottery-item/index","lottery-list-share-poster":"/activity-package/business/components/lottery-list-share-poster/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/business/my-lottery/index.json'] = {"navigationBarTextStyle":"white","usingComponents":{"lottery-card":"/activity-package/business/components/lottery-card/index","list-nodata":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/invite-task/components/friend-item/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/invite-task/components/rule-content/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/invite-task/index.json'] = {"usingComponents":{"pageLoading":"/component/common/page-loading/index","friend-item":"./components/friend-item/index","rule-content":"./components/rule-content/index","list-nodata":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/lottery/components/address/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/lottery/components/layer-box/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/lottery/components/prize-pool/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/lottery/components/rule-box/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/lottery/index/index.json'] = {"navigationStyle":"default","navigationBarTextStyle":"white","navigationBarTitleText":"幸运大转盘","navigationBarBackgroundColor":"#FE2742","usingComponents":{"page-loading":"/component/common/page-loading/index","prize-pool":"../components/prize-pool/index","layer-box":"../components/layer-box/index","rule-box":"../components/rule-box/index","address":"../components/address/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/lottery/my-record/index.json'] = {"navigationStyle":"default","navigationBarTextStyle":"white","navigationBarTitleText":"中奖记录","navigationBarBackgroundColor":"#FE2742","usingComponents":{"page-loading":"/component/common/page-loading/index","layer-box":"../components/layer-box/index","address":"../components/address/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/luckybox/components/address/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/luckybox/components/player/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/luckybox/components/pop/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/luckybox/index/index.json'] = {"backgroundColorTop":"#3badff","usingComponents":{"van-popup":"/activity-package/miniprogram_npm/@vant/weapp/popup/index","van-toast":"/activity-package/miniprogram_npm/@vant/weapp/toast/index","address":"../components/address/index","player":"../components/player/index","pop":"../components/pop/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/luckybox/record/index.json'] = {"backgroundColorTop":"#3badff","usingComponents":{"van-popup":"/activity-package/miniprogram_npm/@vant/weapp/popup/index","list-nodata":"/component/common/list-nodata/index","address":"../components/address/index","pop":"../components/pop/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/miniprogram_npm/@vant/weapp/count-down/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/miniprogram_npm/@vant/weapp/icon/index.json'] = {"component":true,"usingComponents":{"van-info":"../info/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/miniprogram_npm/@vant/weapp/info/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/miniprogram_npm/@vant/weapp/loading/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/miniprogram_npm/@vant/weapp/overlay/index.json'] = {"component":true,"usingComponents":{"van-transition":"../transition/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/miniprogram_npm/@vant/weapp/popup/index.json'] = {"component":true,"usingComponents":{"van-icon":"../icon/index","van-overlay":"../overlay/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/miniprogram_npm/@vant/weapp/toast/index.json'] = {"component":true,"usingComponents":{"van-icon":"../icon/index","van-loading":"../loading/index","van-overlay":"../overlay/index","van-transition":"../transition/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/miniprogram_npm/@vant/weapp/transition/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/shouxian/index.json'] = {"navigationStyle":"default","navigationBarTextStyle":"white","navigationBarTitleText":"限时领免费洗车","navigationBarBackgroundColor":"#000000","usingComponents":{"page-loading":"/component/common/page-loading/index","pa-button":"./pa-button/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/shouxian/pa-button/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/sinopec/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/topic/index.json'] = {"usingComponents":{"app-loading":"/component/common/page-loading/index","van-popup":"../miniprogram_npm/@vant/weapp/popup/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/welfare/cash-out/index.json'] = {"usingComponents":{"vant-icon":"/activity-package/miniprogram_npm/@vant/weapp/icon/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/welfare/components/auto-banner/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/welfare/components/auto-good/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/welfare/components/auto-goods/index.json'] = {"component":true,"usingComponents":{"van-count-down":"/activity-package/miniprogram_npm/@vant/weapp/count-down/index","auto-good":"../auto-good/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/welfare/components/auto-kaka/index.json'] = {"component":true,"usingComponents":{"auto-steps-task":"/activity-package/welfare/components/auto-steps-task/index","vant-icon":"/activity-package/miniprogram_npm/@vant/weapp/icon/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/welfare/components/auto-rule/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/welfare/components/auto-sign-in/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/welfare/components/auto-steps-bubble/index.json'] = {"component":true,"usingComponents":{"auto-steps-task":"../auto-steps-task/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/welfare/components/auto-steps-task/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/welfare/components/auto-steps/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/welfare/components/coupon-goods/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/welfare/components/order-goods/index.json'] = {"component":true,"usingComponents":{"store-address":"/component/activity/store-address/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/welfare/components/store-goods/index.json'] = {"component":true,"usingComponents":{"exchange-box":"/component/activity/exchange-box/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/welfare/components/store-notice/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/welfare/goods/goods-real/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/welfare/goods/goods-virtual/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/welfare/goods/index.json'] = {"navigationBarTextStyle":"white","usingComponents":{"exchange-box":"/component/activity/exchange-box/index","page-loading":"/component/common/page-loading/index","list-nodata":"/component/common/list-nodata/index","goods-virtual":"./goods-virtual/index","goods-real":"./goods-real/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/welfare/index/index.json'] = {"disableScroll":true,"backgroundColorTop":"#4770FF","usingComponents":{"van-toast":"/activity-package/miniprogram_npm/@vant/weapp/toast/index","van-popup":"/activity-package/miniprogram_npm/@vant/weapp/popup/index","vant-icon":"/activity-package/miniprogram_npm/@vant/weapp/icon/index","gift-for-success":"/component/activity/gift-for-success/index","auto-steps-bubble":"../components/auto-steps-bubble/index","exchange-box":"/component/activity/exchange-box/index","task-item":"/component/activity/task-item/index","auto-sign-in":"../components/auto-sign-in/index","auto-banner":"../components/auto-banner/index","auto-goods":"../components/auto-goods/index","auto-steps":"../components/auto-steps/index","auto-kaka":"../components/auto-kaka/index","auto-rule":"../components/auto-rule/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/welfare/my-order/index.json'] = {"navigationBarTextStyle":"white","usingComponents":{"page-loading":"/component/common/page-loading/index","list-nodata":"/component/common/list-nodata/index","order-goods":"../components/order-goods/index","coupon-goods":"../components/coupon-goods/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/welfare/my-record/index.json'] = {"usingComponents":{"van-toast":"/activity-package/miniprogram_npm/@vant/weapp/toast/index","page-loading":"/component/common/page-loading/index","list-nodata":"/component/common/list-nodata/index","vant-icon":"/activity-package/miniprogram_npm/@vant/weapp/icon/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/welfare/rule-detail/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['activity-package/welfare/store/index.json'] = {"usingComponents":{"van-toast":"/activity-package/miniprogram_npm/@vant/weapp/toast/index","van-count-down":"/activity-package/miniprogram_npm/@vant/weapp/count-down/index","vant-icon":"/activity-package/miniprogram_npm/@vant/weapp/icon/index","gift-for-success":"/component/activity/gift-for-success/index","list-nodata":"/component/common/list-nodata/index","store-notice":"../components/store-notice/index","store-goods":"../components/store-goods/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2 || [];
__WXML_GLOBAL__.ops_set.$gwx2=z;
__WXML_GLOBAL__.ops_init.$gwx2=true;
var nv_require=function(){var nnm={"p_./activity-package/miniprogram_npm/@vant/weapp/popup/index.wxs":np_0,"p_./activity-package/miniprogram_npm/@vant/weapp/wxs/add-unit.wxs":np_1,"p_./activity-package/miniprogram_npm/@vant/weapp/wxs/array.wxs":np_2,"p_./activity-package/miniprogram_npm/@vant/weapp/wxs/bem.wxs":np_3,"p_./activity-package/miniprogram_npm/@vant/weapp/wxs/memoize.wxs":np_4,"p_./activity-package/miniprogram_npm/@vant/weapp/wxs/object.wxs":np_5,"p_./activity-package/miniprogram_npm/@vant/weapp/wxs/utils.wxs":np_6,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./activity-package/miniprogram_npm/@vant/weapp/icon/index.wxml']={};
f_['./activity-package/miniprogram_npm/@vant/weapp/icon/index.wxml']['utils'] =f_['./activity-package/miniprogram_npm/@vant/weapp/wxs/utils.wxs'] || nv_require("p_./activity-package/miniprogram_npm/@vant/weapp/wxs/utils.wxs");
f_['./activity-package/miniprogram_npm/@vant/weapp/icon/index.wxml']['utils']();

f_['./activity-package/miniprogram_npm/@vant/weapp/info/index.wxml']={};
f_['./activity-package/miniprogram_npm/@vant/weapp/info/index.wxml']['utils'] =f_['./activity-package/miniprogram_npm/@vant/weapp/wxs/utils.wxs'] || nv_require("p_./activity-package/miniprogram_npm/@vant/weapp/wxs/utils.wxs");
f_['./activity-package/miniprogram_npm/@vant/weapp/info/index.wxml']['utils']();

f_['./activity-package/miniprogram_npm/@vant/weapp/loading/index.wxml']={};
f_['./activity-package/miniprogram_npm/@vant/weapp/loading/index.wxml']['utils'] =f_['./activity-package/miniprogram_npm/@vant/weapp/wxs/utils.wxs'] || nv_require("p_./activity-package/miniprogram_npm/@vant/weapp/wxs/utils.wxs");
f_['./activity-package/miniprogram_npm/@vant/weapp/loading/index.wxml']['utils']();

f_['./activity-package/miniprogram_npm/@vant/weapp/popup/index.wxml']={};
f_['./activity-package/miniprogram_npm/@vant/weapp/popup/index.wxml']['utils'] =f_['./activity-package/miniprogram_npm/@vant/weapp/wxs/utils.wxs'] || nv_require("p_./activity-package/miniprogram_npm/@vant/weapp/wxs/utils.wxs");
f_['./activity-package/miniprogram_npm/@vant/weapp/popup/index.wxml']['utils']();
f_['./activity-package/miniprogram_npm/@vant/weapp/popup/index.wxml']['computed'] =f_['./activity-package/miniprogram_npm/@vant/weapp/popup/index.wxs'] || nv_require("p_./activity-package/miniprogram_npm/@vant/weapp/popup/index.wxs");
f_['./activity-package/miniprogram_npm/@vant/weapp/popup/index.wxml']['computed']();

f_['./activity-package/miniprogram_npm/@vant/weapp/popup/index.wxs'] = nv_require("p_./activity-package/miniprogram_npm/@vant/weapp/popup/index.wxs");
function np_0(){var nv_module={nv_exports:{}};function nv_overlayStyle(nv_data){var nv_style = '';if (nv_data.nv_position === 'center'){return(['display: flex','justify-content: center','align-items: center'].nv_join(';'))};if (nv_data.nv_position === 'top'){return(['display: flex','align-items: flex-start'].nv_join(';'))};if (nv_data.nv_position === 'bottom'){return(['display: flex','align-items: flex-end'].nv_join(';'))};if (nv_data.nv_position === 'right'){return(['display: flex','justify-content: flex-end'].nv_join(';'))};if (nv_data.nv_position === 'left'){return(['display: flex','justify-content: flex-start'].nv_join(';'))};return(nv_style)};nv_module.nv_exports = ({nv_overlayStyle:nv_overlayStyle,});return nv_module.nv_exports;}

f_['./activity-package/miniprogram_npm/@vant/weapp/wxs/add-unit.wxs'] = nv_require("p_./activity-package/miniprogram_npm/@vant/weapp/wxs/add-unit.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_REGEXP = nv_getRegExp('^\x5cd+(\x5c.\x5cd+)?$');function nv_addUnit(nv_value){if (nv_value == null){return(undefined)};return(nv_REGEXP.nv_test('' + nv_value) ? nv_value + 'px':nv_value)};nv_module.nv_exports = ({nv_addUnit:nv_addUnit,});return nv_module.nv_exports;}

f_['./activity-package/miniprogram_npm/@vant/weapp/wxs/array.wxs'] = nv_require("p_./activity-package/miniprogram_npm/@vant/weapp/wxs/array.wxs");
function np_2(){var nv_module={nv_exports:{}};function nv_isArray(nv_array){return(nv_array && nv_array.nv_constructor === 'Array')};nv_module.nv_exports.nv_isArray = nv_isArray;return nv_module.nv_exports;}

f_['./activity-package/miniprogram_npm/@vant/weapp/wxs/bem.wxs'] = nv_require("p_./activity-package/miniprogram_npm/@vant/weapp/wxs/bem.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_array = nv_require('p_./activity-package/miniprogram_npm/@vant/weapp/wxs/array.wxs')();var nv_object = nv_require('p_./activity-package/miniprogram_npm/@vant/weapp/wxs/object.wxs')();var nv_PREFIX = 'van-';function nv_join(nv_name,nv_mods){nv_name = nv_PREFIX + nv_name;nv_mods = nv_mods.nv_map((function (nv_mod){return(nv_name + '--' + nv_mod)}));nv_mods.nv_unshift(nv_name);return(nv_mods.nv_join(' '))};function nv_traversing(nv_mods,nv_conf){if (!nv_conf){return};if (typeof nv_conf === 'string' || typeof nv_conf === 'number'){nv_mods.nv_push(nv_conf)} else if (nv_array.nv_isArray(nv_conf)){nv_conf.nv_forEach((function (nv_item){nv_traversing(nv_mods,nv_item)}))} else if (typeof nv_conf === 'object'){nv_object.nv_keys(nv_conf).nv_forEach((function (nv_key){nv_conf[((nt_0=(nv_key),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] && nv_mods.nv_push(nv_key)}))}};function nv_bem(nv_name,nv_conf){var nv_mods = [];nv_traversing(nv_mods,nv_conf);return(nv_join(nv_name,nv_mods))};nv_module.nv_exports.nv_bem = nv_bem;return nv_module.nv_exports;}

f_['./activity-package/miniprogram_npm/@vant/weapp/wxs/memoize.wxs'] = nv_require("p_./activity-package/miniprogram_npm/@vant/weapp/wxs/memoize.wxs");
function np_4(){var nv_module={nv_exports:{}};function nv_isPrimitive(nv_value){var nv_type = typeof nv_value;return((nv_type === 'boolean' || nv_type === 'number' || nv_type === 'string' || nv_type === 'undefined' || nv_value === null))};function nv_call(nv_fn,nv_args){if (nv_args.nv_length === 2){return(nv_fn(nv_args[(0)],nv_args[(1)]))};if (nv_args.nv_length === 1){return(nv_fn(nv_args[(0)]))};return(nv_fn())};function nv_serializer(nv_args){if (nv_args.nv_length === 1 && nv_isPrimitive(nv_args[(0)])){return(nv_args[(0)])};var nv_obj = ({});for(var nv_i = 0;nv_i < nv_args.nv_length;nv_i++){nv_obj[((nt_5=('key' + nv_i),null==nt_5?undefined:'number'=== typeof nt_5?nt_5:"nv_"+nt_5))] = nv_args[((nt_6=(nv_i),null==nt_6?undefined:'number'=== typeof nt_6?nt_6:"nv_"+nt_6))]};return(nv_JSON.nv_stringify(nv_obj))};function nv_memoize(nv_fn){arguments.nv_length=arguments.length;var nv_cache = ({});return((function (){arguments.nv_length=arguments.length;var nv_key = nv_serializer(arguments);if (nv_cache[((nt_7=(nv_key),null==nt_7?undefined:'number'=== typeof nt_7?nt_7:"nv_"+nt_7))] === undefined){nv_cache[((nt_8=(nv_key),null==nt_8?undefined:'number'=== typeof nt_8?nt_8:"nv_"+nt_8))] = nv_call(nv_fn,arguments)};return(nv_cache[((nt_9=(nv_key),null==nt_9?undefined:'number'=== typeof nt_9?nt_9:"nv_"+nt_9))])}))};nv_module.nv_exports.nv_memoize = nv_memoize;return nv_module.nv_exports;}

f_['./activity-package/miniprogram_npm/@vant/weapp/wxs/object.wxs'] = nv_require("p_./activity-package/miniprogram_npm/@vant/weapp/wxs/object.wxs");
function np_5(){var nv_module={nv_exports:{}};var nv_REGEXP = nv_getRegExp('{|}|\x22','g');function nv_keys(nv_obj){return(nv_JSON.nv_stringify(nv_obj).nv_replace(nv_REGEXP,'').nv_split(',').nv_map((function (nv_item){return(nv_item.nv_split(':')[(0)])})))};nv_module.nv_exports.nv_keys = nv_keys;return nv_module.nv_exports;}

f_['./activity-package/miniprogram_npm/@vant/weapp/wxs/utils.wxs'] = nv_require("p_./activity-package/miniprogram_npm/@vant/weapp/wxs/utils.wxs");
function np_6(){var nv_module={nv_exports:{}};var nv_bem = nv_require('p_./activity-package/miniprogram_npm/@vant/weapp/wxs/bem.wxs')().nv_bem;var nv_memoize = nv_require('p_./activity-package/miniprogram_npm/@vant/weapp/wxs/memoize.wxs')().nv_memoize;var nv_addUnit = nv_require('p_./activity-package/miniprogram_npm/@vant/weapp/wxs/add-unit.wxs')().nv_addUnit;nv_module.nv_exports = ({nv_bem:nv_memoize(nv_bem),nv_memoize:nv_memoize,nv_addUnit:nv_addUnit,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx2();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("activity-package/api/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.shareback=exports.setUserAddress=exports.setTvLotteryCount=exports.setSubcribenotify=exports.setShareLottery=exports.setLotteryClick=exports.setLotteryAddress=exports.setLogisticsOrder=exports.setAddress=exports.lotteryActionByIntegral=exports.lotteryAction=exports.lottertSuccessUsers=exports.grantProduct=exports.getusercardcount=exports.getsharecode=exports.getUserRecord=exports.getUserLotteryCount=exports.getUserCard=exports.getTvLotteryCount=exports.getTopicResult=exports.getSubscribeState=exports.getRecommendActiveList=exports.getPASXResult=exports.getMyLotteryList=exports.getLotteryPrizeList=exports.getLotteryList=exports.getLotteryDetails=exports.checkUserLotteryCount=void 0;var t=require("../../@babel/runtime/helpers/slicedToArray"),e=function(t,e){if(!e&&t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var r=o(e);if(r&&r.has(t))return r.get(t);var n={},s=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in t)if("default"!==i&&Object.prototype.hasOwnProperty.call(t,i)){var c=s?Object.getOwnPropertyDescriptor(t,i):null;c&&(c.get||c.set)?Object.defineProperty(n,i,c):n[i]=t[i]}n.default=t,r&&r.set(t,n);return n}(require("../utils/openApiMethod.js")),r=require("../utils/reqMethod.js");function o(t){if("function"!=typeof WeakMap)return null;var e=new WeakMap,r=new WeakMap;return(o=function(t){return t?r:e})(t)}var n=function(){var r=Array.from(arguments),o=t(r,4),n=o[0],s=o[1],i=o[2],c=void 0===i?{}:i,a=o[3],p=void 0===a?{}:a,u={};"POST"===n.toLocaleUpperCase()&&(u["Content-Type"]="application/x-www-form-urlencoded; charset=UTF-8");var y=Object.assign({baseUrl:"https://openapi.autohome.com.cn/autohome/openapi2/cloud/bdp",appKey:"lightapp@Sign20201124",url:s,method:n,params:c,header:u},p);return(0,e.default)(y)},s=function(){var e=Array.from(arguments),o=t(e,4),n=o[0],s=o[1],i=o[2],c=void 0===i?{}:i,a=o[3],p=void 0===a?{}:a,u={};"POST"===n.toLocaleUpperCase()&&(u["Content-Type"]="application/x-www-form-urlencoded; charset=UTF-8");var y=Object.assign({baseUrl:"https://openapi.autohome.com.cn/autohome",appKey:"lightapp@Sign20201124",url:s,method:n,params:c,header:u},p);return(0,r.openapi1)(y)},i=function(){var r=Array.from(arguments),o=t(r,4),n=o[0],s=o[1],i=o[2],c=void 0===i?{}:i,a=o[3],p=void 0===a?{}:a,u={};"POST"===n.toLocaleUpperCase()&&(u["Content-Type"]="application/x-www-form-urlencoded; charset=UTF-8");var y=Object.assign({baseUrl:"https://lapp.api.autohome.com.cn/openapi2/cloud/bdp/autohome",appkey:"@h784jsd98^77HJKJ&",url:s,method:n,params:c,header:u},p);return(0,e.busMethod)(y)};exports.setTvLotteryCount=function(t){return n("GET","/commonactivity/give_lottery",t)},exports.getTvLotteryCount=function(t){return n("GET","/commonactivity/getRemainLotteryCount",t)},exports.getUserLotteryCount=function(t){return n("GET","/commonactivity/getRemainLotteryCount",t)},exports.getLotteryPrizeList=function(t){return n("GET","/commonactivity/getlotteryprize",t)},exports.lotteryAction=function(t){return n("POST","/commonactivity/lottery",t)},exports.setUserAddress=function(t){return n("POST","/commonactivity/submitAddress",t)},exports.getUserRecord=function(t){return n("GET","/commonactivity/getWinPrizeRecord",t)},exports.lottertSuccessUsers=function(t){return n("GET","/commonactivity/get_siginin_win_record",t)},exports.checkUserLotteryCount=function(t){return n("GET","/commonactivity/check_lotterycount",t,{checkCode:!0})},exports.lotteryActionByIntegral=function(t){return n("POST","/commonactivity/lottery_by_integral",t)},exports.getPASXResult=function(r){return function(){var r=Array.from(arguments),o=t(r,4),n=o[0],s=o[1],i=o[2],c=void 0===i?{}:i,a=o[3],p=void 0===a?{}:a,u={};"POST"===n.toLocaleUpperCase()&&(u["Content-Type"]="application/x-www-form-urlencoded; charset=UTF-8");var y=Object.assign({baseUrl:"https://openapi.autohome.com.cn/autohome/openapi2/cloud/bdp/pingan",appKey:"lightapp@Sign20201124",url:s,method:n,params:c,header:u},p);return(0,e.req4pa)(y)}("POST","/shouxian/reward",r)},exports.getTopicResult=function(t){return s("GET","/qing/lottery/getResultInfo",t)},exports.setAddress=function(t){return s("POST","/qing/lottery/setAddress",t)},exports.setLogisticsOrder=function(t){return s("POST","/qing/lottery/setLogisticsOrder",t)},exports.getLotteryDetails=function(t){return i("POST","/zerolottery/getZeroLottery2Info",t)},exports.setLotteryClick=function(t){return i("POST","/zerolottery/lottery",t)},exports.setShareLottery=function(t){return i("POST","/alipay/sharelottery2",t)},exports.shareback=function(t){return i("GET","/commonactivity/zerolpttery/shareback\n",t)},exports.getMyLotteryList=function(t){return i("GET","/zerolottery/getListByBeenLottery",t)},exports.setLotteryAddress=function(t){return i("POST","/alipay/lottery2order",t)},exports.getLotteryList=function(t){return i("POST","/zerolottery/getLotteryListByType",t)},exports.setSubcribenotify=function(t){return i("POST","/alipay/lottery2subcribenotify",t)},exports.getSubscribeState=function(t){return i("POST","/alipay/getlottery2subcribenotify",t)},exports.getRecommendActiveList=function(t){return i("GET","/alipay/rcmlottery2list",t)},exports.getusercardcount=function(t){return i("GET","/commonactivity/zerolpttery/getusercardcount",t)},exports.getsharecode=function(t){return i("GET","/commonactivity/zerolpttery/getsharecode",t)},exports.getUserCard=function(t){return i("POST","/zerolottery/getUserCardCount",t)},exports.grantProduct=function(t){return i("POST","/zerolottery/grantProduct",t)};
},{isPage:false,isComponent:false,currentFile:'activity-package/api/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("activity-package/business/util/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.todaySharedCountHandle=function(u){try{var a=(0,e.default)().format("YYYYMMDD");t.default.get(t.default.lotteryTodaySharedCount).then((function(e){e&&e.time==a?e.count+1>=3?e.receive||(u.selectComponent("#myFloat").finishShareTask(),t.default.put(t.default.lotteryTodaySharedCount,{time:a,count:e.count+1,receive:!0},-1)):t.default.put(t.default.lotteryTodaySharedCount,{time:a,count:e.count+1},-1):t.default.put(t.default.lotteryTodaySharedCount,{time:a,count:1},-1)})).catch((function(){t.default.put(t.default.lotteryTodaySharedCount,{time:a,count:1},-1)}))}catch(t){}};var t=u(require("../../../utils/cache/cacheutil.js")),e=u(require("../../../utils/dayjs.js"));function u(t){return t&&t.__esModule?t:{default:t}}
},{isPage:false,isComponent:false,currentFile:'activity-package/business/util/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("activity-package/miniprogram_npm/@vant/weapp/common/component.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.VantComponent=void 0;var e=require("../mixins/basic"),n={ancestor:{linked:function(e){this.parent=e},unlinked:function(){this.parent=null}},descendant:{linked:function(e){this.children=this.children||[],this.children.push(e)},unlinked:function(e){this.children=(this.children||[]).filter((function(n){return n!==e}))}}};exports.VantComponent=function(i){void 0===i&&(i={});var t,s,r,a={};t=i,s=a,r={data:"data",props:"properties",mixins:"behaviors",methods:"methods",beforeCreate:"created",created:"attached",mounted:"ready",relations:"relations",destroyed:"detached",classes:"externalClasses"},Object.keys(r).forEach((function(e){t[e]&&(s[r[e]]=t[e])}));var o=i.relation;o&&function(e,i,t){var s,r=t.type,a=t.name,o=t.linked,d=t.unlinked,l=t.linkChanged,c=i.beforeCreate,h=i.destroyed;"descendant"===r&&(e.created=function(){c&&c.bind(this)(),this.children=this.children||[]},e.detached=function(){this.children=[],h&&h.bind(this)()}),e.relations=Object.assign(e.relations||{},((s={})["../"+a+"/index"]={type:r,linked:function(e){n[r].linked.bind(this)(e),o&&o.bind(this)(e)},linkChanged:function(e){l&&l.bind(this)(e)},unlinked:function(e){n[r].unlinked.bind(this)(e),d&&d.bind(this)(e)}},s))}(a,i,o),a.externalClasses=a.externalClasses||[],a.externalClasses.push("custom-class"),a.behaviors=a.behaviors||[],a.behaviors.push(e.basic),i.field&&a.behaviors.push("wx://form-field"),a.properties&&Object.keys(a.properties).forEach((function(e){Array.isArray(a.properties[e])&&(a.properties[e]=null)})),a.options={multipleSlots:!0,addGlobalClass:!0},Component(a)};
},{isPage:false,isComponent:false,currentFile:'activity-package/miniprogram_npm/@vant/weapp/common/component.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("activity-package/miniprogram_npm/@vant/weapp/common/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../../@babel/runtime/helpers/typeof");Object.defineProperty(exports,"__esModule",{value:!0}),exports.getAllRect=exports.getRect=exports.pickExclude=exports.requestAnimationFrame=exports.addUnit=exports.getSystemInfoSync=exports.nextTick=exports.range=exports.isObj=exports.isDef=void 0;var t,n=require("./validator");function r(e){return null!=e}function i(e){setTimeout((function(){e()}),1e3/30)}function o(){return null==t&&(t=wx.getSystemInfoSync()),t}exports.isDef=r,exports.isObj=function(t){var n=e(t);return null!==t&&("object"===n||"function"===n)},exports.range=function(e,t,n){return Math.min(Math.max(e,t),n)},exports.nextTick=i,exports.getSystemInfoSync=o,exports.addUnit=function(e){if(r(e))return e=String(e),n.isNumber(e)?e+"px":e},exports.requestAnimationFrame=function(e){return"devtools"===o().platform?i(e):wx.createSelectorQuery().selectViewport().boundingClientRect().exec((function(){e()}))},exports.pickExclude=function(e,t){return n.isPlainObject(e)?Object.keys(e).reduce((function(n,r){return t.includes(r)||(n[r]=e[r]),n}),{}):{}},exports.getRect=function(e){var t=this;return new Promise((function(n){wx.createSelectorQuery().in(t).select(e).boundingClientRect().exec((function(e){return void 0===e&&(e=[]),n(e[0])}))}))},exports.getAllRect=function(e){var t=this;return new Promise((function(n){wx.createSelectorQuery().in(t).selectAll(e).boundingClientRect().exec((function(e){return void 0===e&&(e=[]),n(e[0])}))}))};
},{isPage:false,isComponent:false,currentFile:'activity-package/miniprogram_npm/@vant/weapp/common/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("activity-package/miniprogram_npm/@vant/weapp/common/validator.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/typeof");function t(e){return"function"==typeof e}function r(t){return null!==t&&"object"===e(t)&&!Array.isArray(t)}Object.defineProperty(exports,"__esModule",{value:!0}),exports.isVideoUrl=exports.isImageUrl=exports.isBoolean=exports.isNumber=exports.isObj=exports.isDef=exports.isPromise=exports.isPlainObject=exports.isFunction=void 0,exports.isFunction=t,exports.isPlainObject=r,exports.isPromise=function(e){return r(e)&&t(e.then)&&t(e.catch)},exports.isDef=function(e){return null!=e},exports.isObj=function(t){var r=e(t);return null!==t&&("object"===r||"function"===r)},exports.isNumber=function(e){return/^\d+(\.\d+)?$/.test(e)},exports.isBoolean=function(e){return"boolean"==typeof e};var o=/\.(jpeg|jpg|gif|png|svg|webp|jfif|bmp|dpg)/i,s=/\.(mp4|mpg|mpeg|dat|asf|avi|rm|rmvb|mov|wmv|flv|mkv)/i;exports.isImageUrl=function(e){return o.test(e)},exports.isVideoUrl=function(e){return s.test(e)};
},{isPage:false,isComponent:false,currentFile:'activity-package/miniprogram_npm/@vant/weapp/common/validator.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("activity-package/miniprogram_npm/@vant/weapp/count-down/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,r){void 0===r&&(r=2);for(var o=e+"";o.length<r;)o="0"+o;return o}Object.defineProperty(exports,"__esModule",{value:!0}),exports.isSameSecond=exports.parseFormat=exports.parseTimeData=void 0;exports.parseTimeData=function(e){return{days:Math.floor(e/864e5),hours:Math.floor(e%864e5/36e5),minutes:Math.floor(e%36e5/6e4),seconds:Math.floor(e%6e4/1e3),milliseconds:Math.floor(e%1e3)}},exports.parseFormat=function(r,o){var s=o.days,t=o.hours,a=o.minutes,n=o.seconds,i=o.milliseconds;return-1===r.indexOf("DD")?t+=24*s:r=r.replace("DD",e(s)),-1===r.indexOf("HH")?a+=60*t:r=r.replace("HH",e(t)),-1===r.indexOf("mm")?n+=60*a:r=r.replace("mm",e(a)),-1===r.indexOf("ss")?i+=1e3*n:r=r.replace("ss",e(n)),r.replace("SSS",e(i,3))},exports.isSameSecond=function(e,r){return Math.floor(e/1e3)===Math.floor(r/1e3)};
},{isPage:false,isComponent:false,currentFile:'activity-package/miniprogram_npm/@vant/weapp/count-down/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("activity-package/miniprogram_npm/@vant/weapp/mixins/basic.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.basic=void 0,exports.basic=Behavior({methods:{$emit:function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];this.triggerEvent.apply(this,e)},set:function(e,t){return this.setData(e,t),new Promise((function(e){return wx.nextTick(e)}))},getRect:function(e,t){var r=this;return new Promise((function(n){wx.createSelectorQuery().in(r)[t?"selectAll":"select"](e).boundingClientRect((function(e){t&&Array.isArray(e)&&e.length&&n(e),!t&&e&&n(e)})).exec()}))}}});
},{isPage:false,isComponent:false,currentFile:'activity-package/miniprogram_npm/@vant/weapp/mixins/basic.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("activity-package/miniprogram_npm/@vant/weapp/mixins/transition.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.transition=void 0;var e=require("../common/utils"),t=function(e){return{enter:"van-"+e+"-enter van-"+e+"-enter-active enter-class enter-active-class","enter-to":"van-"+e+"-enter-to van-"+e+"-enter-active enter-to-class enter-active-class",leave:"van-"+e+"-leave van-"+e+"-leave-active leave-class leave-active-class","leave-to":"van-"+e+"-leave-to van-"+e+"-leave-active leave-to-class leave-active-class"}};exports.transition=function(a){return Behavior({properties:{customStyle:String,show:{type:Boolean,value:a,observer:"observeShow"},duration:{type:null,value:300,observer:"observeDuration"},name:{type:String,value:"fade"}},data:{type:"",inited:!1,display:!1},methods:{observeShow:function(e,t){e!==t&&(e?this.enter():this.leave())},enter:function(){var a=this,n=this.data,s=n.duration,i=n.name,r=t(i),o=e.isObj(s)?s.enter:s;this.status="enter",this.$emit("before-enter"),e.requestAnimationFrame((function(){a.checkStatus("enter"),a.$emit("enter"),a.setData({inited:!0,display:!0,classes:r.enter,currentDuration:o}),e.requestAnimationFrame((function(){a.checkStatus("enter"),a.transitionEnded=!1,a.setData({classes:r["enter-to"]})}))}))},leave:function(){var a=this;if(this.data.display){var n=this.data,s=n.duration,i=n.name,r=t(i),o=e.isObj(s)?s.leave:s;this.status="leave",this.$emit("before-leave"),e.requestAnimationFrame((function(){a.checkStatus("leave"),a.$emit("leave"),a.setData({classes:r.leave,currentDuration:o}),e.requestAnimationFrame((function(){a.checkStatus("leave"),a.transitionEnded=!1,setTimeout((function(){return a.onTransitionEnd()}),o),a.setData({classes:r["leave-to"]})}))}))}},checkStatus:function(e){if(e!==this.status)throw new Error("incongruent status: "+e)},onTransitionEnd:function(){if(!this.transitionEnded){this.transitionEnded=!0,this.$emit("after-"+this.status);var e=this.data,t=e.show,a=e.display;!t&&a&&this.setData({display:!1})}}}})};
},{isPage:false,isComponent:false,currentFile:'activity-package/miniprogram_npm/@vant/weapp/mixins/transition.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("activity-package/miniprogram_npm/@vant/weapp/toast/toast.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(){return(e=Object.assign||function(e){for(var t,n=1,o=arguments.length;n<o;n++)for(var r in t=arguments[n])Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);return e}).apply(this,arguments)};Object.defineProperty(exports,"__esModule",{value:!0});var t=require("../common/utils"),n={type:"text",mask:!1,message:"",show:!0,zIndex:1e3,duration:2e3,position:"middle",forbidClick:!1,loadingType:"circular",selector:"#van-toast"},o=[],r=e({},n);function s(e){return t.isObj(e)?e:{message:e}}function i(t){var n,i=e(e({},r),s(t)),a=(i.context||(n=getCurrentPages())[n.length-1]).selectComponent(i.selector);if(a)return delete i.context,delete i.selector,a.clear=function(){a.setData({show:!1}),i.onClose&&i.onClose()},o.push(a),a.setData(i),clearTimeout(a.timer),i.duration>0&&(a.timer=setTimeout((function(){a.clear(),o=o.filter((function(e){return e!==a}))}),i.duration)),a;console.warn("未找到 van-toast 节点，请确认 selector 及 context 是否正确")}var a=function(t){return function(n){return i(e({type:t},s(n)))}};i.loading=a("loading"),i.success=a("success"),i.fail=a("fail"),i.clear=function(){o.forEach((function(e){e.clear()})),o=[]},i.setDefaultOptions=function(e){Object.assign(r,e)},i.resetDefaultOptions=function(){r=e({},n)},exports.default=i;
},{isPage:false,isComponent:false,currentFile:'activity-package/miniprogram_npm/@vant/weapp/toast/toast.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("activity-package/utils/const.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.version=exports._appid=void 0;exports._appid="car",exports.version="0.0.2";
},{isPage:false,isComponent:false,currentFile:'activity-package/utils/const.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("activity-package/utils/helper.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.isLogin=exports.goLogin=exports.getUserInfo=exports.getUserAvatar=exports.getOpenId=exports.getDesc=void 0;var e,t=(e=require("../../service/user.js"))&&e.__esModule?e:{default:e};var n=["让我们一起加油吧","为了哥哥~奥利给给给~","你一张我一张 我们一起抢一张","锦鲤赋予你力量吧"],a=(exports.getDesc=function(){var e=Math.floor(Math.random()*n.length);return n[e]},exports.getUserAvatar=function(e){var t="https://x.autoimg.cn/news/miniprogram/touxiang2.png";return e.head_image_url?-1===e.head_image_url.indexOf("http://")&&-1===e.head_image_url.indexOf("https://")?t:e.head_image_url:t},""),r=exports.getUserInfo=function(){return new Promise((function(e){var n=t.default.getUser();n&&n.userid&&(a={userid:n.userid,session:n.session,nickname:n.nickname,headimage:n.headimage||"https://x.autoimg.cn/news/miniprogram/touxiang2.png"},e(a)),setTimeout((function(){var t=wx.getStorageSync("cachekey.userinfo");a=t&&t.data?{userid:t.data.userid,session:t.data.session,nickname:t.data.nickname,headimage:t.data.headimage||"https://x.autoimg.cn/news/miniprogram/touxiang2.png"}:{userid:0,session:""},e(a)}),100)}))};exports.isLogin=function(){return r(),!(!a.userid||!a.session)},exports.goLogin=function(){wx.navigateTo({url:"/view/login/authorize/index"})},exports.getOpenId=function(){return new Promise((function(e){var t=wx.getStorageSync("cachekey.openid");if(t&&t.data)e(t.data);else{var n=wx.getStorageSync("cachekey.wxuser");n&&n.data?e(n.data.openid):e(0)}}))};
},{isPage:false,isComponent:false,currentFile:'activity-package/utils/helper.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("activity-package/utils/md5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function n(n,r){var t=(65535&n)+(65535&r);return(n>>16)+(r>>16)+(t>>16)<<16|65535&t}function r(r,t,e,o,u,c){return n((f=n(n(t,r),n(o,c)))<<(a=u)|f>>>32-a,e);var f,a}function t(n,t,e,o,u,c,f){return r(t&e|~t&o,n,t,u,c,f)}function e(n,t,e,o,u,c,f){return r(t&o|e&~o,n,t,u,c,f)}function o(n,t,e,o,u,c,f){return r(t^e^o,n,t,u,c,f)}function u(n,t,e,o,u,c,f){return r(e^(t|~o),n,t,u,c,f)}function c(r,c){var f,a,i,h,v;r[c>>5]|=128<<c%32,r[14+(c+64>>>9<<4)]=c;var g=1732584193,l=-271733879,d=-1732584194,C=271733878;for(f=0;f<r.length;f+=16)a=g,i=l,h=d,v=C,g=t(g,l,d,C,r[f],7,-680876936),C=t(C,g,l,d,r[f+1],12,-389564586),d=t(d,C,g,l,r[f+2],17,606105819),l=t(l,d,C,g,r[f+3],22,-1044525330),g=t(g,l,d,C,r[f+4],7,-176418897),C=t(C,g,l,d,r[f+5],12,1200080426),d=t(d,C,g,l,r[f+6],17,-1473231341),l=t(l,d,C,g,r[f+7],22,-45705983),g=t(g,l,d,C,r[f+8],7,1770035416),C=t(C,g,l,d,r[f+9],12,-1958414417),d=t(d,C,g,l,r[f+10],17,-42063),l=t(l,d,C,g,r[f+11],22,-1990404162),g=t(g,l,d,C,r[f+12],7,1804603682),C=t(C,g,l,d,r[f+13],12,-40341101),d=t(d,C,g,l,r[f+14],17,-1502002290),g=e(g,l=t(l,d,C,g,r[f+15],22,1236535329),d,C,r[f+1],5,-165796510),C=e(C,g,l,d,r[f+6],9,-1069501632),d=e(d,C,g,l,r[f+11],14,643717713),l=e(l,d,C,g,r[f],20,-373897302),g=e(g,l,d,C,r[f+5],5,-701558691),C=e(C,g,l,d,r[f+10],9,38016083),d=e(d,C,g,l,r[f+15],14,-660478335),l=e(l,d,C,g,r[f+4],20,-405537848),g=e(g,l,d,C,r[f+9],5,568446438),C=e(C,g,l,d,r[f+14],9,-1019803690),d=e(d,C,g,l,r[f+3],14,-187363961),l=e(l,d,C,g,r[f+8],20,1163531501),g=e(g,l,d,C,r[f+13],5,-1444681467),C=e(C,g,l,d,r[f+2],9,-51403784),d=e(d,C,g,l,r[f+7],14,1735328473),g=o(g,l=e(l,d,C,g,r[f+12],20,-1926607734),d,C,r[f+5],4,-378558),C=o(C,g,l,d,r[f+8],11,-2022574463),d=o(d,C,g,l,r[f+11],16,1839030562),l=o(l,d,C,g,r[f+14],23,-35309556),g=o(g,l,d,C,r[f+1],4,-1530992060),C=o(C,g,l,d,r[f+4],11,1272893353),d=o(d,C,g,l,r[f+7],16,-155497632),l=o(l,d,C,g,r[f+10],23,-1094730640),g=o(g,l,d,C,r[f+13],4,681279174),C=o(C,g,l,d,r[f],11,-358537222),d=o(d,C,g,l,r[f+3],16,-722521979),l=o(l,d,C,g,r[f+6],23,76029189),g=o(g,l,d,C,r[f+9],4,-640364487),C=o(C,g,l,d,r[f+12],11,-421815835),d=o(d,C,g,l,r[f+15],16,530742520),g=u(g,l=o(l,d,C,g,r[f+2],23,-995338651),d,C,r[f],6,-198630844),C=u(C,g,l,d,r[f+7],10,1126891415),d=u(d,C,g,l,r[f+14],15,-1416354905),l=u(l,d,C,g,r[f+5],21,-57434055),g=u(g,l,d,C,r[f+12],6,1700485571),C=u(C,g,l,d,r[f+3],10,-1894986606),d=u(d,C,g,l,r[f+10],15,-1051523),l=u(l,d,C,g,r[f+1],21,-2054922799),g=u(g,l,d,C,r[f+8],6,1873313359),C=u(C,g,l,d,r[f+15],10,-30611744),d=u(d,C,g,l,r[f+6],15,-1560198380),l=u(l,d,C,g,r[f+13],21,1309151649),g=u(g,l,d,C,r[f+4],6,-145523070),C=u(C,g,l,d,r[f+11],10,-1120210379),d=u(d,C,g,l,r[f+2],15,718787259),l=u(l,d,C,g,r[f+9],21,-343485551),g=n(g,a),l=n(l,i),d=n(d,h),C=n(C,v);return[g,l,d,C]}function f(n){var r,t="",e=32*n.length;for(r=0;r<e;r+=8)t+=String.fromCharCode(n[r>>5]>>>r%32&255);return t}function a(n){var r,t=[];for(t[(n.length>>2)-1]=void 0,r=0;r<t.length;r+=1)t[r]=0;var e=8*n.length;for(r=0;r<e;r+=8)t[r>>5]|=(255&n.charCodeAt(r/8))<<r%32;return t}function i(n){var r,t,e="";for(t=0;t<n.length;t+=1)r=n.charCodeAt(t),e+="0123456789abcdef".charAt(r>>>4&15)+"0123456789abcdef".charAt(15&r);return e}function h(n){return unescape(encodeURIComponent(n))}function v(n){return function(n){return f(c(a(n),8*n.length))}(h(n))}function g(n,r){return function(n,r){var t,e=a(n),o=[],u=[];for(o[15]=u[15]=void 0,e.length>16&&(e=c(e,8*n.length)),t=0;t<16;t+=1)o[t]=909522486^e[t],u[t]=1549556828^e[t];var i=c(o.concat(a(r)),512+8*r.length);return f(c(u.concat(i),640))}(h(n),h(r))}module.exports.make=function(n,r,t){return r?t?g(r,n):i(g(r,n)):t?v(n):i(v(n))};
},{isPage:false,isComponent:false,currentFile:'activity-package/utils/md5.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("activity-package/utils/openApiMethod.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.sourceRequest=exports.req4pa=exports.default=exports.busMethod=void 0;var e,t=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),n=(e=require("./md5.js"))&&e.__esModule?e:{default:e},a=require("./helper.js"),s=require("./const.js"),o=require("../../service/activity-helper.js");var i={stateDetection:!0,showPrompt:!0},u=function(){var e=parseInt((new Date).getTime()/1e3,10);return e},c=function(e,t){var r=[];for(var a in e)r.push(a);return n.default.make("".concat(t).concat(r.sort().map((function(t){return t+e[t]})).join("")).concat(t)).toUpperCase()},p=function(e,t){var r=[];for(var a in e)r.push(a);var s="".concat(t).concat(r.sort().map((function(t){return t+e[t]})).join("")).concat(t);return n.default.make(s).toUpperCase()},d=function(e){return new Promise((function(t,r){e.addVersion&&(e.params||(e.params={}),e.params.v=s.version);var n=getApp().ReqRecord.setReqStart(e);wx.request({url:e.url,data:e.params,method:e.method,header:e.header,success:function(n){try{if(200!==n.statusCode)return wx.showToast({title:"网络错误",icon:"none",duration:2e3}),void r(n);var a="string"==typeof n.data?JSON.parse(n.data):n.data;return e.checkCode&&0!==a.returncode?void r(a):void t(a)}catch(e){r(n)}},fail:function(e){wx.showToast({title:"请求失败",icon:"none",duration:2e3}),r(e)},complete:function(e){getApp().ReqRecord.setReqEnd(n,e)}})}))},f=function(){var e=r(t().mark((function e(r){var n,s,p,f,m,l,v,h,x;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=r.params,s=void 0===n?{}:n,p=r.baseUrl,f=r.url,m=r.appKey,l=wx.getSystemInfoSync(),e.next=4,(0,a.getUserInfo)();case 4:return v=e.sent,e.next=7,(0,a.getOpenId)();case 7:return h=e.sent,x="MINI-",x=l.system.toUpperCase().indexOf("IOS")>-1?"".concat(x,"IOS"):l.system.toUpperCase().indexOf("ANDROID")>-1?"".concat(x,"ANDROID"):"".concat(x,"PC"),s._appid="mini.wechat",s.platform=x,s.activityid=s.activityid||(0,o.getLotteryActivityId)(),s.uid=s.uid||v.userid,s.sessionid=v.session,s.openid=h,r.url=/^http/.test(f)?f:p+f,s._timestamp=u(),s._sign=c(s,m),e.abrupt("return",d(Object.assign({},i,r)));case 20:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}();exports.req4pa=function(){var e=r(t().mark((function e(r){var n,a,s;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=r.params,void 0===n?{}:n,a=r.baseUrl,s=r.url,r.appKey,r.url=/^http/.test(s)?s:a+s,e.abrupt("return",d(Object.assign({},i,r)));case 3:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}(),exports.busMethod=function(){var e=r(t().mark((function e(r){var n,a,s,o,c;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=r.params,a=void 0===n?{}:n,s=r.baseUrl,o=r.url,c=r.appkey,r.url=/^http/.test(o)?o:s+o,a._appid="mini.wechat",a.platform="MINI-ALIPAY",a._timestamp=u(r.cache,r.expireTime),a._sign=p(a,c),e.abrupt("return",d(Object.assign({},i,r)));case 7:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}();exports.sourceRequest=d,exports.default=f;
},{isPage:false,isComponent:false,currentFile:'activity-package/utils/openApiMethod.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("activity-package/utils/reqMethod.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.sourceRequest=exports.openapi1=exports.default=void 0;var e,t=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),a=(e=require("./md5.js"))&&e.__esModule?e:{default:e},n=require("./helper.js"),o=require("./const.js");var s="request",u={stateDetection:!0,showPrompt:!0},i=function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:60,r=parseInt((new Date).getTime()/1e3,10);return getApp().globalData.isDev?r:e?r-r%t:r},p=function(e,t){var r=[];for(var n in e)r.push(n);var o="".concat(t).concat(r.sort().map((function(t){return t+e[t]})).join("")).concat(t);return a.default.make(o).toUpperCase()},c=function(e){return new Promise((function(t,r){!function(){if(s)return s;s="alipay"===wx.getSystemInfoSync().app&&wx.canIUse("request")?"request":"httpRequest"}(),e.addVersion&&(e.params||(e.params={}),e.params.v=o.version),wx[s]({url:e.url,data:e.params,method:e.method,header:e.header,success:function(e){try{if(200!==e.statusCode)return wx.showToast({title:"网络错误",icon:"none",duration:2e3}),void r(e);var a="string"==typeof e.data?JSON.parse(e.data):e.data;return void t(a)}catch(t){r(e)}},fail:function(e){wx.showToast({title:"请求失败",icon:"none",duration:2e3}),r(e)}})}))},d=function(){var e=r(t().mark((function e(r){var o,s,p,d,l,f,m;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o=r.params,s=void 0===o?{}:o,p=r.baseUrl,d=r.url,l=r.appkey,f=wx.getSystemInfoSync(),e.next=4,(0,n.getUserInfo)();case 4:return m=e.sent,s.help_num=getApp().globalData.activityId2020818,s._u=s._u||m.userid||0,s._tk=s._tk||m.session,s._t=s._timestamp||i(r.cache,r.expireTime),s._g=parseInt(1e5*Math.random()),s._c=s._c||0,s._d=f.model||"",s._ua=getApp().globalData.autohomeua,s._m=getApp().globalData.openid||0,e.next=16,new Promise((function(e){wx.getNetworkType({success:function(t){e(t.networkType)},fail:function(){e("")}})}));case 16:return s._net=e.sent,s._a="app.wx",s._s=a.default.make("".concat(l,"_g").concat(s._g,"_t").concat(s._t,"_u").concat(s._u).concat(l)),r.url=/^http/.test(d)?d:p+d,e.abrupt("return",c(Object.assign({},u,r)));case 21:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}();exports.openapi1=function(){var e=r(t().mark((function e(r){var a,n,o,s,d,l;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=r.params,n=void 0===a?{}:a,o=r.baseUrl,s=r.url,d=r.appkey,l=r._appid,n._appid=n._appid||l||"car",n._timestamp=i(r.cache,r.expireTime),n._sign=p(n,d),r.url=/^http/.test(s)?s:o+s,e.abrupt("return",c(Object.assign({},u,r)));case 6:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}(),exports.sourceRequest=c,exports.default=d;
},{isPage:false,isComponent:false,currentFile:'activity-package/utils/reqMethod.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("activity-package/utils/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function o(o){return null!=o&&"[object object]"==Object.prototype.toString.call(o).toLocaleLowerCase()&&Object.getPrototypeOf(o)==Object.prototype}function t(o){return"[object array]"===Object.prototype.toString.call(o).toLocaleLowerCase()}function e(n,r,c){for(var a in r)c&&(o(r[a])||t(r[a]))?(o(r[a])&&!o(n[a])&&(n[a]={}),t(r[a])&&!t(n[a])&&(n[a]=[]),e(n[a],r[a],c)):void 0!==r[a]&&(n[a]=r[a])}function n(o){var t,n=[].slice.call(arguments,1);return"boolean"==typeof o&&(t=o,o=n.shift()),n.forEach((function(n){e(o,n,t)})),o}function r(o){if("undefined"!=typeof console){for(var t,e=arguments.length,n=new Array(e>1?e-1:0),r=1;r<e;r++)n[r-1]=arguments[r];(t=console)[o].apply(t,n)}}var c={};["log","debug","info","warn","error"].forEach((function(o){c[o]=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];r.apply(void 0,[o].concat(e))}})),module.exports=n(c,{extend:n,timestamp:function(){return Date.parse(new Date)/1e3}});
},{isPage:false,isComponent:false,currentFile:'activity-package/utils/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("activity-package/utils/wxTimer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=function(e){e=e||{},this.interval=e.interval||0,this.complete=e.complete,this.intervalFn=e.intervalFn,this.name=e.name,this.intervarID,this.endTime=e.endTime||(new Date).getTime()};e.prototype={start:function(e){var t=this;function n(){var n=[0,0,0,0],r=t.endTime-(new Date).getTime();r<=0?(t.complete&&t.complete(),t.stop()):n=t.formatDuring(r),e.setData({wxTimerObj:n})}n(),this.intervarID=setInterval(n,1e3)},stop:function(){clearInterval(this.intervarID)},formatDuring:function(e){return[parseInt(e/864e5),parseInt(e%864e5/36e5),parseInt(e%36e5/6e4),parseInt(e%6e4/1e3)]}};exports.default=e;
},{isPage:false,isComponent:false,currentFile:'activity-package/utils/wxTimer.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("activity-package/welfare/handleCountDown.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.handleCountDown=void 0;var n=function(n){return n>9?n:"0".concat(n)};exports.handleCountDown=function(o){var t="",c=o.days,e=o.hours,a=o.minutes,r=o.seconds;return c+e+a+r===0?0:(c&&(t="".concat(c,"天")),t="".concat(t).concat(n(e),":"),t="".concat(t).concat(n(a),":"),t="".concat(t).concat(n(r)))};
},{isPage:false,isComponent:false,currentFile:'activity-package/welfare/handleCountDown.js'});$gwx2_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_0 || [];
function gz$gwx2_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_0=true;
var x=['./activity-package/auto-show0929/components/spec-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/auto-show0929/components/spec-card/index.wxml'] = [$gwx2_XC_0, './activity-package/auto-show0929/components/spec-card/index.wxml'];else __wxAppCode__['activity-package/auto-show0929/components/spec-card/index.wxml'] = $gwx2_XC_0( './activity-package/auto-show0929/components/spec-card/index.wxml' );
	;__wxRoute = "activity-package/auto-show0929/components/spec-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/auto-show0929/components/spec-card/index.js";define("activity-package/auto-show0929/components/spec-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e,r){if(!r&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var a=t(r);if(a&&a.has(e))return a.get(e);var n={},i=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var c in e)if("default"!==c&&Object.prototype.hasOwnProperty.call(e,c)){var o=i?Object.getOwnPropertyDescriptor(e,c):null;o&&(o.get||o.set)?Object.defineProperty(n,c,o):n[c]=e[c]}n.default=e,a&&a.set(e,n);return n}(require("../../../utils/util"));function t(e){if("function"!=typeof WeakMap)return null;var r=new WeakMap,a=new WeakMap;return(t=function(e){return e?a:r})(e)}Component({properties:{itemData:Object},data:{},methods:{clickLevel:function(t){var r={page:"carSalesSort",value:t.currentTarget.dataset.item.level};wx.navigateTo({url:"/package2/pages/carRanking/index?".concat(e.queryString(r))})},clickSee:function(e){var t=e.currentTarget.dataset.id;getApp().globalData.auto_open_from="inside_autoshow0929_inquiry";try{getApp().AH_STAT.Event.stat("evt","click","auto_activity_tianjin_series_click",{seriesid:t})}catch(e){console.log(e)}wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(t)})}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/auto-show0929/components/spec-card/index.js'});require("activity-package/auto-show0929/components/spec-card/index.js");$gwx2_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_1 || [];
function gz$gwx2_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'timelineClick'])
Z([3,'sharePopup'])
Z([3,'onClose'])
Z([[7],[3,'showPoster']])
Z([1,true])
Z([[6],[[7],[3,'navBar']],[3,'background']])
Z([3,'#ffffff'])
Z(z[4])
Z([3,'white'])
Z([3,'#330F77'])
Z([3,'reloadData'])
Z(z[6])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'main__content'])
Z([[2,'=='],[[7],[3,'current']],[1,0]])
Z([[7],[3,'specList']])
Z([3,'index'])
Z([[7],[3,'item']])
Z([[2,'=='],[[7],[3,'current']],[1,1]])
Z([[7],[3,'showToTap']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_1=true;
var x=['./activity-package/auto-show0929/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_1_1()
var oD=_mz(z,'app-share-popup',['bind:timeline',0,'id',1],[],e,s,gg)
_(r,oD)
var fE=_mz(z,'van-popup',['bind:close',2,'show',1],[],e,s,gg)
_(r,fE)
var cF=_mz(z,'app-navigation',['back',4,'background',1,'color',2,'home',3,'iconTheme',4],[],e,s,gg)
_(r,cF)
var hG=_mz(z,'pageLoading',['background',9,'bind:reload',1,'color',2,'networkAwait',3,'networkFailed',4],[],e,s,gg)
_(r,hG)
var oH=_n('view')
_rz(z,oH,'class',14,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,15,e,s,gg)){cI.wxVkey=1
var aL=_v()
_(cI,aL)
var tM=function(bO,eN,oP,gg){
var oR=_n('spec-card')
_rz(z,oR,'itemData',18,bO,eN,gg)
_(oP,oR)
return oP
}
aL.wxXCkey=4
_2z(z,16,tM,e,s,gg,aL,'item','index','index')
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,19,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(oH,lK)
if(_oz(z,20,e,s,gg)){lK.wxVkey=1
}
cI.wxXCkey=1
cI.wxXCkey=3
oJ.wxXCkey=1
lK.wxXCkey=1
_(r,oH)
var fS=_n('app-privacy-setting')
_rz(z,fS,'id',21,e,s,gg)
_(r,fS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/auto-show0929/index.wxml'] = [$gwx2_XC_1, './activity-package/auto-show0929/index.wxml'];else __wxAppCode__['activity-package/auto-show0929/index.wxml'] = $gwx2_XC_1( './activity-package/auto-show0929/index.wxml' );
	;__wxRoute = "activity-package/auto-show0929/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/auto-show0929/index.js";define("activity-package/auto-show0929/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/objectSpread2"),e=require("../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../@babel/runtime/helpers/toConsumableArray"),r=o(require("../../requests/request.js")),i=o(require("../../utils/debounce"));function o(t){return t&&t.__esModule?t:{default:t}}Page({data:{networkAwait:!0,networkFailed:!1,navBar:{isTransparent:!0,background:"transparent"},current:0,showAll:!1,showToTap:!1,posterUrl:"https://s.autoimg.cn/quickapp/wx-pro/autoshow0929/share-poster.jpg",showPoster:!1,initNum:0,imgList:["http://www3.autoimg.cn//lightapp/g5/M08/FE/5B/autohomecar__ChxkkGE3DlWAVqFfAAB0nZZbBXM98.jpeg","http://www3.autoimg.cn//lightapp/g5/M12/32/48/autohomecar__ChwEl2E3DlWABEcMAAB3WRqlZLM629.jpg","http://www3.autoimg.cn//lightapp/g5/M14/FE/5B/autohomecar__ChxkkGE3DlWAUbKUAAFbgPRqLXA530.jpg","http://www3.autoimg.cn//lightapp/g5/M0F/32/48/autohomecar__ChwEl2E3DlWAdyNgAAD79hV0UJ8186.jpg","http://www3.autoimg.cn//lightapp/g5/M15/32/42/autohomecar__ChsF3WE3DlWAbvBlAACA9Nrv6kg389.jpg"]},onLoad:function(t){this.getSpecList(this.getMoth())},onReady:function(){},onShow:function(){try{getApp().AH_STAT.Event.stat("evt","pv","auto_activity_tianjin_page_pv")}catch(t){console.log(t)}},onHide:function(){},onUnload:function(){getApp().globalData.auto_open_from=""},onPullDownRefresh:function(){},onReachBottom:function(){var t=this.data,e=t.current,a=t.specList,r=t.specListAll;if(0==e){if(0==r.length)return void this.setData({loadEnd:!0});this.setData({specList:[].concat(n(a),n(this.data.specListAll.splice(0,10)))})}},onShareAppMessage:function(){return{title:"天津车展大咖云集，速来查看~",imageUrl:"http://www3.autoimg.cn//lightapp/g5/M13/18/B6/autohomecar__ChxkkGE4H8aAK7lWAAFgdRQN1og953.jpg",query:"/activity-package/auto-show0929/index"}},onShareTimeline:function(){return{title:"天津车展大咖云集，速来查看~",imageUrl:"http://www3.autoimg.cn//lightapp/g5/M13/18/B6/autohomecar__ChxkkGE4H8aAK7lWAAFgdRQN1og953.jpg",query:"/activity-package/auto-show0929/index"}},onPageScroll:function(t){var e=t.scrollTop,a=this.data,n=(a.current,a.showToTap),r=a.navBar;!n&&e>=666?this.setData({showToTap:!0}):n&&e<666&&this.setData({showToTap:!1}),r.isTransparent&&e>=300?this.setData({"navBar.background":"#330F77","navBar.isTransparent":!1}):!r.isTransparent&&e<300&&this.setData({"navBar.background":"transparent","navBar.isTransparent":!0})},reloadData:function(t){this.getSpecList(this.getMoth())},clickTab:function(t){var e=this.data.current,a=t.currentTarget.dataset.index;e!=a&&this.setData({current:a})},jumpApplet:function(t){var e=t.currentTarget.dataset.key,a=!1;if("buynow"==e)try{getApp().AH_STAT.Event.stat("evt","click","auto_activity_tianjin_buy_click")}catch(t){console.log(t)}else if("seeticket"==e){try{getApp().AH_STAT.Event.stat("evt","pv","auto_activity_tianjin_ticket_click")}catch(t){console.log(t)}a="&theBuyTicketActiveTabbarIndex=2"}wx.navigateToMiniProgram({appId:"wxef19fdd2233a7663",path:"pagesC/pages/index/index?exhibitId=1419858726168375297&fromType=1".concat(a||"")})},clickShowAll:function(t){this.setData({showAll:!0})},toTap:function(t){wx.pageScrollTo({duration:100,scrollTop:0})},clickImg:function(t){var e=t.currentTarget.dataset.img,a=this.data.imgList;wx.previewImage({urls:a,current:e})},getSpecList:function(n){var i=this;return a(e().mark((function o(){var s,c,u;return e().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:return s={month:n||i.data.month,isnewenergy:"",levels:"1,2,3,4,5,6,7,8,9,13,16,17,18,19,20,98,99,11,12",flag:"true",manutypes:""},o.prev=1,o.next=4,r.default.getSeriesSaleRank({data:s});case 4:if(!(-1===(c=o.sent).returncode&&n&&i.data.initNum<4)){o.next=9;break}return i.data.initNum=i.data.initNum+1,i.getSpecList(i.getMoth()),o.abrupt("return");case 9:if(0!=c.returncode){o.next=19;break}if(i.data.month=s.month,p=c.result.data,(u=p.map((function(e){return t({},e)})))&&0!=u.length||!n||!(i.data.initNum<4)){o.next=16;break}return i.data.initNum=i.data.initNum+1,i.getSpecList(i.getMoth()),o.abrupt("return");case 16:i.setData({networkAwait:!1,networkFailed:!1,specList:u.splice(0,10),specListAll:u.splice(0,190)},a(e().mark((function t(){return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,i.setData({emptyShow:0==u.length});case 2:case"end":return t.stop()}}),t)})))),o.next=20;break;case 19:i.setData({networkAwait:!1,networkFailed:!1,list:[],emptyShow:!0});case 20:o.next=26;break;case 22:o.prev=22,o.t0=o.catch(1),console.log(o.t0),i.setData({networkAwait:!1,networkFailed:!0});case 26:case 27:case"end":return o.stop()}var p}),o,null,[[1,22]])})))()},getMoth:function(){var t=new Date,e=t.getFullYear(),a=t.getMonth();return a-this.data.initNum<=0?(a=12+a-this.data.initNum,e-=1):a-=this.data.initNum,a=a<10?"0".concat(a):a,"".concat(e,"-").concat(a)},clickShare:function(t){this.selectComponent("#sharePopup").show()},timelineClick:(0,i.default)((function(){console.log("分享"),this.setData({showPoster:!0})}),300),clickPoster:function(t){var e=t.currentTarget.dataset.url;wx.previewImage({urls:[e],current:e})},onClose:function(t){this.setData({showPoster:!1})}});
},{isPage:true,isComponent:true,currentFile:'activity-package/auto-show0929/index.js'});require("activity-package/auto-show0929/index.js");$gwx2_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_2 || [];
function gz$gwx2_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_2=true;
var x=['./activity-package/ball/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/ball/index.wxml'] = [$gwx2_XC_2, './activity-package/ball/index.wxml'];else __wxAppCode__['activity-package/ball/index.wxml'] = $gwx2_XC_2( './activity-package/ball/index.wxml' );
	;__wxRoute = "activity-package/ball/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/ball/index.js";define("activity-package/ball/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../utils/util.js"))&&e.__esModule?e:{default:e};Page({onLoad:function(e){wx.redirectTo({url:"/activity-package/luckybox/index/index".concat(t.default.setQueryParam(e))})}});
},{isPage:true,isComponent:true,currentFile:'activity-package/ball/index.js'});require("activity-package/ball/index.js");$gwx2_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_3 || [];
function gz$gwx2_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_3=true;
var x=['./activity-package/business/components/address/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_3_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/components/address/index.wxml'] = [$gwx2_XC_3, './activity-package/business/components/address/index.wxml'];else __wxAppCode__['activity-package/business/components/address/index.wxml'] = $gwx2_XC_3( './activity-package/business/components/address/index.wxml' );
	;__wxRoute = "activity-package/business/components/address/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/components/address/index.js";define("activity-package/business/components/address/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=i(t);if(r&&r.has(e))return r.get(e);var n={},s=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in e)if("default"!==o&&Object.prototype.hasOwnProperty.call(e,o)){var a=s?Object.getOwnPropertyDescriptor(e,o):null;a&&(a.get||a.set)?Object.defineProperty(n,o,a):n[o]=e[o]}n.default=e,r&&r.set(e,n);return n}(require("../../../api/api")),n=a(require("../../../../utils/debounce")),s=a(require("../../../../utils/util")),o=require("../../../utils/helper.js");function a(e){return e&&e.__esModule?e:{default:e}}function i(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(i=function(e){return e?r:t})(e)}Component({properties:{prizeInfo:{type:Object,value:{name:"",phone:"",address:""}},goodsName:{type:String,value:""},lotteryNum:{type:String,value:0},saveAddressEndTimeStr:{type:String,value:""},lotteryId:{type:Number,value:0},probability:{type:String,value:""}},data:{setSuccess:!1},lifetimes:{attached:function(){this.addressInit()}},methods:{closeClick:function(){this.setData({submitName:"",submitPhone:"",submitAddress:""}),this.triggerEvent("close")},posterTap:function(){this.triggerEvent("poster")},addressInit:function(){var e=this.data.prizeInfo,t=e.name,r=e.phone,n=e.address;this.setData({submitName:t,submitPhone:r,submitAddress:n})},serAdressInfo:(0,n.default)((function(e){var t=e.detail,r=t.value,n=t.value,o=n.address,a=n.name,i=n.phone,u=s.default.regExpName(a),d=s.default.regExpPhone(i),c=!(o.length>0)&&"请填写详细地址";u||d||c?this.showToast(u||d||c):this.submitInfo(r)}),300),submitInfo:function(n){var s=this;return t(e().mark((function t(){var a,i,u,d,c,l,p,f;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=s.data,a.prizeInfo,i=a.prizeInfo,u=i.addressid,d=i.recordId,c=a.lotteryId,n.addressid=u||0,n.recordid=d,e.prev=3,e.next=6,(0,o.getUserInfo)();case 6:return l=e.sent,e.next=9,(0,o.getOpenId)();case 9:return p=e.sent,e.next=12,r.setLotteryAddress({name:n.name,addr:n.address,lotteryId:c,phone:n.phone,sessionlogin:l.session,autohomeId:l.userid,openid:p});case 12:f=e.sent,console.log(11,f),0===f.returncode?s.setData({setSuccess:!0}):wx.showToast({title:f.message,icon:"none"}),e.next=20;break;case 17:e.prev=17,e.t0=e.catch(3),console.error(e.t0);case 20:case"end":return e.stop()}}),t,null,[[3,17]])})))()},showToast:function(e){wx.showToast({title:e,icon:"none"})}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/business/components/address/index.js'});require("activity-package/business/components/address/index.js");$gwx2_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_4 || [];
function gz$gwx2_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_4=true;
var x=['./activity-package/business/components/award-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/components/award-box/index.wxml'] = [$gwx2_XC_4, './activity-package/business/components/award-box/index.wxml'];else __wxAppCode__['activity-package/business/components/award-box/index.wxml'] = $gwx2_XC_4( './activity-package/business/components/award-box/index.wxml' );
	;__wxRoute = "activity-package/business/components/award-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/components/award-box/index.js";define("activity-package/business/components/award-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{},data:{time:3},lifetimes:{attached:function(){}},methods:{closeClick:function(){this.triggerEvent("close")}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/business/components/award-box/index.js'});require("activity-package/business/components/award-box/index.js");$gwx2_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_5 || [];
function gz$gwx2_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!='],[[7],[3,'from']],[1,'app']])
Z([[2,'!'],[[7],[3,'isPage']]])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_5=true;
var x=['./activity-package/business/components/contact-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_5_1()
var oX=_v()
_(r,oX)
if(_oz(z,0,e,s,gg)){oX.wxVkey=1
var lY=_v()
_(oX,lY)
if(_oz(z,1,e,s,gg)){lY.wxVkey=1
}
lY.wxXCkey=1
}
else{oX.wxVkey=2
var aZ=_v()
_(oX,aZ)
if(_oz(z,2,e,s,gg)){aZ.wxVkey=1
}
aZ.wxXCkey=1
}
oX.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/components/contact-box/index.wxml'] = [$gwx2_XC_5, './activity-package/business/components/contact-box/index.wxml'];else __wxAppCode__['activity-package/business/components/contact-box/index.wxml'] = $gwx2_XC_5( './activity-package/business/components/contact-box/index.wxml' );
	;__wxRoute = "activity-package/business/components/contact-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/components/contact-box/index.js";define("activity-package/business/components/contact-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{isPage:{type:Boolean,value:!1},path:{type:String,value:"/activity-package/business/index/index"},from:{type:String,value:""}},data:{current:0},methods:{swiperChange:function(e){var t=e.detail.current;this.setData({current:t})},close:function(){this.triggerEvent("close")}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/business/components/contact-box/index.js'});require("activity-package/business/components/contact-box/index.js");$gwx2_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_6 || [];
function gz$gwx2_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_6=true;
var x=['./activity-package/business/components/count-timer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_6_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/components/count-timer/index.wxml'] = [$gwx2_XC_6, './activity-package/business/components/count-timer/index.wxml'];else __wxAppCode__['activity-package/business/components/count-timer/index.wxml'] = $gwx2_XC_6( './activity-package/business/components/count-timer/index.wxml' );
	;__wxRoute = "activity-package/business/components/count-timer/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/components/count-timer/index.js";define("activity-package/business/components/count-timer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../utils/wxTimer.js"))&&e.__esModule?e:{default:e};var i=null;Component({properties:{endTime:{type:Number,value:0},type:{type:String,value:""}},data:{wxTimerList:{name:"timer"}},lifetimes:{attached:function(){this.timeInit()},detached:function(){this.timeEnd()}},methods:{timeInit:function(){var e=this;(i=new t.default({endTime:this.data.endTime,complete:function(){e.triggerEvent("end")}})).start(this)},timeEnd:function(){i.stop()}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/business/components/count-timer/index.js'});require("activity-package/business/components/count-timer/index.js");$gwx2_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_7 || [];
function gz$gwx2_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'<'],[[7],[3,'card']],[1,50]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_7=true;
var x=['./activity-package/business/components/devoted-card-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_7_1()
var b3=_v()
_(r,b3)
if(_oz(z,0,e,s,gg)){b3.wxVkey=1
}
b3.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/components/devoted-card-box/index.wxml'] = [$gwx2_XC_7, './activity-package/business/components/devoted-card-box/index.wxml'];else __wxAppCode__['activity-package/business/components/devoted-card-box/index.wxml'] = $gwx2_XC_7( './activity-package/business/components/devoted-card-box/index.wxml' );
	;__wxRoute = "activity-package/business/components/devoted-card-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/components/devoted-card-box/index.js";define("activity-package/business/components/devoted-card-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{card:{type:Number,value:0,observer:function(){try{var t=Math.floor(100*(this.data.card/50*4+95))/100;this.setData({progress:t})}catch(t){}}}},data:{progress:0},lifetimes:{attached:function(){}},methods:{closeClick:function(){this.triggerEvent("close")},continueClick:function(){this.triggerEvent("continue"),this.triggerEvent("close")},listClick:function(){this.triggerEvent("more"),this.triggerEvent("close"),wx.navigateTo({url:"/activity-package/business/list/index"})}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/business/components/devoted-card-box/index.js'});require("activity-package/business/components/devoted-card-box/index.js");$gwx2_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_8 || [];
function gz$gwx2_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'address-box '],[[2,'?:'],[[2,'!'],[[7],[3,'productid']]],[1,'address-noproduct'],[1,'']]])
Z([[2,'>'],[[6],[[7],[3,'prizedUser']],[3,'length']],[1,0]])
Z([[7],[3,'productid']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_8=true;
var x=['./activity-package/business/components/failed-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_8_1()
var x5=_n('view')
_rz(z,x5,'class',0,e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,1,e,s,gg)){o6.wxVkey=1
}
var f7=_v()
_(x5,f7)
if(_oz(z,2,e,s,gg)){f7.wxVkey=1
}
o6.wxXCkey=1
f7.wxXCkey=1
_(r,x5)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/components/failed-box/index.wxml'] = [$gwx2_XC_8, './activity-package/business/components/failed-box/index.wxml'];else __wxAppCode__['activity-package/business/components/failed-box/index.wxml'] = $gwx2_XC_8( './activity-package/business/components/failed-box/index.wxml' );
	;__wxRoute = "activity-package/business/components/failed-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/components/failed-box/index.js";define("activity-package/business/components/failed-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp().AH_STAT;Component({properties:{goodsName:{type:String,value:""},prizedUser:{type:Array,value:[]},productid:{type:String,value:""},activityId:{type:String,value:""}},data:{},methods:{closeClick:function(){this.triggerEvent("close")},btnTap:function(){t.Event.stat("evt","click","wx_lo_activ_lose_window_more_click",{activityId:this.data.activityId}),wx.navigateTo({url:"/activity-package/business/list/index"})},receiveTap:function(){t.Event.stat("evt","click","wx_lo_activ_lose_window_get_click",{activityId:this.data.activityId}),wx.navigateTo({url:"/activity-package/business/goods-virtual/index?productId=".concat(this.data.productid,"&activityId=").concat(this.data.activityId)})}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/business/components/failed-box/index.js'});require("activity-package/business/components/failed-box/index.js");$gwx2_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_9 || [];
function gz$gwx2_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_9=true;
var x=['./activity-package/business/components/leave-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_9_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/components/leave-box/index.wxml'] = [$gwx2_XC_9, './activity-package/business/components/leave-box/index.wxml'];else __wxAppCode__['activity-package/business/components/leave-box/index.wxml'] = $gwx2_XC_9( './activity-package/business/components/leave-box/index.wxml' );
	;__wxRoute = "activity-package/business/components/leave-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/components/leave-box/index.js";define("activity-package/business/components/leave-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{drawRecordBack:{type:Boolean,value:!1}},data:{},methods:{closeBackClick:function(){this.triggerEvent("closeBackClick",{drawRecordBack:!1})},shareBtnTap:function(){this.triggerEvent("shareBtnTap",{drawRecordBack:!1})},addService:function(){this.triggerEvent("addService",{drawRecordBack:!1}),wx.navigateTo({url:"/activity-package/business/list/index"})}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/business/components/leave-box/index.js'});require("activity-package/business/components/leave-box/index.js");$gwx2_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_10 || [];
function gz$gwx2_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hideTaskClick'])
Z([3,'bottom'])
Z([1,false])
Z([[7],[3,'taskPopShow']])
Z([[7],[3,'taskList']])
Z([3,'taskId'])
Z([3,'task-box-item'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,0]])
Z([3,'toFinishTheTask'])
Z([3,'task-box-item_btn  flex-center'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'isShare']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,2]])
Z([3,'closeGuideAddMini'])
Z([[7],[3,'guideAddMini']])
Z([[7],[3,'getAwardShow']])
Z([1,1001])
Z([3,'hideAwardClick'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_10=true;
var x=['./activity-package/business/components/login-float-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_10_1()
var o0=_mz(z,'van-popup',['bind:close',0,'position',1,'safeAreaInsetBottom',1,'show',2],[],e,s,gg)
var cAB=_v()
_(o0,cAB)
var oBB=function(aDB,lCB,tEB,gg){
var bGB=_n('view')
_rz(z,bGB,'class',6,aDB,lCB,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,7,aDB,lCB,gg)){oHB.wxVkey=1
var fKB=_mz(z,'view',['bindtap',8,'class',1,'data-item',2],[],aDB,lCB,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,11,aDB,lCB,gg)){cLB.wxVkey=1
}
cLB.wxXCkey=1
_(oHB,fKB)
}
var xIB=_v()
_(bGB,xIB)
if(_oz(z,12,aDB,lCB,gg)){xIB.wxVkey=1
}
var oJB=_v()
_(bGB,oJB)
if(_oz(z,13,aDB,lCB,gg)){oJB.wxVkey=1
}
oHB.wxXCkey=1
xIB.wxXCkey=1
oJB.wxXCkey=1
_(tEB,bGB)
return tEB
}
cAB.wxXCkey=2
_2z(z,4,oBB,e,s,gg,cAB,'item','index','taskId')
_(r,o0)
var hMB=_mz(z,'app-guide-add',['bind:close',14,'show',1],[],e,s,gg)
_(r,hMB)
var oNB=_mz(z,'van-popup',['show',16,'zIndex',1],[],e,s,gg)
var cOB=_n('award-box')
_rz(z,cOB,'bind:close',18,e,s,gg)
_(oNB,cOB)
_(r,oNB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/components/login-float-box/index.wxml'] = [$gwx2_XC_10, './activity-package/business/components/login-float-box/index.wxml'];else __wxAppCode__['activity-package/business/components/login-float-box/index.wxml'] = $gwx2_XC_10( './activity-package/business/components/login-float-box/index.wxml' );
	;__wxRoute = "activity-package/business/components/login-float-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/components/login-float-box/index.js";define("activity-package/business/components/login-float-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../@babel/runtime/helpers/defineProperty"),e=require("../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=h(require("../../../api/api")),s=require("../../../utils/helper.js"),n=h(require("../../../../service/complex/api")),u=l(require("../../../../utils/debounce.js")),c=l(require("../../../../utils/cache/cacheutil.js")),o=l(require("../../../../utils/dayjs.js"));function l(t){return t&&t.__esModule?t:{default:t}}function d(t){if("function"!=typeof WeakMap)return null;var e=new WeakMap,a=new WeakMap;return(d=function(t){return t?a:e})(t)}function h(t,e){if(!e&&t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var a=d(e);if(a&&a.has(t))return a.get(t);var r={},i=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var s in t)if("default"!==s&&Object.prototype.hasOwnProperty.call(t,s)){var n=i?Object.getOwnPropertyDescriptor(t,s):null;n&&(n.get||n.set)?Object.defineProperty(r,s,n):r[s]=t[s]}return r.default=t,a&&a.set(t,r),r}var f=getApp().AH_STAT;Component({properties:{isLogin:{type:Boolean,value:!1,observer:function(){this.data.isLogin&&(this.getusercardcount(),this.getTaskList())}},fromPage:{type:String,value:""},shareId:{type:String,value:""}},lifetimes:{attached:function(){this.animation=wx.createAnimation()}},pageLifetimes:{show:function(){this.data.isLogin&&this.getusercardcount()}},data:{taskPopShow:!1,taskList:[],guideAddMini:!1,addMyMiniProgramTaskItem:null,getAwardShow:!1,userCardCount:0,userCardCountOriginalValue:0},methods:t(t(t(t(t(t(t(t(t({getusercardcount:function(t){var e=this;return r(a().mark((function r(){var n,u,c;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,(0,s.getUserInfo)();case 2:if(a.t0=a.sent,a.t0){a.next=5;break}a.t0={};case 5:return n=a.t0,a.next=8,i.getusercardcount({auth:n?n.session:0});case 8:0==(u=a.sent).returncode&&(t?(c=u.result-e.data.userCardCount,e.animationCardCount(c)):e.setData({userCardCount:u.result,userCardCountText:"x".concat(u.result)}),e.data.userCardCountOriginalValue=u.result,e.triggerEvent("getUserCard",u.result));case 10:case"end":return a.stop()}}),r)})))()},animationCardCount:function(t){var e=this;if(t>0)try{var a=this.data.userCardCount+1;this.setData({userCardCount:a,userCardCountText:"x".concat(a)},(function(){t-=1,e.animation.scale(1.4).step({duration:100}),e.animation.scale(1).step({duration:300}),e.setData({animation:e.animation.export()}),setTimeout((function(){e.animationCardCount(t)}),600)}))}catch(t){this.setData({userCardCount:this.data.userCardCountOriginalValue})}},closeClick:function(){this.triggerEvent("close")},loginClick:function(){this.triggerEvent("login")},getCardClick:function(){this.setData({taskPopShow:!0}),this.data.isLogin&&this.getTaskList(),this.triggerEvent("getCardClick")},shareEvt:function(){var t=getApp().globalData.scene||0;return{share:this.data.shareId?1:0,scene:t,groupShare:[1008,1158,1160,1185].includes(t)?1:0}},myCardClick:function(){var t=this.shareEvt();f.Event.stat("evt","click","wx_lo_activ_page_my_lo_enter_click",e({},t));var a=getCurrentPages(),r=-1;a.map((function(t,e){"activity-package/business/my-lottery/index"==t.route&&(r=e)})),r>=0?wx.navigateBack({delta:a.length-r-1}):wx.navigateTo({url:"/activity-package/business/my-lottery/index"})},hideTaskClick:function(){var t=this.shareEvt();f.Event.stat("evt","click","wx_lo_activ_task_turn_off_click",e({},t)),this.setData({taskPopShow:!1})},getTaskList:function(){var t=this;return r(a().mark((function e(){var r,i;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.taskList({task_type:3});case 2:r=e.sent,console.log(r),0==r.returncode&&((i=r.result.everyDayTasks||[]).forEach((function(e){if(101==e.taskType&&(0==e.status?t.finishTask(e):1==e.status&&t.receiveTaskPrize(e)),103==e.taskType&&0==e.status)try{var a=(0,o.default)().format("YYYYMMDD");c.default.get(c.default.lotteryTodaySharedCount).then((function(r){r&&r.time==a&&r.count>=3&&setTimeout((function(){t.finishTask(e),c.default.put(c.default.lotteryTodaySharedCount,{time:a,count:r.count,receive:!0},-1)}),1e3)}))}catch(t){}"mine"==t.data.fromPage&&102==e.taskType&&0==e.status&&t.finishTask(e),[101,102,2].includes(e.taskType)||(e.isShare=!0)})),t.setData({taskList:i}));case 5:case"end":return e.stop()}}),e)})))()}},"closeClick",(function(){this.triggerEvent("close")})),"moreClick",(function(){var t=this.shareEvt();f.Event.stat("evt","click","wx_lo_activ_task_more_click",e({},t)),wx.navigateTo({url:"/activity-package/welfare/index/index"})})),"toFinishTheTask",(function(t){var a=this,r=t.currentTarget.dataset.item,i=r.taskType,s=r.status;r.taskId;try{var n=this.shareEvt();getApp().AH_STAT.Event.stat("evt","click","wx_lo_activ_task_go_done_click",e({status:s,taskType:i},n))}catch(t){}switch(i){case 102:wx.reLaunch({url:"/activity-package/welfare/index/index"});break;case 2:this.setData({addMyMiniProgramTaskItem:r,guideAddMini:!0},(function(){a.guideTimer=setTimeout((function(){a.closeGuideAddMini()}),5e3)}))}})),"closeGuideAddMini",(0,u.default)((function(){this.guideTimer&&clearTimeout(this.guideTimer),this.finishTask(this.data.addMyMiniProgramTaskItem,2),this.setData({guideAddMini:!1})}),300)),"finishShareTask",(function(){var t=this.data.taskList.filter((function(t){return 103==t.taskType}));t.length&&0==t[0].status&&this.finishTask(t[0])})),"finishTask",(function(t){var e=this;return r(a().mark((function r(){var i,s,u;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return i=t.taskId,s=t.taskType,a.prev=1,a.next=4,n.finishTask({task_id:i});case 4:if(u=a.sent,console.log(u),u.result.completed){a.next=9;break}return a.abrupt("return");case 9:try{getApp().AH_STAT.Event.stat("evt","click","auto_reg_first_page_inte_get_list_click",{status:2,taskType:s})}catch(t){}if(101!=s||1!=t.status){a.next=13;break}return setTimeout((function(){e.receiveTaskPrize(t)}),1e3),a.abrupt("return");case 13:e.getTaskList(),a.next=18;break;case 16:a.prev=16,a.t0=a.catch(1);case 18:case"end":return a.stop()}}),r,null,[[1,16]])})))()})),"toReceive",(function(t){var e=t.currentTarget.dataset.item;this.receiveTaskPrize(e)})),"receiveTaskPrize",(function(t){var e=this;return r(a().mark((function r(){var i,s,u;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(i=t.taskType,s=t.status,u=t.userTaskId){a.next=3;break}return a.abrupt("return");case 3:try{getApp().AH_STAT.Event.stat("evt","click","auto_reg_first_page_inte_get_list_click",{status:s,taskType:i})}catch(t){}return a.prev=4,a.next=7,n.receiveTaskPrize({user_task_id:u});case 7:101==i&&e.setData({getAwardShow:!0}),e.getusercardcount(!0),e.getTaskList(),a.next=15;break;case 12:a.prev=12,a.t0=a.catch(4),wx.showToast({icon:"none",title:a.t0.message});case 15:case"end":return a.stop()}}),r,null,[[4,12]])})))()})),"hideAwardClick",(function(){this.setData({getAwardShow:!1})}))});
},{isPage:false,isComponent:true,currentFile:'activity-package/business/components/login-float-box/index.js'});require("activity-package/business/components/login-float-box/index.js");$gwx2_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_11 || [];
function gz$gwx2_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'loginGuideShow']])
Z([1,1001])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_11=true;
var x=['./activity-package/business/components/login-guide-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_11_1()
var lQB=_mz(z,'van-popup',['show',0,'zIndex',1],[],e,s,gg)
_(r,lQB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/components/login-guide-box/index.wxml'] = [$gwx2_XC_11, './activity-package/business/components/login-guide-box/index.wxml'];else __wxAppCode__['activity-package/business/components/login-guide-box/index.wxml'] = $gwx2_XC_11( './activity-package/business/components/login-guide-box/index.wxml' );
	;__wxRoute = "activity-package/business/components/login-guide-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/components/login-guide-box/index.js";define("activity-package/business/components/login-guide-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../utils/helper.js"),i=n(require("../../../../utils/dayjs.js")),o=n(require("../../../../utils/cache/cacheutil.js"));function n(t){return t&&t.__esModule?t:{default:t}}Component({properties:{},data:{time:3,loginGuideShow:!1},lifetimes:{attached:function(){var e=this;t=setTimeout((function(){e.countDown()}),1e3),this.loginGuide()},detached:function(){clearTimeout(t)}},methods:{loginGuide:function(){var t=this;if(!(0,e.isLogin)())try{var n=(0,i.default)().format("YYYYMMDD");o.default.get(o.default.lotteryLoginTimes).then((function(e){e!=n&&(t.setData({loginGuideShow:!0}),o.default.put(o.default.lotteryLoginTimes,n,-1))})).catch((function(){t.setData({loginGuideShow:!0}),o.default.put(o.default.lotteryLoginTimes,n,-1)}))}catch(t){}},countDown:function(){var e=this,i=this.data.time;t&&clearTimeout(t),t=setTimeout((function(){--i<1?e.setData({loginGuideShow:!1}):e.setData({time:i},(function(){e.countDown()}))}),1e3)},closeClick:function(){clearTimeout(t),this.setData({loginGuideShow:!1})},loginClick:function(){this.closeClick(),this.triggerEvent("login","guide")}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/business/components/login-guide-box/index.js'});require("activity-package/business/components/login-guide-box/index.js");$gwx2_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_12 || [];
function gz$gwx2_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'beenLottery']],[1,1]])
Z([3,'itemTap'])
Z([3,'lottery lottery--wait'])
Z([3,'lottery__info'])
Z([[6],[[7],[3,'item']],[3,'lotteryEndTimeStr']])
Z([3,'timeEndClick'])
Z(z[4])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'isEnd']]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_12=true;
var x=['./activity-package/business/components/lottery-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_12_1()
var tSB=_v()
_(r,tSB)
if(_oz(z,0,e,s,gg)){tSB.wxVkey=1
}
else{tSB.wxVkey=2
var eTB=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var bUB=_n('view')
_rz(z,bUB,'class',3,e,s,gg)
var oVB=_v()
_(bUB,oVB)
if(_oz(z,4,e,s,gg)){oVB.wxVkey=1
var oXB=_mz(z,'count-timer',['bind:end',5,'endTime',1],[],e,s,gg)
_(oVB,oXB)
}
var xWB=_v()
_(bUB,xWB)
if(_oz(z,7,e,s,gg)){xWB.wxVkey=1
}
oVB.wxXCkey=1
oVB.wxXCkey=3
xWB.wxXCkey=1
_(eTB,bUB)
_(tSB,eTB)
}
tSB.wxXCkey=1
tSB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/components/lottery-card/index.wxml'] = [$gwx2_XC_12, './activity-package/business/components/lottery-card/index.wxml'];else __wxAppCode__['activity-package/business/components/lottery-card/index.wxml'] = $gwx2_XC_12( './activity-package/business/components/lottery-card/index.wxml' );
	;__wxRoute = "activity-package/business/components/lottery-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/components/lottery-card/index.js";define("activity-package/business/components/lottery-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp().AH_STAT;Component({properties:{item:{type:Object,value:{}}},data:{},methods:{itemTap:function(){t.Event.stat("evt","click","wx_lo_activ_my_lo_list_click",{activityId:this.data.item.id}),wx.navigateTo({url:"/activity-package/business/index/index?activityId=".concat(this.data.item.id,"&sourceName=app")})}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/business/components/lottery-card/index.js'});require("activity-package/business/components/lottery-card/index.js");$gwx2_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_13 || [];
function gz$gwx2_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'curUserLotteryStaus']]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_13=true;
var x=['./activity-package/business/components/lottery-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_13_1()
var cZB=_v()
_(r,cZB)
if(_oz(z,0,e,s,gg)){cZB.wxVkey=1
}
cZB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/components/lottery-item/index.wxml'] = [$gwx2_XC_13, './activity-package/business/components/lottery-item/index.wxml'];else __wxAppCode__['activity-package/business/components/lottery-item/index.wxml'] = $gwx2_XC_13( './activity-package/business/components/lottery-item/index.wxml' );
	;__wxRoute = "activity-package/business/components/lottery-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/components/lottery-item/index.js";define("activity-package/business/components/lottery-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{item:{type:Object,value:{}},first:{type:Boolean,value:!1}},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'activity-package/business/components/lottery-item/index.js'});require("activity-package/business/components/lottery-item/index.js");$gwx2_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_14 || [];
function gz$gwx2_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_14=true;
var x=['./activity-package/business/components/lottery-list-share-poster/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_14_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/components/lottery-list-share-poster/index.wxml'] = [$gwx2_XC_14, './activity-package/business/components/lottery-list-share-poster/index.wxml'];else __wxAppCode__['activity-package/business/components/lottery-list-share-poster/index.wxml'] = $gwx2_XC_14( './activity-package/business/components/lottery-list-share-poster/index.wxml' );
	;__wxRoute = "activity-package/business/components/lottery-list-share-poster/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/components/lottery-list-share-poster/index.js";define("activity-package/business/components/lottery-list-share-poster/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),t=n(require("../../../../utils/poster/index.js")),a=n(require("../../../../utils/util.js"));function n(e){return e&&e.__esModule?e:{default:e}}var i=require("../../../../requests/request");Component({properties:{sharedata:{type:Object,value:{shareId:""},observer:function(e,r){e&&this.initData()}}},data:{shareImg:"",saveStatus:!1},methods:{previewImages:function(e){var r=e.currentTarget.dataset.url;wx.previewImage({current:r,urls:[r]})},initData:function(){wx.showLoading({title:"请稍后..."}),this.drawImage()},drawImage:function(){var n=this;return r(e().mark((function r(){var s,u,o,c,d,l;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s="https://z.autoimg.cn/miniprogram_service/wxapp/business_v2/lottery-share-img.jpg",u="",o=n.data.sharedata.shareId,e.next=5,i.GetWxQRcodeByUrl({data:{wxurl:"activity-package/business/list/index",sence:"shareId=".concat(o)}});case 5:if(0===(c=e.sent).returncode&&(u=c.result),u){e.next=10;break}return wx.hideLoading(),e.abrupt("return");case 10:d=n,n.drawImage1=new t.default({obj:d,width:750,height:1334,element:"canvas2",background:"#FFFFFF",progress:function(e){},finish:function(e){wx.hideLoading(),console.log("成功",e),wx.previewImage({urls:[e]})},error:function(e){console.warn("失败",e),wx.hideLoading()}}),l={list:[{type:"image",x:0,y:0,url:"".concat(s),style:{width:750,height:1334}},{type:"image",x:130,y:980,url:"".concat(a.default.proxyImgUrl(u)),style:{width:180,height:180}},{type:"wxml",class:".draw_canvas",limit:".share__canvas",x:0,y:0}]},n.drawImage1.draw(l);case 14:case"end":return e.stop()}}),r)})))()}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/business/components/lottery-list-share-poster/index.js'});require("activity-package/business/components/lottery-list-share-poster/index.js");$gwx2_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_15 || [];
function gz$gwx2_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_15=true;
var x=['./activity-package/business/components/more-active/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_15_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/components/more-active/index.wxml'] = [$gwx2_XC_15, './activity-package/business/components/more-active/index.wxml'];else __wxAppCode__['activity-package/business/components/more-active/index.wxml'] = $gwx2_XC_15( './activity-package/business/components/more-active/index.wxml' );
	;__wxRoute = "activity-package/business/components/more-active/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/components/more-active/index.js";define("activity-package/business/components/more-active/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{recommendActiveList:{type:Array,value:[]}},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'activity-package/business/components/more-active/index.js'});require("activity-package/business/components/more-active/index.js");$gwx2_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_16 || [];
function gz$gwx2_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_16=true;
var x=['./activity-package/business/components/poster/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_16_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/components/poster/index.wxml'] = [$gwx2_XC_16, './activity-package/business/components/poster/index.wxml'];else __wxAppCode__['activity-package/business/components/poster/index.wxml'] = $gwx2_XC_16( './activity-package/business/components/poster/index.wxml' );
	;__wxRoute = "activity-package/business/components/poster/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/components/poster/index.js";define("activity-package/business/components/poster/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=i(require("../../../../utils/poster/index.js")),e=i(require("../../../../utils/util.js"));function i(t){return t&&t.__esModule?t:{default:t}}Component({properties:{showPoster:{type:Boolean,value:!1},sharedata:{type:Object,value:{nickname:"中奖人名字",joinedNumber:100,winningRate:"0.00005",goodsName:""},observer:function(t,e){t&&this.initData()}}},data:{shareImg:"",saveStatus:!1},methods:{previewImages:function(t){var e=t.currentTarget.dataset.url;wx.previewImage({current:e,urls:[e]})},initData:function(){wx.showLoading({title:"请稍后..."}),this.drawImage()},drawImage:function(){var i=this.data.sharedata,a=i.nickname,n=i.joinedNumber,o=i.winningRate,r=i.goodsName,s=(i.lotterySubTitle,i.goodsPic);this.drawImage1=new t.default({obj:this,width:750,height:1334,element:"canvas1",background:"#FFFFFF",progress:function(t){},finish:function(t){wx.hideLoading(),console.log("成功",t),wx.previewImage({urls:[t]})},error:function(t){console.warn("失败",t),wx.hideLoading()}});var c={list:[{type:"image",x:0,y:0,url:"".concat(e.default.proxyImgUrl("https://s.autoimg.cn/quickapp/wx-pro/business/v2/poster.png")),style:{width:750,height:1334}},{type:"text",x:40,y:168,text:"恭喜".concat(a),style:{width:600,height:66,fontSize:48,color:"#ffffff"}},{type:"text",x:40,y:300,text:"本期活动参与者共 ".concat(n," 人"),style:{width:600,height:32,fontSize:28,color:"#ffffff"}},{type:"text",x:40,y:340,text:"中奖概率仅为".concat(o,"的抽奖活动中喜中头彩"),style:{width:600,height:32,fontSize:28,color:"#ffffff"}},{type:"image",x:60,y:462,url:"".concat("https://z.autoimg.cn/miniprogram_service/wxapp/business_v2/lottery-share-bg.png"),style:{width:628,height:502}},{type:"text",x:60,y:560,text:"".concat(r,"免费抽"),style:{width:628,height:66,fontSize:36,textAlign:"center",color:"#ffffff"}},{type:"image",x:224,y:632,url:"".concat(e.default.proxyImgUrl(s)),style:{width:300,height:300}},{type:"image",x:94,y:1022,url:"".concat(e.default.proxyImgUrl("https://s.autoimg.cn/miniprogram/wx-pro/business/code.jpeg")),style:{width:132,height:132}},{type:"wxml",class:".draw_canvas",limit:".share__canvas",x:0,y:0}]};this.drawImage1.draw(c)}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/business/components/poster/index.js'});require("activity-package/business/components/poster/index.js");$gwx2_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_17 || [];
function gz$gwx2_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_17=true;
var x=['./activity-package/business/components/rule-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_17_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/components/rule-box/index.wxml'] = [$gwx2_XC_17, './activity-package/business/components/rule-box/index.wxml'];else __wxAppCode__['activity-package/business/components/rule-box/index.wxml'] = $gwx2_XC_17( './activity-package/business/components/rule-box/index.wxml' );
	;__wxRoute = "activity-package/business/components/rule-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/components/rule-box/index.js";define("activity-package/business/components/rule-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{content:{type:String,value:""}},data:{},methods:{closeClick:function(){this.triggerEvent("close")}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/business/components/rule-box/index.js'});require("activity-package/business/components/rule-box/index.js");$gwx2_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_18 || [];
function gz$gwx2_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_18=true;
var x=['./activity-package/business/components/share-poster-img/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_18_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/components/share-poster-img/index.wxml'] = [$gwx2_XC_18, './activity-package/business/components/share-poster-img/index.wxml'];else __wxAppCode__['activity-package/business/components/share-poster-img/index.wxml'] = $gwx2_XC_18( './activity-package/business/components/share-poster-img/index.wxml' );
	;__wxRoute = "activity-package/business/components/share-poster-img/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/components/share-poster-img/index.js";define("activity-package/business/components/share-poster-img/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=n(require("../../../../utils/poster/index.js")),r=n(require("../../../../utils/util.js"));function n(e){return e&&e.__esModule?e:{default:e}}require("../../../../requests/request");Component({properties:{showPoster:{type:Boolean,value:!1},sharedata:{type:Object,value:{nickname:"",joinedNumber:"",winningRate:"",goodsName:""},observer:function(e,t){e&&this.initData()}}},data:{shareImg:"",saveStatus:!1},methods:{initData:function(){this.drawImage()},drawImage:function(){var n=this;return t(e().mark((function t(){var s,i,o,u,c,g;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:"https://z.autoimg.cn/miniprogram_service/wxapp/business_v2/lottery-share-bg.png",s=n.data.sharedata,i=s.goodsName,o=s.goodsPic,u=36,(i="".concat(i)).length>10&&(u=36-3*(i.length-10)),c=n,n.drawImageCanvas=new a.default({obj:c,width:628,height:502,element:"canvasSharImg",background:"#FFFFFF",progress:function(e){},finish:function(e){c.triggerEvent("sucess",e)}}),g={list:[{type:"image",x:0,y:0,url:"".concat("https://z.autoimg.cn/miniprogram_service/wxapp/business_v2/lottery-share-bg.png"),style:{width:628,height:502}},{type:"text",x:0,y:92,text:"".concat(i,"免费抽"),style:{width:628,height:66,fontSize:u,textAlign:"center",color:"#ffffff"}},{type:"image",x:164,y:178,url:"".concat(r.default.proxyImgUrl(o)),style:{width:300,height:300}},{type:"wxml",class:".draw_canvas",limit:".share__canvas",x:0,y:0}]},n.drawImageCanvas.draw(g);case 9:case"end":return e.stop()}}),t)})))()}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/business/components/share-poster-img/index.js'});require("activity-package/business/components/share-poster-img/index.js");$gwx2_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_19 || [];
function gz$gwx2_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_19=true;
var x=['./activity-package/business/components/share-poster/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_19_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/components/share-poster/index.wxml'] = [$gwx2_XC_19, './activity-package/business/components/share-poster/index.wxml'];else __wxAppCode__['activity-package/business/components/share-poster/index.wxml'] = $gwx2_XC_19( './activity-package/business/components/share-poster/index.wxml' );
	;__wxRoute = "activity-package/business/components/share-poster/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/components/share-poster/index.js";define("activity-package/business/components/share-poster/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=n(require("../../../../utils/poster/index.js")),a=n(require("../../../../utils/util.js"));function n(e){return e&&e.__esModule?e:{default:e}}var i=require("../../../../requests/request");Component({properties:{showPoster:{type:Boolean,value:!1},sharedata:{type:Object,value:{nickname:"",joinedNumber:"",winningRate:"",goodsName:""},observer:function(e,t){e&&this.initData()}}},data:{shareImg:"",saveStatus:!1},methods:{previewImages:function(e){var t=e.currentTarget.dataset.url;wx.previewImage({current:t,urls:[t]})},initData:function(){wx.showLoading({title:"请稍后..."}),this.drawImage()},drawImage:function(){var n=this;return t(e().mark((function t(){var s,o,c,u,l,d,g,h,p,m,w,y;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s="https://z.autoimg.cn/miniprogram_service/wxapp/business_v2/lottery-poster-bg.png",o="",c="https://z.autoimg.cn/miniprogram_service/wxapp/business_v2/lottery-share-bg.png",u=n.data.sharedata,l=u.activityId,d=u.shareId,g=u.goodsName,u.lotterySubTitle,h=u.goodsPic,p=36,(g="".concat(g)).length>10&&(p=36-3*(g.length-10)),console.log(p),e.next=10,i.GetWxQRcodeByUrl({data:{wxurl:"activity-package/business/index/index",sence:"activityId=".concat(l,"&shareId=").concat(d)}});case 10:if(0===(m=e.sent).returncode&&(o=m.result),o){e.next=15;break}return wx.hideLoading(),e.abrupt("return");case 15:w=n,n.drawImage1=new r.default({obj:w,width:750,height:1334,element:"canvas2",background:"#FFFFFF",progress:function(e){},finish:function(e){wx.hideLoading(),console.log("成功",e),wx.previewImage({urls:[e]})},error:function(e){console.warn("失败",e),wx.hideLoading()}}),y={list:[{type:"image",x:0,y:0,url:"".concat(s),style:{width:750,height:1334}},{type:"image",x:60,y:462,url:"".concat(c),style:{width:628,height:502}},{type:"text",x:60,y:560,text:"".concat(g,"免费抽"),style:{width:628,height:66,fontSize:p,textAlign:"center",color:"#ffffff"}},{type:"image",x:224,y:632,url:"".concat(a.default.proxyImgUrl(h)),style:{width:300,height:300}},{type:"image",x:94,y:1022,url:"".concat(a.default.proxyImgUrl(o)),style:{width:132,height:132}},{type:"wxml",class:".draw_canvas",limit:".share__canvas",x:0,y:0}]},n.drawImage1.draw(y);case 19:case"end":return e.stop()}}),t)})))()}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/business/components/share-poster/index.js'});require("activity-package/business/components/share-poster/index.js");$gwx2_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_20 || [];
function gz$gwx2_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'log-list'])
Z([[7],[3,'item1']])
Z([[7],[3,'item2']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_20=true;
var x=['./activity-package/business/components/speed-log-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_20_1()
var e8B=_n('view')
_rz(z,e8B,'class',0,e,s,gg)
var b9B=_v()
_(e8B,b9B)
if(_oz(z,1,e,s,gg)){b9B.wxVkey=1
}
var o0B=_v()
_(e8B,o0B)
if(_oz(z,2,e,s,gg)){o0B.wxVkey=1
}
b9B.wxXCkey=1
o0B.wxXCkey=1
_(r,e8B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/components/speed-log-list/index.wxml'] = [$gwx2_XC_20, './activity-package/business/components/speed-log-list/index.wxml'];else __wxAppCode__['activity-package/business/components/speed-log-list/index.wxml'] = $gwx2_XC_20( './activity-package/business/components/speed-log-list/index.wxml' );
	;__wxRoute = "activity-package/business/components/speed-log-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/components/speed-log-list/index.js";define("activity-package/business/components/speed-log-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e,i,a,n=require("../../../../@babel/runtime/helpers/defineProperty"),r=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),o=require("../../../../@babel/runtime/helpers/asyncToGenerator");Component({properties:{list:{type:Array,value:[],observer:function(){}}},lifetimes:{attached:function(){var t=this;this.animation1=wx.createAnimation({transformOrigin:"0% 50% 0"}),this.animation2=wx.createAnimation({transformOrigin:"0% 50% 0"}),this.setData({item1:this.data.list[0]||null},(function(){t.initData1(),setTimeout((function(){t.setData({item2:t.data.list[1]||null},(function(){t.initData2()}))}),2e3)})),this.loadAnimation()},detached:function(){this.data.remove=!0,clearTimeout(t),clearTimeout(e),clearTimeout(i),clearTimeout(a)}},data:{cursor:1,cursorAnimation:"animation1",otherAnimation:"animation2",cursorItem:"item1",remove:!1},methods:{initData1:function(){var i=this;this.data.remove||(t=setTimeout((function(){i.initData("item1")}),3500),e=setTimeout((function(){i.initData1()}),4e3))},initData2:function(){var t=this;this.data.remove||(i=setTimeout((function(){t.initData("item2")}),3500),a=setTimeout((function(){t.initData2()}),4e3))},loadAnimation:function(i){var a=this;return o(r().mark((function i(){return r().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(!a.data.remove){i.next=2;break}return i.abrupt("return");case 2:t=setTimeout((function(){a.initData()}),3500),e=setTimeout((function(){a.initData()}),5500);case 4:case"end":return i.stop()}}),i)})))()},animationFun:function(t){var a=this;this.data.remove||(this[t].opacity(.9).step({duration:200,delay:0}),this[t].scale(.9).bottom(40).opacity(.7).step({duration:500,delay:1500}),this[t].opacity(0).step({duration:200,delay:1700}),this[t].scale(1).bottom(0).step({duration:0,delay:2e3}),this.setData(n({},t,this[t].export())),e=setTimeout((function(){a.initData(),i=setTimeout((function(){a.animationFun(t)}),1e3)}),4200))},initData:function(t){var e=this;return o(r().mark((function i(){var a,o;return r().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(a=e.data.list.length,o=e.data.cursor,!(a>1)){i.next=10;break}return(o+=1)>=a&&(o=0),e.data.cursor=o,i.next=8,e.setData(n({},t,e.data.list[o]));case 8:return i.next=10,e.setData({cursorItem:"item1"==t?"item2":"item1"});case 10:case"end":return i.stop()}}),i)})))()}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/business/components/speed-log-list/index.js'});require("activity-package/business/components/speed-log-list/index.js");$gwx2_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_21 || [];
function gz$gwx2_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_21=true;
var x=['./activity-package/business/components/subscribe-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_21_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/components/subscribe-box/index.wxml'] = [$gwx2_XC_21, './activity-package/business/components/subscribe-box/index.wxml'];else __wxAppCode__['activity-package/business/components/subscribe-box/index.wxml'] = $gwx2_XC_21( './activity-package/business/components/subscribe-box/index.wxml' );
	;__wxRoute = "activity-package/business/components/subscribe-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/components/subscribe-box/index.js";define("activity-package/business/components/subscribe-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=getApp().AH_STAT;Component({properties:{activityId:{type:String,value:""}},data:{},methods:{closeClick:function(){this.triggerEvent("close")},openTap:function(){var i=this;return t(e().mark((function t(){var r,c,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n.Event.stat("evt","click","wx_lo_activ_subscribe_window_button_click",{activityId:i.data.activityId}),e.prev=1,e.next=4,new Promise((function(e,t){wx.getSetting({withSubscriptions:!0,success:function(t){e(t)},fail:function(e){t(e)}})}));case 4:if(r=e.sent,c=r.subscriptionsSetting.mainSwitch,s=r.subscriptionsSetting.itemSettings,c){e.next=17;break}if("accept"!=s["m5c21PDS6v_1oBYvrdozHM5WF0tvWTrduFB-dnOeEeE"]){e.next=12;break}i.triggerEvent("open"),e.next=15;break;case 12:return e.next=14,new Promise((function(e,t){wx.openSetting({withSubscriptions:!0,success:function(t){e(t)},fail:function(e){t(e)}})}));case 14:i.triggerEvent("open");case 15:e.next=18;break;case 17:i.triggerEvent("open");case 18:e.next=23;break;case 20:e.prev=20,e.t0=e.catch(1),i.triggerEvent("open");case 23:case"end":return e.stop()}}),t,null,[[1,20]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/business/components/subscribe-box/index.js'});require("activity-package/business/components/subscribe-box/index.js");$gwx2_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_22 || [];
function gz$gwx2_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'添加客服'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_22=true;
var x=['./activity-package/business/contact-officer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_22_1()
var fCC=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,fCC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/contact-officer/index.wxml'] = [$gwx2_XC_22, './activity-package/business/contact-officer/index.wxml'];else __wxAppCode__['activity-package/business/contact-officer/index.wxml'] = $gwx2_XC_22( './activity-package/business/contact-officer/index.wxml' );
	;__wxRoute = "activity-package/business/contact-officer/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/contact-officer/index.js";define("activity-package/business/contact-officer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{path:"/activity-package/business/index/index",codeUrl:"https://www3.autoimg.cn/lightapp/g24/M00/74/13/autohomecar__Chtk3WC3HDaAHBu2AADQft-ayI0671.png"},onLoad:function(n){n.seriesid&&this.setData({path:"/activity-package/business/contact/index?seriesid=".concat(n.seriesid,"&seriesname=").concat(n.seriesname),from:"app"})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},previewImages:function(n){var e=this.data.codeUrl;wx.previewImage({current:e,urls:[e]})},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'activity-package/business/contact-officer/index.js'});require("activity-package/business/contact-officer/index.js");$gwx2_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_23 || [];
function gz$gwx2_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'添加客服'])
Z([[7],[3,'from']])
Z(z[0])
Z([[7],[3,'path']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_23=true;
var x=['./activity-package/business/contact/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_23_1()
var hEC=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,hEC)
var oFC=_mz(z,'contact-box',['from',3,'isPage',1,'path',2],[],e,s,gg)
_(r,oFC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/contact/index.wxml'] = [$gwx2_XC_23, './activity-package/business/contact/index.wxml'];else __wxAppCode__['activity-package/business/contact/index.wxml'] = $gwx2_XC_23( './activity-package/business/contact/index.wxml' );
	;__wxRoute = "activity-package/business/contact/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/contact/index.js";define("activity-package/business/contact/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{path:"/activity-package/business/index/index",codeUrl:"https://www3.autoimg.cn/lightapp/g24/M00/74/13/autohomecar__Chtk3WC3HDaAHBu2AADQft-ayI0671.png"},onLoad:function(n){n.seriesid&&this.setData({path:"/activity-package/business/contact/index?seriesid=".concat(n.seriesid,"&seriesname=").concat(n.seriesname),from:"app"})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},previewImages:function(n){var e=this.data.codeUrl;wx.previewImage({current:e,urls:[e]})},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'activity-package/business/contact/index.js'});require("activity-package/business/contact/index.js");$gwx2_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_24 || [];
function gz$gwx2_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'#ffffff'])
Z([3,'navBackHandle'])
Z(z[2])
Z([[7],[3,'canBack']])
Z(z[0])
Z([3,'black'])
Z([3,'奖品详情'])
Z([3,'timelineClick'])
Z([3,'sharePopup'])
Z([[7],[3,'sharedata']])
Z([[7],[3,'sharePosterData']])
Z(z[11])
Z([[7],[3,'shareImgData']])
Z([3,'setShareImg'])
Z(z[13])
Z([3,'transparent'])
Z([3,'onReload'])
Z([3,'#FFFFFF'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'bindScroll'])
Z([3,'page-main-scroll'])
Z([[7],[3,'scrollStatus']])
Z([3,'page-main page-main_padding'])
Z([[7],[3,'bgTopStyle']])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'speedLotteryList']],[3,'length']],[1,0]],[[2,'!='],[[7],[3,'canJoin']],[1,2]]])
Z([[7],[3,'speedLotteryList']])
Z([[6],[[7],[3,'recommendActiveList']],[3,'length']])
Z([3,'addService'])
Z([[7],[3,'recommendActiveList']])
Z([[7],[3,'notEnough']])
Z([3,'getCardClick'])
Z([3,'getUserCard'])
Z([3,'loginTap'])
Z([3,'myFloat'])
Z([[7],[3,'isLogin']])
Z([[7],[3,'shareId']])
Z([3,'hideSuccessClick'])
Z([[2,'&&'],[[6],[[7],[3,'successPopData']],[3,'isShow']],[[2,'>'],[[6],[[7],[3,'successPopData']],[3,'showId']],[1,0]]])
Z([1,1001])
Z(z[38])
Z([3,'devotedCardContinueTap'])
Z([3,'devotedCardMoreTap'])
Z([[7],[3,'partakedCount']])
Z([3,'hideRuleClick'])
Z([3,'bottom'])
Z([1,false])
Z([[2,'&&'],[[2,'!'],[[7],[3,'scrollStatus']]],[[7],[3,'rulePopShow']]])
Z(z[40])
Z(z[45])
Z([[7],[3,'ruleDesc']])
Z([[7],[3,'addressBoxShow']])
Z([3,'6000'])
Z([3,'hideAddressClick'])
Z([3,'posterHandle'])
Z([[7],[3,'goodsName']])
Z([[7],[3,'activityId']])
Z([[7],[3,'lotteryNum']])
Z([[7],[3,'probability']])
Z([[7],[3,'saveAddressEndTimeStr']])
Z([3,'hideFailedClick'])
Z([[7],[3,'failedBoxShow']])
Z(z[53])
Z(z[57])
Z(z[61])
Z(z[56])
Z([[7],[3,'prizedUser']])
Z([[7],[3,'productid']])
Z([3,'hideSubscribeClick'])
Z([[7],[3,'subscribeBoxShow']])
Z(z[53])
Z(z[57])
Z(z[69])
Z([3,'subscriberOpen'])
Z([[7],[3,'contactShow']])
Z(z[53])
Z(z[75])
Z([3,'hideContactClick'])
Z([3,'closeBackClick'])
Z([[7],[3,'drawRecordBack']])
Z(z[53])
Z([3,'leaveAddService'])
Z(z[79])
Z([3,'leaveShareBtnTap'])
Z(z[80])
Z([3,'sharePopupClick'])
Z(z[8])
Z(z[9])
Z([3,'好友参与即可获得额外抽奖机会，立即邀请好友'])
Z(z[34])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([3,'6001'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_24=true;
var x=['./activity-package/business/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_24_1()
var eLC=_mz(z,'app-navigation',['back',0,'background',1,'bind:back',1,'bind:home',2,'canBack',3,'home',4,'iconTheme',5,'title',6],[],e,s,gg)
_(r,eLC)
var bMC=_mz(z,'app-share-popup',['bind:timeline',8,'id',1],[],e,s,gg)
_(r,bMC)
var oNC=_n('poster')
_rz(z,oNC,'sharedata',10,e,s,gg)
_(r,oNC)
var oHC=_v()
_(r,oHC)
if(_oz(z,11,e,s,gg)){oHC.wxVkey=1
var xOC=_n('share-poster')
_rz(z,xOC,'sharedata',12,e,s,gg)
_(oHC,xOC)
}
var lIC=_v()
_(r,lIC)
if(_oz(z,13,e,s,gg)){lIC.wxVkey=1
var oPC=_mz(z,'share-poster-img',['bind:sucess',14,'sharedata',1],[],e,s,gg)
_(lIC,oPC)
}
var fQC=_mz(z,'page-loading',['background',16,'bind:reload',1,'color',2,'networkAwait',3,'networkFailed',4],[],e,s,gg)
_(r,fQC)
var cRC=_mz(z,'view',['bindscroll',21,'class',1,'scrollY',2],[],e,s,gg)
var hSC=_mz(z,'view',['class',24,'style',1],[],e,s,gg)
var oTC=_v()
_(hSC,oTC)
if(_oz(z,26,e,s,gg)){oTC.wxVkey=1
var oVC=_n('speed-log-list')
_rz(z,oVC,'list',27,e,s,gg)
_(oTC,oVC)
}
var cUC=_v()
_(hSC,cUC)
if(_oz(z,28,e,s,gg)){cUC.wxVkey=1
var lWC=_mz(z,'more-active',['bindtap',29,'recommendActiveList',1],[],e,s,gg)
_(cUC,lWC)
}
oTC.wxXCkey=1
oTC.wxXCkey=3
cUC.wxXCkey=1
cUC.wxXCkey=3
_(cRC,hSC)
_(r,cRC)
var aJC=_v()
_(r,aJC)
if(_oz(z,31,e,s,gg)){aJC.wxVkey=1
}
var aXC=_mz(z,'login-float-box',['bind:getCardClick',32,'bind:getUserCard',1,'bind:login',2,'id',3,'isLogin',4,'shareId',5],[],e,s,gg)
_(r,aXC)
var tYC=_mz(z,'van-popup',['bind:close',38,'show',1,'zIndex',2],[],e,s,gg)
var eZC=_mz(z,'devoted-card-box',['bind:close',41,'bind:continue',1,'bind:more',2,'card',3],[],e,s,gg)
_(tYC,eZC)
_(r,tYC)
var b1C=_mz(z,'van-popup',['bind:close',45,'position',1,'safeAreaInsetBottom',2,'show',3,'zIndex',4],[],e,s,gg)
var o2C=_mz(z,'rule-box',['bind:close',50,'content',1],[],e,s,gg)
_(b1C,o2C)
_(r,b1C)
var x3C=_mz(z,'van-popup',['show',52,'zIndex',1],[],e,s,gg)
var o4C=_mz(z,'address',['bind:close',54,'bind:poster',1,'goodsName',2,'lotteryId',3,'lotteryNum',4,'probability',5,'saveAddressEndTimeStr',6],[],e,s,gg)
_(x3C,o4C)
_(r,x3C)
var f5C=_mz(z,'van-popup',['bind:close',61,'show',1,'zIndex',2],[],e,s,gg)
var c6C=_mz(z,'failed-box',['activityId',64,'bind:close',1,'goodsName',2,'prizedUser',3,'productid',4],[],e,s,gg)
_(f5C,c6C)
_(r,f5C)
var h7C=_mz(z,'van-popup',['bind:close',69,'show',1,'zIndex',2],[],e,s,gg)
var o8C=_mz(z,'subscribe-box',['activityId',72,'bind:close',1,'bind:open',2],[],e,s,gg)
_(h7C,o8C)
_(r,h7C)
var tKC=_v()
_(r,tKC)
if(_oz(z,75,e,s,gg)){tKC.wxVkey=1
var c9C=_n('van-popup')
_rz(z,c9C,'show',77,e,s,gg)
var o0C=_n('contact-box')
_rz(z,o0C,'bind:close',78,e,s,gg)
_(c9C,o0C)
_(tKC,c9C)
}
var lAD=_mz(z,'van-popup',['bind:close',79,'show',1,'zIndex',2],[],e,s,gg)
var aBD=_mz(z,'leave-box',['bindaddService',82,'bindcloseBackClick',1,'bindshareBtnTap',2,'drawRecordBack',3],[],e,s,gg)
_(lAD,aBD)
_(r,lAD)
var tCD=_mz(z,'app-share-popup',['bind:share',86,'bind:timeline',1,'id',2,'text',3],[],e,s,gg)
_(r,tCD)
var eDD=_n('login-guide-box')
_rz(z,eDD,'bind:login',90,e,s,gg)
_(r,eDD)
var bED=_mz(z,'app-user-login',['bind:success',91,'id',1,'zIndex',2],[],e,s,gg)
_(r,bED)
var oFD=_n('app-privacy-setting')
_rz(z,oFD,'id',94,e,s,gg)
_(r,oFD)
oHC.wxXCkey=1
oHC.wxXCkey=3
lIC.wxXCkey=1
lIC.wxXCkey=3
aJC.wxXCkey=1
tKC.wxXCkey=1
tKC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/index/index.wxml'] = [$gwx2_XC_24, './activity-package/business/index/index.wxml'];else __wxAppCode__['activity-package/business/index/index.wxml'] = $gwx2_XC_24( './activity-package/business/index/index.wxml' );
	;__wxRoute = "activity-package/business/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/index/index.js";define("activity-package/business/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../@babel/runtime/helpers/objectSpread2"),i=function(t,e){if(!e&&t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var a=l(e);if(a&&a.has(t))return a.get(t);var i={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var s in t)if("default"!==s&&Object.prototype.hasOwnProperty.call(t,s)){var n=r?Object.getOwnPropertyDescriptor(t,s):null;n&&(n.get||n.set)?Object.defineProperty(i,s,n):i[s]=t[s]}i.default=t,a&&a.set(t,i);return i}(require("../../api/api")),r=d(require("../../../utils/dayjs.js")),s=d(require("../../../utils/debounce.js")),n=d(require("../../../utils/cache/cacheutil.js")),o=require("../../utils/helper.js"),c=d(require("../../../service/user.js")),u=require("../util/index");function d(t){return t&&t.__esModule?t:{default:t}}function l(t){if("function"!=typeof WeakMap)return null;var e=new WeakMap,a=new WeakMap;return(l=function(t){return t?a:e})(t)}var h,v,p,f=require("../../../utils/util.js"),y=getApp(),w=y.AH_STAT,g=y.globalData,k=g.windowWidth,_=g.statusBarHeight,m=g.navigationBarHeight,I=function(t){return Math.ceil(750/k*t)};function b(t){var e=t.indexOf("T"),a=t.substr(0,e)+" "+t.substr(e+1,8);a=a.replace(/-/g,"/"),i=(i=new Date(Date.parse(a))).getTime();var i=(i/=1e3)+28800;return 1e3*i}function x(t){if(t.length<4)return t;var e=function(t,e,a){var i=[];function r(t,e){var a=e-t;return parseInt(Math.random()*a+t)}for(;i.length<t;){var s=r(e,a);-1==i.indexOf(s)&&i.push(s)}return i}(3,0,t.length-1);return[t[e[0]],t[e[1]],t[e[2]]]}Page({__loginBack:!1,__waitingFunctionNames:[],data:{navBarShow:!0,statusBarStyle:"height: ".concat(_,"px;"),ruleTopStyle:"top: ".concat(266+I(_),"rpx;"),mineTopStyle:"top: ".concat(450+I(_),"rpx;"),swiperTopStyle:"padding-top: ".concat(I(_),"rpx;"),bgTopStyle:"padding-top: ".concat(I(m),"rpx;"),floatShareStyle:"top: ".concat(46+I(m),"rpx;"),floatRuleStyle:"top: ".concat(106+I(m),"rpx;"),floatStatusStyle:"top: ".concat(I(m),"rpx;"),navBackground:"transparent",navBackgroundChange:"#FF404C",scrollStatus:!0,networkAwait:!0,networkFailed:!1,addressBoxShow:!1,failedBoxShow:!1,rulePopShow:!1,subscribeBoxShow:!1,successPopData:{isShow:!1,showId:0,data:""},lotteryName:"",lotterySubTitle:"",lotteryTimeStr:"",lotteryStaus:!1,lotteryEndTimeStr:0,ruleDesc:"",goodsName:"",goodsPic:"",canJoin:0,isJoined:!1,joinStatus:-1,speedLotteryList:[],probability:"",saveAddressEndTime:"",prizedUser:[],prizedUserSingle:{},contactShow:!1,isAddLotteryStatus:!1,curUserLotteryCount:0,sharePosterData:null,drawRecordBack:!1,recommendActiveList:[],cardCount:1,isLogin:!1,notEnough:!1,devotedPopShow:!1,userIdCode:0,shareId:0,userCardCount:0,canBack:!0,canClick:!0},onLoad:function(t){var e=this;(t=f.handleParameters(t)).activityId||wx.showToast({icon:"none",title:"无activityId非法"}),t.shareId&&"0"!=t.shareId&&(console.log("shareId",t.shareId),this.data.shareId=decodeURIComponent(t.shareId),getApp().globalData.lotteryShareId=this.data.shareId,this.setData({shareId:decodeURIComponent(t.shareId)}),this.shareback()),this.data.activityId=parseInt(t.activityId),this.setData({activityId:parseInt(t.activityId)},(function(){e.getUserIdCode(),e.onReload()}));var i=this.shareEvt();w.Event.stat("evt","pv","wx_lo_activ_page_pv",a(a({},t),i))},onReload:function(){var a=this;this.setData({networkAwait:!0,networkFailed:!1},e(t().mark((function e(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:a.getBaseData();case 1:case"end":return t.stop()}}),e)}))))},onReady:function(){this.widget=this.selectComponent(".wxml-to-canvas")},onShow:(p=e(t().mark((function e(){var a,i=this;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,(0,o.getUserInfo)();case 3:if(t.t0=t.sent,t.t0){t.next=6;break}t.t0={};case 6:a=t.t0,this.setData({isLogin:!!a.userid}),t.next=12;break;case 10:t.prev=10,t.t1=t.catch(0);case 12:this.__waitingFunctionNames.length>0&&(this.__waitingFunctionNames.map((function(t){i[t]()})),this.__waitingFunctionNames=[]),this.getRecommendActiveList();case 14:case"end":return t.stop()}}),e,this,[[0,10]])}))),function(){return p.apply(this,arguments)}),onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:(v=e(t().mark((function e(){var i,r,s,n,o,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=this.data,r=i.lotteryName,s=i.activityId,n=i.shareImg,this.setData({navBarShow:!1}),o=this.data.userIdCode,console.log("userIdCode",o),c=this.shareEvt(),(0,u.todaySharedCountHandle)(this),getApp().AH_STAT.Event.stat("evt","click","wx_lo_activ_share_click",a({typeid:1},c)),t.abrupt("return",{title:r,imageUrl:n,path:"/activity-package/business/index/index?activityId=".concat(s,"&sourceName=mini&shareId=").concat(o)});case 8:case"end":return t.stop()}}),e,this)}))),function(){return v.apply(this,arguments)}),getCanBack:function(){var t=this;try{var e=(0,r.default)().format("YYYYMMDD");n.default.get(n.default.lotteryRetainTimes).then((function(a){a!=e&&t.setData({canBack:!1})})).catch((function(){t.setData({canBack:!1})}))}catch(t){}},setLotteryRetainTimes:function(){this.setData({canBack:!0});var t=(0,r.default)().format("YYYYMMDD"),e=this.shareEvt();w.Event.stat("evt","show","wx_lo_activ_share_window_show",a({},e)),n.default.put(n.default.lotteryRetainTimes,t,-1)},getUserIdCode:function(){var a=this;return e(t().mark((function e(){var r,s,n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,r=a.data.userIdCode,t.next=4,(0,o.getUserInfo)();case 4:if(t.t0=t.sent,t.t0){t.next=7;break}t.t0={};case 7:if(!(s=t.t0)||!s.session||r){t.next=13;break}return t.next=11,i.getsharecode({auth:s?s.session:0});case 11:n=t.sent,a.data.userIdCode=encodeURIComponent(n.result);case 13:t.next=17;break;case 15:t.prev=15,t.t1=t.catch(0);case 17:case"end":return t.stop()}}),e,null,[[0,15]])})))()},shareEvt:function(){var t=getApp().globalData.scene||0;return{share:this.data.shareId?1:0,scene:t,groupShare:[1008,1158,1160,1185].includes(t)?1:0}},shareFloatTap:function(){var t=this.selectComponent("#sharePopup"),e=this.shareEvt();t.show(),w.Event.stat("evt","click","wx_lo_activ_share_click",a({activityId:this.data.activityId,typeid:1},e))},getCardClick:function(){var t=this.shareEvt();w.Event.stat("evt","click","wx_lo_activ_card_click",a({activityId:this.data.activityId},t))},sharePopupClick:function(){var t=this.shareEvt();w.Event.stat("evt","click","wx_lo_activ_share_click",a({activityId:this.data.activityId,typeid:2},t))},timelineClick:function(){var i=this;return e(t().mark((function e(){var r,s,n,o,c,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:r=i.shareEvt(),w.Event.stat("evt","click","wx_lo_activ_share_click",a({activityId:i.data.activityId,typeid:3},r)),s=i.data,n=s.goodsName,o=s.lotterySubTitle,c=s.goodsPic,u=i.data.userIdCode,i.setData({sharePosterData:{shareId:u,activityId:i.data.activityId,goodsName:n,lotterySubTitle:o,goodsPic:c}});case 5:case"end":return t.stop()}}),e)})))()},leaveShareBtnTap:function(t){var e=this.shareEvt();w.Event.stat("evt","click","wx_lo_activ_share_window_click",a({typeid:1},e)),this.setData({drawRecordBack:!1})},shareBtnTap:function(t){var e=this.shareEvt();w.Event.stat("evt","click","wx_lo_activ_share_module_click",a({activityId:this.data.activityId},e))},bindScroll:function(t){},toMpH5:(0,s.default)((function(){var t=this.shareEvt();w.Event.stat("evt","click","wx_lo_activ_add_flg_click",a({activityId:this.data.activityId},t)),this.setData({contactShow:!0})}),300),myPrizePage:(0,s.default)((function(){if(!(0,o.isLogin)())return this.__waitingFunctionNames.push("goPrizePage"),this.__loginBack=!0,void this.loginTap();this.goPrizePage()}),300),goPrizePage:function(){var i=this;return e(t().mark((function e(){var r,s,n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if((0,o.isLogin)()){t.next=2;break}return t.abrupt("return");case 2:r=i.shareEvt(),w.Event.stat("evt","click","wx_lo_activ_page_my_lo_enter_click",a({activityId:i.data.activityId},r)),s=getCurrentPages(),n=-1,s.map((function(t,e){"activity-package/business/my-lottery/index"==t.route&&(n=e)})),n>=0?wx.navigateBack({delta:s.length-n-1}):wx.navigateTo({url:"/activity-package/business/my-lottery/index"});case 8:case"end":return t.stop()}}),e)})))()},showRuleClick:(0,s.default)((function(){this.setData({scrollStatus:!1,rulePopShow:!0})}),300),hideRuleClick:(0,s.default)((function(){this.setData({scrollStatus:!0,rulePopShow:!1})}),300),showSuccessClick:(0,s.default)((function(t){this.setData({scrollStatus:!1,subscribeBoxShow:!1,successPopData:{isShow:!0,showId:1,data:t}})}),300),hideSuccessClick:(0,s.default)((function(){this.setData({scrollStatus:!0,"successPopData.showId":0})}),300),showAddressClick:(0,s.default)((function(){this.setData({scrollStatus:!1,addressBoxShow:!0})}),300),hideAddressClick:(0,s.default)((function(){this.setData({scrollStatus:!0,addressBoxShow:!1})}),300),hideContactClick:function(){this.setData({contactShow:!1})},showFailedClick:(0,s.default)((function(){var t=this;this.setData({scrollStatus:!1,failedBoxShow:!0}),w.Event.stat("evt","show","wx_lo_activ_lose_window_show",{activityId:this.data.activityId});try{n.default.get(n.default.BusinessLottery).then((function(e){e.push(t.data.activityId),n.default.put(n.default.BusinessLottery,e,-1)})).catch((function(){var e=[t.data.activityId];n.default.put(n.default.BusinessLottery,e,-1)}))}catch(t){}}),300),hideFailedClick:(0,s.default)((function(){this.setData({scrollStatus:!0,failedBoxShow:!1})}),300),showSubscribeClick:(0,s.default)((function(){this.setData({scrollStatus:!1,subscribeBoxShow:!0})}),300),hideSubscribeClick:(0,s.default)((function(){var t=this;this.setData({scrollStatus:!0,subscribeBoxShow:!1},(function(){t.showSuccessClick(t.data.lotteryTimeStr)}))}),300),subscriberOpen:function(){var i,r=this,s=this.shareEvt();w.Event.stat("evt","show","wx_lo_activ_subscribe_window_show",a({activityId:this.data.activityId},s)),wx.requestSubscribeMessage({tmplIds:["iaaSE7HEuo_uH-47jh4dQUEQ5i6SCOI5ypMyp6HeQhM"],success:(i=e(t().mark((function e(i){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:console.log("requestSubscribeMessage",i),"accept"===i["iaaSE7HEuo_uH-47jh4dQUEQ5i6SCOI5ypMyp6HeQhM"]?(r.showSuccessClick(r.data.lotteryTimeStr),w.Event.stat("evt","click","wx_lo_activ_subscribe_window_click",a({activityId:r.data.activityId},s)),r.setSubcribenotify()):(r.data.subscribeBoxShow?wx.showToast({icon:"none",duration:3e3,title:"请在小程序右上角更多-设置-通知管理内开启接收通知"}):r.setData({subscribeBoxShow:!0}),w.Event.stat("evt","click","wx_lo_activ_subscribe_window_close_click",a({activityId:r.data.activityId},s)));case 2:case"end":return t.stop()}}),e)}))),function(t){return i.apply(this,arguments)}),fail:function(t){console.log("requestSubscribeMessage-===",t),r.data.subscribeBoxShow?wx.showToast({icon:"none",duration:3e3,title:"请在小程序右上角更多-设置-通知管理内开启接收通知"}):r.setData({subscribeBoxShow:!0}),w.Event.stat("evt","click","wx_lo_activ_subscribe_window_close_click",a({activityId:r.data.activityId},s))}})},setSubcribenotify:function(){var a=this;return e(t().mark((function e(){var r,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,(0,o.getUserInfo)();case 3:return r=t.sent,t.next=6,(0,o.getOpenId)();case 6:return s=t.sent,t.next=9,i.setSubcribenotify({lotteryId:a.data.activityId,sessionlogin:r.session,autohomeId:r.userid,bingoNotify:1,openid:s,activityNotify:0,endPort:1});case 9:t.next=13;break;case 11:t.prev=11,t.t0=t.catch(0);case 13:case"end":return t.stop()}}),e,null,[[0,11]])})))()},timeEndClick:function(){this.setData({canJoin:2,canJoinName:"已结束"}),this.getPrizeData()},joinClick:(0,s.default)((function(){var t=this.data,e=t.canJoin,i=t.partakedCount,r=t.cardCount,s=t.userCardCount;if((0,o.isLogin)())if(0!=e){if(2==e){var n=this.shareEvt();return w.Event.stat("evt","click","wx_lo_activ_done_click",a({activityId:this.data.activityId},n)),void wx.navigateTo({url:"/activity-package/business/list/index"})}i>=50?wx.showToast({icon:"none",title:"已投入最多数量抽奖卡"}):parseInt(r)+parseInt(i)>50?wx.showToast({icon:"none",title:"超出最大数量，请重新投入"}):parseInt(r)>parseInt(s)?this.showNotEnough():this.data.canClick&&this._joinClick()}else wx.showToast({icon:"none",title:"活动尚未开始，不要着急"});else this.loginTap()}),300),showNotEnough:function(){var t=this;this.setData({notEnough:!0}),clearTimeout(h),h=setTimeout((function(){t.setData({notEnough:!1})}),1e3)},shareback:function(){var a=this;return e(t().mark((function e(){var r;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if((0,o.isLogin)()){t.next=2;break}return t.abrupt("return");case 2:return t.next=4,(0,o.getUserInfo)();case 4:if((r=t.sent)&&r.userid){t.next=7;break}return t.abrupt("return");case 7:return t.prev=7,t.next=10,i.shareback({auth:r.session,shareCode:a.data.shareId});case 10:t.next=14;break;case 12:t.prev=12,t.t0=t.catch(7);case 14:case"end":return t.stop()}}),e,null,[[7,12]])})))()},_joinClick:function(){var r=this;return e(t().mark((function e(){var s,n,c,u,d,l,h,v,p;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s=r.data,n=s.activityId,c=s.cardCount,r.data.canClick=!1,t.next=4,(0,o.getUserInfo)();case 4:return u=t.sent,t.next=7,(0,o.getOpenId)();case 7:if(d=t.sent,u&&u.userid){t.next=10;break}return t.abrupt("return");case 10:return l=r.shareEvt(),w.Event.stat("evt","click","wx_lo_activ_in_click",a({activityId:n,userid:u.userid||0},l)),t.prev=12,h={sessionlogin:u.session,platform:"MINI-ALIPAY",lotteryId:n,deviceid:d,autohomeId:u.userid,openid:d,lotterycount:c},(v=r.data.shareId||getApp().globalData.lotteryShareId)&&(h.sharecode=v),console.log("====",h),t.next=19,i.setLotteryClick(h);case 19:0==(p=t.sent).returncode?(r.getBaseData(!0),r.handlePartakeLotteryData()):wx.showToast({icon:"none",title:p.message}),r.data.canClick=!0,t.next=27;break;case 24:t.prev=24,t.t0=t.catch(12),r.data.canClick=!0;case 27:case"end":return t.stop()}}),e,null,[[12,24]])})))()},handlePartakeLotteryData:function(){var a=this;return e(t().mark((function e(){var r,s,n,c,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=a.data.activityId,t.next=3,(0,o.getUserInfo)();case 3:return s=t.sent,t.next=6,(0,o.getOpenId)();case 6:if(n=t.sent,s&&s.userid){t.next=9;break}return t.abrupt("return");case 9:return t.prev=9,c={lotteryId:r,sessionlogin:s.session,openid:n,bingoNotify:1,activityNotify:0,endPort:1},t.next=13,i.getSubscribeState(c);case 13:if(!(0==(u=t.sent).returncode&&u.result&&u.result.length>0&&0===u.result[0].status)){t.next=18;break}a.showSuccessClick(a.data.lotteryTimeStr),t.next=19;break;case 18:throw u;case 19:t.next=24;break;case 21:t.prev=21,t.t0=t.catch(9),a.subscriberOpen();case 24:case"end":return t.stop()}}),e,null,[[9,21]])})))()},getBaseData:function(a){var i=this;return e(t().mark((function e(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,i.getPrizeData();case 2:try{a&&i.selectComponent("#myFloat").getusercardcount()}catch(t){}i.setData({networkAwait:!1});case 4:case"end":return t.stop()}}),e)})))()},getPrizeData:function(){var a=this;return e(t().mark((function e(){var s,c,u,d,l,h,v,p,f,y,w,g,k,_,m,I,S,C,D,E,T,L,B,P,N,A,U,M,R,j,O,H,z,q,F,J,Y,Q,W,G,K,V,X,Z;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s=a.data.activityId,t.prev=1,t.next=4,(0,o.getUserInfo)();case 4:return c=t.sent,t.next=7,i.getLotteryDetails({lotteryId:s,autohomeId:c.userid||0,sessionlogin:c.session||0});case 7:if(0===(u=t.sent).returncode&&u.result){t.next=10;break}throw u;case 10:if(d=u.result,l=d.alipaySpeedLotteryGoods,h=l.status,v=l.lotteryName,p=l.lotterySubTitle,f=l.lotteryTime,y=l.beenLottery,w=l.endTime,g=l.startTime,k=l.ruleDesc,_=l.goodsName,m=l.goodsNum,I=l.goodsMoney,S=l.goodsPicOne,C=l.curUserLotteryResult,D=l.curUserLotteryStaus,E=l.lotteryNum,T=l.curUserLotteryCount,L=void 0===T?0:T,B=l.productid,P=l.productcount,N=l.productconsume,A=d.alipaySpeedLotteryTwoLogList,U=d.alipaySpeedLotteryPrizedUser,M=void 0===U?{}:U,R=d.alipaySpeedLotteryPrizedOrder,j=d.topNLotteryPrizedUser,O=void 0===j?[]:j,H=d.partakedCount,z=b(f),q=b(w),F=b(g),J=(0,r.default)().valueOf(),Y=0,Q="",W="","",K=O||[],V={},F>J?(Y=0,Q="未开始"):J>q?(Y=2,Q="已结束"):(Y=1,Q="进行中",a.getCanBack()),G=(0,r.default)(z).add(7,"day"),(0,o.isLogin)()&&1==y)if(V=M||{},1==C){if(!R&&(0,r.default)(G).valueOf()>(0,r.default)().valueOf()){a.showAddressClick();try{W=/[0]*[.]*[0]*[^0]/.exec("".concat(W=1/E))[0]}catch(t){}}}else 1==D&&n.default.get(n.default.BusinessLottery).then((function(t){t&&!t.includes(s)&&a.showFailedClick()})).catch((function(){a.showFailedClick()}));X=(A||[]).slice(0,7),Z=50-parseInt(H||0),B&&P&&P>N||(B=""),B="",a.setData({remainingCount:Z,partakedCount:H,lotteryName:v,lotteryNum:E,lotterySubTitle:p,goodsName:_,goodsNum:m,goodsMoney:I,goodsPic:S,lotteryTimeStr:(0,r.default)(z).format("MM月DD日 HH:mm"),lotteryEndTimeStr:q,canJoin:Y,canJoinName:Q,lotteryStaus:0===y,isJoined:1===D&&0==L,joinStatus:h,ruleDesc:k,speedLotteryList:(A||[]).slice(0,30),speedLotteryListHeaders:X,speedLotteryListHeadersRandom:x(X),probability:W,saveAddressEndTime:G,saveAddressEndTimeStr:(0,r.default)(G).format("MM月DD日"),prizedUser:K,prizedUserSingle:V,curUserLotteryCount:L,shareImgData:{goodsPic:S,goodsName:_},productid:B}),t.next=34;break;case 31:t.prev=31,t.t0=t.catch(1),console.error("获取奖品信息",t.t0);case 34:case"end":return t.stop()}}),e,null,[[1,31]])})))()},posterHandle:function(){this.hideAddressClick();var t=this.data,e=t.prizedUserSingle,a=t.probability,i=t.lotteryNum,r=t.goodsName,s=t.lotterySubTitle,n=t.goodsPic;this.setData({sharedata:{nickname:e.username,joinedNumber:i,winningRate:a,goodsName:r,lotterySubTitle:s,goodsPic:n}})},closeBackClick:function(t){var e=this.shareEvt();w.Event.stat("evt","click","wx_lo_activ_share_window_click",a({typeid:0},e)),this.setData({drawRecordBack:!1})},devotedCardMoreTap:function(){var t=this.shareEvt();w.Event.stat("evt","click","wx_lo_activ_other_lo_click",a({activityId:this.data.activityId},t))},devotedCardContinueTap:function(){var t=this.shareEvt();w.Event.stat("evt","click","wx_lo_activ_go_on_click",a({activityId:this.data.activityId},t))},getRecommendActiveList:function(){var a=this;return e(t().mark((function e(){var r,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,i.getRecommendActiveList({aid:a.data.activityId,pageSize:3,endport:1});case 3:r=t.sent,s=r.result.items,a.setData({recommendActiveList:s}),t.next=11;break;case 8:t.prev=8,t.t0=t.catch(0),a.setData({recommendActiveList:[]});case 11:case"end":return t.stop()}}),e,null,[[0,8]])})))()},leaveAddService:function(t){var e=this.shareEvt();w.Event.stat("evt","click","wx_lo_activ_share_window_click",a({activityId:this.data.activityId,typeid:2},e)),this.setData({drawRecordBack:!1})},addService:function(){var t=this.shareEvt();w.Event.stat("evt","click","wx_lo_activ_add_flg_click",a({activityId:this.data.activityId},t)),this.toContact()},toContact:function(){wx.navigateTo({url:"/activity-package/business/contact-officer/index"})},reduceCard:function(){var t=this.data,e=t.cardCount,a=t.canJoin;e<=1||2==a||(e--,this.setData({cardCount:e}))},addCard:function(){var t=this.data,e=t.cardCount,a=t.canJoin,i=t.userCardCount;e>=50||e>=i||2==a||(e++,this.setData({cardCount:e}))},confirmCardCount:function(t){var e=t.detail.value;this.setData({cardCount:e})},countInput:function(t){var e=t.detail.value;this.setData({cardCount:e>50?50:e})},hideDevotedClick:(0,s.default)((function(){this.setData({scrollStatus:!0,devotedPopShow:!1})}),300),loginTap:function(t){c.default.appLogin({statArgv:{source:8}})},loginSuccessClick:function(){var a=this;return e(t().mark((function i(){return t().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:setTimeout(e(t().mark((function e(){var i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:i=(0,o.isLogin)(),a.setData({isLogin:i}),a.data.shareId&&a.shareback(),a.getBaseData(),a.getUserIdCode();case 5:case"end":return t.stop()}}),e)}))),200);case 1:case"end":return i.stop()}}),i)})))()},allIn:(0,s.default)((function(){var t=this.data,e=t.remainingCount,a=t.userCardCount;if(!(t.partakedCount>=50)){var i=(0,o.isLogin)()?Math.min(e,a):e;this.setData({cardCount:i})}}),300),getUserCard:function(t){this.setData({userCardCount:t.detail})},navBackHandle:function(){this.data.canBack||(this.setLotteryRetainTimes(),this.setData({drawRecordBack:!0}))},setShareImg:function(t){var e=t.detail;this.setData({shareImg:e})},shareTap:function(){this.selectComponent("#sharePopup").show()}});
},{isPage:true,isComponent:true,currentFile:'activity-package/business/index/index.js'});require("activity-package/business/index/index.js");$gwx2_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_25 || [];
function gz$gwx2_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'navBackground']])
Z([3,'rgba(255,255,255,1)'])
Z(z[0])
Z([3,'white'])
Z([3,''])
Z([3,'timelineClick'])
Z([3,'sharePopup'])
Z([[7],[3,'sharePosterData']])
Z(z[8])
Z([3,'bindScroll'])
Z([3,'page-main-scroll'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[7],[3,'scrollStatus']])
Z([3,'cnt'])
Z([[2,'>'],[[6],[[7],[3,'speedLotteryList']],[3,'length']],[1,0]])
Z([3,'addService'])
Z([3,'prize-info prize-banner flex-center flex-between'])
Z([[7],[3,'speedLotteryList']])
Z([3,'alipayUserId'])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([[6],[[7],[3,'groupList']],[3,'length']])
Z([[7],[3,'groupList']])
Z([3,'index'])
Z([3,'itemTap'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[2,'=='],[[7],[3,'index']],[1,0]])
Z([[7],[3,'item']])
Z([3,'prize-list prize-list_padding'])
Z([[6],[[7],[3,'list']],[3,'length']])
Z([[7],[3,'list']])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'networkAwait']]],[[2,'!'],[[7],[3,'networkFailed']]]],[[2,'=='],[[6],[[7],[3,'groupList']],[3,'length']],[1,0]]],[[2,'=='],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z([3,'https://www3.autoimg.cn/lightapp/g10/M03/78/4E/autohomecar__ChsFVWAc_vqAcvVKAAAmXvML9is338.png'])
Z([3,'#ffffff'])
Z([3,'262'])
Z([3,'一大波奖品正在准备中'])
Z([3,'300'])
Z([3,'transparent'])
Z([3,'onReload'])
Z([3,'#FFFFFF'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'getCardClick'])
Z([3,'loginTap'])
Z([[7],[3,'fromPage']])
Z([3,'myFloat'])
Z([[7],[3,'isLogin']])
Z([[7],[3,'shareId']])
Z([3,'hideRuleClick'])
Z([3,'bottom'])
Z([1,false])
Z([[7],[3,'rulePopShow']])
Z([1,1001])
Z(z[53])
Z([[7],[3,'ruleDesc']])
Z(z[48])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([3,'6001'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_25=true;
var x=['./activity-package/business/list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_25_1()
var fID=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'iconTheme',3,'title',4],[],e,s,gg)
_(r,fID)
var cJD=_mz(z,'app-share-popup',['bind:timeline',6,'id',1],[],e,s,gg)
_(r,cJD)
var oHD=_v()
_(r,oHD)
if(_oz(z,8,e,s,gg)){oHD.wxVkey=1
var hKD=_n('lottery-list-share-poster')
_rz(z,hKD,'sharedata',9,e,s,gg)
_(oHD,hKD)
}
var oLD=_mz(z,'scroll-view',['bindscroll',10,'class',1,'hidden',2,'scrollY',3],[],e,s,gg)
var cMD=_n('view')
_rz(z,cMD,'class',14,e,s,gg)
var oND=_v()
_(cMD,oND)
if(_oz(z,15,e,s,gg)){oND.wxVkey=1
}
var aPD=_mz(z,'view',['bindtap',16,'class',1],[],e,s,gg)
var tQD=_v()
_(aPD,tQD)
var eRD=function(oTD,bSD,xUD,gg){
var fWD=_v()
_(xUD,fWD)
if(_oz(z,20,oTD,bSD,gg)){fWD.wxVkey=1
}
fWD.wxXCkey=1
return xUD
}
tQD.wxXCkey=2
_2z(z,18,eRD,e,s,gg,tQD,'item','index','alipayUserId')
_(cMD,aPD)
var lOD=_v()
_(cMD,lOD)
if(_oz(z,21,e,s,gg)){lOD.wxVkey=1
var cXD=_v()
_(lOD,cXD)
var hYD=function(c1D,oZD,o2D,gg){
var a4D=_mz(z,'lottery-item',['bindtap',24,'data-id',1,'first',2,'item',3],[],c1D,oZD,gg)
_(o2D,a4D)
return o2D
}
cXD.wxXCkey=4
_2z(z,22,hYD,e,s,gg,cXD,'item','index','index')
}
var t5D=_n('view')
_rz(z,t5D,'class',28,e,s,gg)
var e6D=_v()
_(t5D,e6D)
if(_oz(z,29,e,s,gg)){e6D.wxVkey=1
}
var o8D=_v()
_(t5D,o8D)
var x9D=function(fAE,o0D,cBE,gg){
var oDE=_mz(z,'lottery-item',['bindtap',32,'data-id',1,'first',2,'item',3],[],fAE,o0D,gg)
_(cBE,oDE)
return cBE
}
o8D.wxXCkey=4
_2z(z,30,x9D,e,s,gg,o8D,'item','index','index')
var b7D=_v()
_(t5D,b7D)
if(_oz(z,36,e,s,gg)){b7D.wxVkey=1
var cEE=_mz(z,'list-nodata',['backIcon',37,'color',1,'height',2,'text',3,'width',4],[],e,s,gg)
_(b7D,cEE)
}
e6D.wxXCkey=1
b7D.wxXCkey=1
b7D.wxXCkey=3
_(cMD,t5D)
oND.wxXCkey=1
lOD.wxXCkey=1
lOD.wxXCkey=3
_(oLD,cMD)
_(r,oLD)
var oFE=_mz(z,'page-loading',['background',42,'bind:reload',1,'color',2,'networkAwait',3,'networkFailed',4],[],e,s,gg)
_(r,oFE)
var lGE=_mz(z,'login-float-box',['bind:getCardClick',47,'bind:login',1,'fromPage',2,'id',3,'isLogin',4,'shareId',5],[],e,s,gg)
_(r,lGE)
var aHE=_mz(z,'van-popup',['bind:close',53,'position',1,'safeAreaInsetBottom',2,'show',3,'zIndex',4],[],e,s,gg)
var tIE=_mz(z,'rule-box',['bind:close',58,'content',1],[],e,s,gg)
_(aHE,tIE)
_(r,aHE)
var eJE=_n('login-guide-box')
_rz(z,eJE,'bind:login',60,e,s,gg)
_(r,eJE)
var bKE=_mz(z,'app-user-login',['bind:success',61,'id',1,'zIndex',2],[],e,s,gg)
_(r,bKE)
var oLE=_n('app-privacy-setting')
_rz(z,oLE,'id',64,e,s,gg)
_(r,oLE)
oHD.wxXCkey=1
oHD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/list/index.wxml'] = [$gwx2_XC_25, './activity-package/business/list/index.wxml'];else __wxAppCode__['activity-package/business/list/index.wxml'] = $gwx2_XC_25( './activity-package/business/list/index.wxml' );
	;__wxRoute = "activity-package/business/list/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/list/index.js";define("activity-package/business/list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var a=l(t);if(a&&a.has(e))return a.get(e);var r={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var s in e)if("default"!==s&&Object.prototype.hasOwnProperty.call(e,s)){var o=n?Object.getOwnPropertyDescriptor(e,s):null;o&&(o.get||o.set)?Object.defineProperty(r,s,o):r[s]=e[s]}r.default=e,a&&a.set(e,r);return r}(require("../../api/api")),n=u(require("../../../utils/dayjs.js")),s=u(require("../../../utils/debounce.js")),o=require("../../utils/helper.js"),i=require("../util/index.js"),c=u(require("../../../service/user.js"));function u(e){return e&&e.__esModule?e:{default:e}}function l(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,a=new WeakMap;return(l=function(e){return e?a:t})(e)}var p,d,h,g=require("../../../utils/util.js"),f=getApp(),v=f.AH_STAT,x=f.globalData,k=x.windowWidth,w=x.statusBarHeight,y=x.navigationBarHeight,m=function(e){return Math.ceil(750/k*e)};function b(e){var t=e.indexOf("T"),a=e.substr(0,t)+" "+e.substr(t+1,8);a=a.replace(/-/g,"/"),r=(r=new Date(Date.parse(a))).getTime();var r=(r/=1e3)+28800;return 1e3*r}Page({data:{statusBarStyle:"height: ".concat(w,"px;"),ruleTopStyle:"top: ".concat(266+m(w),"rpx;"),mineTopStyle:"top: ".concat(450+m(w),"rpx;"),swiperTopStyle:"top: ".concat(m(y),"rpx;"),floatShareStyle:"top: ".concat(46+m(y),"rpx;"),floatRuleStyle:"top: ".concat(106+m(y),"rpx;"),bgTopStyle:"background-position: 0rpx ".concat(m(w),"rpx;padding-top: ").concat(m(y),"rpx;"),navBackground:"transparent",navBackgroundChange:"#FF624E",list:[],pageEnd:!1,pageSize:10,pageIndex:0,hasMore:!1,networkAwait:!0,networkFailed:!1,isShare:0,speedLotteryList:[],isLogin:!1,rulePopShow:!1,scrollStatus:!0,groupName:"",groupList:"",ruleDesc:"",userIdCode:0,fromPage:"",sharePosterData:null},onLoad:(h=a(e().mark((function a(r){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:r=g.handleParameters(r),this.setData({fromPage:r.from||""}),console.log("options",r),r.shareId&&"0"!=r.shareId&&(console.log("shareId",r.shareId),this.data.shareId=decodeURIComponent(r.shareId),getApp().globalData.lotteryShareId=this.data.shareId,this.setData({shareId:decodeURIComponent(r.shareId)}),this.shareback()),this.getShareCode(),n=this.shareEvt(),v.Event.stat("evt","pv","wx_lo_activ_list_pv",t({},n));case 7:case"end":return e.stop()}}),a,this)}))),function(e){return h.apply(this,arguments)}),getShareCode:function(){var t=this;return a(e().mark((function a(){var n,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,(0,o.getUserInfo)();case 3:if(e.t0=e.sent,e.t0){e.next=6;break}e.t0={};case 6:if(!(n=e.t0)||!n.session){e.next=13;break}return e.next=10,r.getsharecode({auth:n?n.session:0});case 10:s=e.sent,console.log("res",s),t.data.userIdCode=encodeURIComponent(s.result);case 13:e.next=17;break;case 15:e.prev=15,e.t1=e.catch(0);case 17:case"end":return e.stop()}}),a,null,[[0,15]])})))()},shareback:function(){var t=this;return a(e().mark((function a(){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if((0,o.isLogin)()){e.next=2;break}return e.abrupt("return");case 2:return e.next=4,(0,o.getUserInfo)();case 4:if((n=e.sent)&&n.userid){e.next=7;break}return e.abrupt("return");case 7:return e.prev=7,e.next=10,r.shareback({auth:n.session,shareCode:t.data.shareId});case 10:e.next=14;break;case 12:e.prev=12,e.t0=e.catch(7);case 14:case"end":return e.stop()}}),a,null,[[7,12]])})))()},shareEvt:function(){var e=getApp().globalData.scene||0;return{share:this.data.isShare?1:0,scene:e,groupShare:[1008,1158,1160,1185].includes(e)?1:0}},onReady:function(){},onShow:(d=a(e().mark((function t(){var a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,(0,o.getUserInfo)();case 3:if(e.t0=e.sent,e.t0){e.next=6;break}e.t0={};case 6:a=e.t0,this.setData({isLogin:!!a.userid}),e.next=12;break;case 10:e.prev=10,e.t1=e.catch(0);case 12:return e.next=14,this.getList(1);case 14:return e.next=16,this.getList();case 16:case"end":return e.stop()}}),t,this,[[0,10]])}))),function(){return d.apply(this,arguments)}),onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){this.data.hasMore&&(this.data.hasMore=!1,this.getList())},onShareAppMessage:(p=a(e().mark((function a(r){var n,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=this.data.userIdCode,s=this.shareEvt(),v.Event.stat("evt","click","wx_lo_activ_list_wechat_share_click",t({},s)),(0,i.todaySharedCountHandle)(this,{typeid:1}),e.abrupt("return",{title:"周周有开奖  好礼送不停",imageUrl:"https://z.autoimg.cn/miniprogram_service/wxapp/business_v2/share-img.png",path:"/activity-package/business/list/index?shareId=".concat(n)});case 5:case"end":return e.stop()}}),a,this)}))),function(e){return p.apply(this,arguments)}),bindScroll:function(e){var t=0;try{t=e.detail.scrollTop}catch(e){}t>30?"transparent"===this.data.navBackground&&this.setData({navBackground:this.data.navBackgroundChange}):this.data.navBackground===this.data.navBackgroundChange&&this.setData({navBackground:"transparent"})},onReload:function(){var t=this;this.setData({networkAwait:!0,networkFailed:!1},a(e().mark((function a(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getList(1);case 2:return e.next=4,t.getList();case 4:case"end":return e.stop()}}),a)}))))},getList:function(t){var s=this;return a(e().mark((function a(){var i,c,u,l,p,d,h,g,f,v,x,k;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,i=s.data,c=i.pageSize,u=i.pageIndex,e.next=4,(0,o.getUserInfo)();case 4:if(e.t0=e.sent,e.t0){e.next=7;break}e.t0={};case 7:return l=e.t0,p={sessionlogin:l.session||0,autohomeId:l.userid||0,type:t||0,pageSize:c,endport:1},u&&(p.pageIndex=u),e.next=12,r.getLotteryList(p);case 12:d=e.sent,console.log(d),d&&0==d.returncode?(h=d.result,g=h.items,f=h.hasMore,v=h.pageId,x=[],g.map((function(e,t){var a=e.lotteryName,r=e.beenLottery,s=e.lotteryTime,o=e.goodsPicOne,i=e.endTime,c=e.startTime,u=e.id,l=e.partakeLotteryCount,p=e.goodsNum,d=e.goodsName,h=e.lotteryNum,g=e.areaContent,f=e.goodsMoney,v=e.curUserLotteryStaus,k=b(s),w=b(i),y=b(c),m=(0,n.default)().valueOf(),_=0,I="";y>m?(_=0,I="未开始"):m>w?(_=2,I="已结束"):(_=1,I="进行中"),x.push({id:u,lotteryName:a,goodsNum:p,goodsName:d,lotteryNum:h,canJoin:_,canJoinName:I,goodsPic:o,lotteryTimeStr:(0,n.default)(k).format("MM月DD日 HH:mm"),lotteryEndTimeStr:w,beenLottery:r,partakeLotteryCount:l>0?l:1,areaContent:g,goodsMoney:f,curUserLotteryStaus:v})})),1==t?(k="",x.map((function(e,t){k||(k=e.areaContent)})),s.setData({groupList:x,groupName:k})):s.setData({list:x,pageIndex:v}),s.setData({hasMore:f,networkAwait:!1,networkFailed:!1},(function(){0===u&&x.length>0&&0==s.data.speedLotteryList.length&&s.getPrizeData(x[0].id)}))):s.setData({networkAwait:!1,networkFailed:!1}),e.next=19;break;case 17:e.prev=17,e.t1=e.catch(0);case 19:case"end":return e.stop()}}),a,null,[[0,17]])})))()},getPrizeData:function(t){var n=this;return a(e().mark((function a(){var s,i,c,u,l;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,(0,o.getUserInfo)();case 3:if(e.t0=e.sent,e.t0){e.next=6;break}e.t0={};case 6:return s=e.t0,e.next=9,r.getLotteryDetails({lotteryId:t,autoId:0,autohomeId:s.userid||0,sessionlogin:s.session||0});case 9:if(0===(i=e.sent).returncode&&i.result){e.next=12;break}throw i;case 12:c=i.result,u=c.alipaySpeedLotteryGoods.ruleDesc,l=c.alipaySpeedLotteryTwoLogList,n.setData({ruleDesc:u,speedLotteryList:(l||[]).slice(0,30)}),e.next=19;break;case 16:e.prev=16,e.t1=e.catch(0),console.error("获取奖品信息",e.t1);case 19:case"end":return e.stop()}}),a,null,[[0,16]])})))()},shareBtnTap:function(){var e=this.shareEvt();v.Event.stat("evt","click","wx_lo_activ_list_share_click",t({},e)),this.selectComponent("#sharePopup").show()},timelineClick:(0,s.default)((function(){var e=this.shareEvt();v.Event.stat("evt","click","wx_lo_activ_list_hb_share_click",t({},e));var a=this.data.userIdCode;this.setData({sharePosterData:{shareId:a}})}),300),itemTap:function(r){var n=this;return a(e().mark((function a(){var s,i,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return console.log(r),s=r.currentTarget.dataset.id,e.next=4,(0,o.getUserInfo)();case 4:if(e.t0=e.sent,e.t0){e.next=7;break}e.t0={};case 7:i=e.t0,c=n.shareEvt(),v.Event.stat("evt","click","wx_lo_activ_list_click",t({userid:i.userid||0,activityId:s},c)),wx.navigateTo({url:"/activity-package/business/index/index?activityId=".concat(s)});case 11:case"end":return e.stop()}}),a)})))()},myBusinessTap:function(){(0,o.isLogin)()?wx.navigateTo({url:"/activity-package/business/my-lottery/index"}):(0,o.goLogin)()},moreTap:function(){wx.switchTab({url:"/pages/home/index"})},showRuleClick:(0,s.default)((function(){this.setData({rulePopShow:!0,scrollStatus:!1})}),300),hideRuleClick:(0,s.default)((function(){this.setData({scrollStatus:!0,rulePopShow:!1})}),300),addService:function(){var e=this.shareEvt();v.Event.stat("evt","click","wx_lo_activ_list_add_flg_click",t({},e)),this.toContact()},getCardClick:function(){var e=this.shareEvt();v.Event.stat("evt","click","wx_lo_activ_list_card_click",t({},e))},toContact:function(){wx.navigateTo({url:"/activity-package/business/contact-officer/index"})},loginTap:function(e){c.default.appLogin({statArgv:{source:8}})},loginSuccessClick:function(){var t=this;return a(e().mark((function a(){var r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=(0,o.isLogin)(),t.setData({isLogin:r}),t.data.shareId&&t.shareback(),t.getShareCode(),e.next=6,t.getList(1);case 6:return e.next=8,t.getList();case 8:case"end":return e.stop()}}),a)})))()}});
},{isPage:true,isComponent:true,currentFile:'activity-package/business/list/index.js'});require("activity-package/business/list/index.js");$gwx2_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_26 || [];
function gz$gwx2_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'navBackground']])
Z(z[0])
Z([3,'white'])
Z([3,'cnt'])
Z([[7],[3,'bgTopStyle']])
Z([[7],[3,'list']])
Z([3,'index'])
Z([[7],[3,'item']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]],[[7],[3,'pageEnd']]])
Z([3,'#AFB3B8'])
Z([3,'206'])
Z([3,'https://z.autoimg.cn/miniprogram_service/wxapp/business_v2/nodata.png'])
Z([3,''])
Z([3,'232'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_26=true;
var x=['./activity-package/business/my-lottery/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_26_1()
var oNE=_mz(z,'app-navigation',['back',0,'background',1,'home',1,'iconTheme',2],[],e,s,gg)
_(r,oNE)
var fOE=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var hQE=_v()
_(fOE,hQE)
var oRE=function(oTE,cSE,lUE,gg){
var tWE=_n('lottery-card')
_rz(z,tWE,'item',8,oTE,cSE,gg)
_(lUE,tWE)
return lUE
}
hQE.wxXCkey=4
_2z(z,6,oRE,e,s,gg,hQE,'item','index','index')
var cPE=_v()
_(fOE,cPE)
if(_oz(z,9,e,s,gg)){cPE.wxVkey=1
var eXE=_mz(z,'list-nodata',['color',10,'height',1,'logo',2,'text',3,'width',4],[],e,s,gg)
_(cPE,eXE)
}
cPE.wxXCkey=1
cPE.wxXCkey=3
_(r,fOE)
var bYE=_n('app-privacy-setting')
_rz(z,bYE,'id',15,e,s,gg)
_(r,bYE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/my-lottery/index.wxml'] = [$gwx2_XC_26, './activity-package/business/my-lottery/index.wxml'];else __wxAppCode__['activity-package/business/my-lottery/index.wxml'] = $gwx2_XC_26( './activity-package/business/my-lottery/index.wxml' );
	;__wxRoute = "activity-package/business/my-lottery/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/my-lottery/index.js";define("activity-package/business/my-lottery/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=i(t);if(r&&r.has(e))return r.get(e);var n={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in e)if("default"!==o&&Object.prototype.hasOwnProperty.call(e,o)){var s=a?Object.getOwnPropertyDescriptor(e,o):null;s&&(s.get||s.set)?Object.defineProperty(n,o,s):n[o]=e[o]}n.default=e,r&&r.set(e,n);return n}(require("../../api/api")),n=s(require("../../../utils/dayjs.js")),a=s(require("../../../utils/debounce.js")),o=require("../../utils/helper.js");function s(e){return e&&e.__esModule?e:{default:e}}function i(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(i=function(e){return e?r:t})(e)}var u,c,p=getApp(),l=p.AH_STAT,d=p.globalData,f=d.windowWidth,g=(d.statusBarHeight,d.navigationBarHeight);function y(e){var t=e.indexOf("T"),r=e.substr(0,t)+" "+e.substr(t+1,8);r=r.replace(/-/g,"/"),n=(n=new Date(Date.parse(r))).getTime();var n=(n/=1e3)+28800;return 1e3*n}Page({data:{navBackground:"transparent",navBackgroundChange:"#FF4450",bgTopStyle:"padding-top: ".concat((c=g,Math.ceil(750/f*c)+16),"rpx;"),userInfo:"",lotteryType:0,list:[],pageEnd:!1,pageSize:10,pageIndex:0,userCard:0},onLoad:(u=t(e().mark((function t(r){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.getUser();case 2:this.getUserCard(),this.getMyLotteryList(),l.Event.stat("evt","pv","wx_lo_activ_my_lo_page_pv");case 5:case"end":return e.stop()}}),t,this)}))),function(e){return u.apply(this,arguments)}),onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onPageScroll:function(e){e.scrollTop>30?"transparent"===this.data.navBackground&&this.setData({navBackground:this.data.navBackgroundChange}):this.data.navBackground===this.data.navBackgroundChange&&this.setData({navBackground:"transparent"})},getUser:function(){var r=this;return t(e().mark((function t(){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,o.getUserInfo)();case 2:n=e.sent,r.setData({userInfo:n});case 4:case"end":return e.stop()}}),t)})))()},getMyLotteryList:function(){var a=this;return t(e().mark((function t(){var s,i,u,c,p,l;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if((0,o.isLogin)()){e.next=3;break}return(0,o.goLogin)(),e.abrupt("return");case 3:return s=a.data,i=s.userInfo,u=s.lotteryType,e.prev=4,e.next=7,r.getMyLotteryList({autohomeId:i.userid,endport:1,beenLottery:u,sessionlogin:i.session});case 7:c=e.sent,console.log(c),0==c.returncode?(p=c.result.items,l=[],p.map((function(e,t){var r=e.lotteryName,a=e.beenLottery,o=e.lotteryTime,s=e.goodsPicOne,i=e.goodsNum,u=e.endTime,c=e.id,p=e.partakeLotteryCount,d=e.lotteryNum,f=e.curUserLotteryResult,g=y(o),v=y(u),h=(new Date).getTime(),m=1==f;l.push({isEnd:h>v,id:c,lotteryName:r,goodsPic:s,lotteryTimeStr:(0,n.default)(g).format("MM月DD日 HH:mm"),lotteryEndTimeStr:v,beenLottery:a,isWin:m,goodsNum:i,partakeLotteryCount:p,lotteryNum:d,curUserLotteryResult:f})})),a.setData({pageEnd:!0,list:l})):a.setData({pageEnd:!0,list:[]}),e.next=14;break;case 12:e.prev=12,e.t0=e.catch(4);case 14:case"end":return e.stop()}}),t,null,[[4,12]])})))()},getUserCard:function(){var n=this;return t(e().mark((function t(){var a,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if((0,o.isLogin)()){e.next=3;break}return(0,o.goLogin)(),e.abrupt("return");case 3:return a=n.data.userInfo,e.prev=4,e.next=7,r.getUserCard({sessionlogin:a.session});case 7:s=e.sent,console.log(s),0==s.returncode&&n.setData({userCard:s.result}),e.next=14;break;case 12:e.prev=12,e.t0=e.catch(4);case 14:case"end":return e.stop()}}),t,null,[[4,12]])})))()},changeType:(0,a.default)((function(e){var t=this,r=e.currentTarget.dataset.type;this.setData({lotteryType:r},(function(){t.getMyLotteryList()}))}),300),cardTap:(0,a.default)((function(){wx.navigateTo({url:""})}),300),moreTap:(0,a.default)((function(){wx.navigateTo({url:"/activity-package/business/list/index"})}),300)});
},{isPage:true,isComponent:true,currentFile:'activity-package/business/my-lottery/index.js'});require("activity-package/business/my-lottery/index.js");$gwx2_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_27 || [];
function gz$gwx2_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_27=true;
var x=['./activity-package/invite-task/components/friend-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_27_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/invite-task/components/friend-item/index.wxml'] = [$gwx2_XC_27, './activity-package/invite-task/components/friend-item/index.wxml'];else __wxAppCode__['activity-package/invite-task/components/friend-item/index.wxml'] = $gwx2_XC_27( './activity-package/invite-task/components/friend-item/index.wxml' );
	;__wxRoute = "activity-package/invite-task/components/friend-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/invite-task/components/friend-item/index.js";define("activity-package/invite-task/components/friend-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{item:Object},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'activity-package/invite-task/components/friend-item/index.js'});require("activity-package/invite-task/components/friend-item/index.js");$gwx2_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_28 || [];
function gz$gwx2_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_28=true;
var x=['./activity-package/invite-task/components/rule-content/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_28_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/invite-task/components/rule-content/index.wxml'] = [$gwx2_XC_28, './activity-package/invite-task/components/rule-content/index.wxml'];else __wxAppCode__['activity-package/invite-task/components/rule-content/index.wxml'] = $gwx2_XC_28( './activity-package/invite-task/components/rule-content/index.wxml' );
	;__wxRoute = "activity-package/invite-task/components/rule-content/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/invite-task/components/rule-content/index.js";define("activity-package/invite-task/components/rule-content/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'activity-package/invite-task/components/rule-content/index.js'});require("activity-package/invite-task/components/rule-content/index.js");$gwx2_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_29 || [];
function gz$gwx2_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'transparent'])
Z([3,'#333333'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'page'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([1,true])
Z([[6],[[7],[3,'navBar']],[3,'background']])
Z([3,'#FFFFFF'])
Z(z[6])
Z([3,'white'])
Z([3,''])
Z([3,'邀请任务'])
Z([3,'container'])
Z([3,'content'])
Z([[2,'>='],[[6],[[7],[3,'goods']],[3,'length']],[1,1]])
Z(z[15])
Z([[6],[[7],[3,'items']],[3,'length']])
Z([3,'friend__list'])
Z([[7],[3,'items']])
Z([3,'index'])
Z([[7],[3,'item']])
Z([[2,'>='],[[6],[[7],[3,'items']],[3,'length']],[1,10]])
Z([3,'load__more--fontColor'])
Z([3,'没有更多了'])
Z([[7],[3,'pageEnd']])
Z([[2,'&&'],[[7],[3,'pageEnd']],[[2,'==='],[[6],[[7],[3,'items']],[3,'length']],[1,0]]])
Z(z[8])
Z([3,'暂无内容'])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_29=true;
var x=['./activity-package/invite-task/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_29_1()
var f3E=_mz(z,'pageLoading',['background',0,'color',1,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,f3E)
var c4E=_mz(z,'view',['class',4,'hidden',1],[],e,s,gg)
var h5E=_mz(z,'app-navigation',['back',6,'background',1,'color',2,'home',3,'iconTheme',4,'theme',5,'title',6],[],e,s,gg)
_(c4E,h5E)
var o6E=_n('view')
_rz(z,o6E,'class',13,e,s,gg)
var o8E=_n('view')
_rz(z,o8E,'class',14,e,s,gg)
var l9E=_v()
_(o8E,l9E)
if(_oz(z,15,e,s,gg)){l9E.wxVkey=1
}
var a0E=_v()
_(o8E,a0E)
if(_oz(z,16,e,s,gg)){a0E.wxVkey=1
}
l9E.wxXCkey=1
a0E.wxXCkey=1
_(o6E,o8E)
var tAF=_n('rule-content')
_(o6E,tAF)
var c7E=_v()
_(o6E,c7E)
if(_oz(z,17,e,s,gg)){c7E.wxVkey=1
var eBF=_n('view')
_rz(z,eBF,'class',18,e,s,gg)
var xEF=_v()
_(eBF,xEF)
var oFF=function(cHF,fGF,hIF,gg){
var cKF=_n('friend-item')
_rz(z,cKF,'item',21,cHF,fGF,gg)
_(hIF,cKF)
return hIF
}
xEF.wxXCkey=4
_2z(z,19,oFF,e,s,gg,xEF,'item','index','index')
var bCF=_v()
_(eBF,bCF)
if(_oz(z,22,e,s,gg)){bCF.wxVkey=1
var oLF=_mz(z,'app-load-more',['class',23,'endText',1,'loadEnd',2],[],e,s,gg)
_(bCF,oLF)
}
var oDF=_v()
_(eBF,oDF)
if(_oz(z,26,e,s,gg)){oDF.wxVkey=1
var lMF=_mz(z,'list-nodata',['color',27,'text',1],[],e,s,gg)
_(oDF,lMF)
}
bCF.wxXCkey=1
bCF.wxXCkey=3
oDF.wxXCkey=1
oDF.wxXCkey=3
_(c7E,eBF)
}
c7E.wxXCkey=1
c7E.wxXCkey=3
_(c4E,o6E)
_(r,c4E)
var aNF=_mz(z,'app-user-login',['bind:success',29,'id',1],[],e,s,gg)
_(r,aNF)
var tOF=_n('app-privacy-setting')
_rz(z,tOF,'id',31,e,s,gg)
_(r,tOF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/invite-task/index.wxml'] = [$gwx2_XC_29, './activity-package/invite-task/index.wxml'];else __wxAppCode__['activity-package/invite-task/index.wxml'] = $gwx2_XC_29( './activity-package/invite-task/index.wxml' );
	;__wxRoute = "activity-package/invite-task/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/invite-task/index.js";define("activity-package/invite-task/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),n=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var n=i(t);if(n&&n.has(e))return n.get(e);var r={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var s in e)if("default"!==s&&Object.prototype.hasOwnProperty.call(e,s)){var o=a?Object.getOwnPropertyDescriptor(e,s):null;o&&(o.get||o.set)?Object.defineProperty(r,s,o):r[s]=e[s]}r.default=e,n&&n.set(e,r);return r}(require("../../service/complex/api.js")),r=o(require("../../utils/debounce.js")),a=o(require("../../service/user.js")),s=require("../utils/helper.js");function o(e){return e&&e.__esModule?e:{default:e}}function i(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,n=new WeakMap;return(i=function(e){return e?n:t})(e)}Page({data:{navigationBarHeight:getApp().globalData.navigationBarHeight,navBar:{background:"transparent",theme:"#FFFFFF"},networkFailed:!1,networkAwait:!0,sharesId:"",userInfo:null,totalCount:0,integral:0,goods:[],item:[],pageId:0},onLoad:function(n){var r=this;return t(e().mark((function t(){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return getApp().AH_STAT.Event.stat("evt","click","auto_reg_new_user_task_pv"),r.getExchangeGoods(),e.next=4,(0,s.getUserInfo)();case 4:if((n=e.sent)&&(!n||n.userid)){e.next=8;break}return r.setData({networkAwait:!1}),e.abrupt("return");case 8:r.setData({userInfo:n},(function(){r.getIntegral(),r.getTaskCodeUsing(),r.getInvitationFriend()}));case 9:case"end":return e.stop()}}),t)})))()},onReady:function(){},onShow:function(){var n=this;return t(e().mark((function t(){var r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!n.__loginBackFuncName){e.next=6;break}return e.next=3,(0,s.getUserInfo)();case 3:(!(r=e.sent)||r&&!r.userid)&&(n.__loginBackFuncName=""),n.setData({userInfo:r},(function(){n.getIntegral(),n.getTaskCodeUsing(),n.getInvitationFriend()}));case 6:case"end":return e.stop()}}),t)})))()},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){this.getInvitationFriend(1)},onShareAppMessage:function(){return getApp().AH_STAT.Event.stat("evt","click","auto_reg_new_user_task_friends_click"),console.log("/activity-package/welfare/index/index?openFrom=addnewuser&sharesId="+this.data.sharesId),{title:"签到做任务，超多礼品等你换",imageUrl:"https://z.autoimg.cn/miniprogram_service/wxapp/shares-activity/cartoon__pepole.jpg",path:"/activity-package/welfare/index/index?openFrom=addnewuser&sharesId="+this.data.sharesId}},onPageScroll:function(e){e.scrollTop>120?this.setData({navBar:{background:"#F54147"}}):this.setData({navBar:{background:"transparent"}})},loginSuccessClick:function(){var n=this;return t(e().mark((function t(){var r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n.__loginBackFuncName="",e.next=3,(0,s.getUserInfo)();case 3:r=e.sent,n.setData({userInfo:r},(function(){n.getIntegral(),n.getTaskCodeUsing(),n.getInvitationFriend()}));case 5:case"end":return e.stop()}}),t)})))()},goLoginClick:function(){this.__loginBackFuncName=1,a.default.appLogin({statArgv:{source:0}})},getInvitationFriend:function(){var r=arguments,a=this;return t(e().mark((function t(){var s,o,i,c,u,g,p,d,l,f,v,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(s=r.length>0&&void 0!==r[0]?r[0]:0,o=a.data,i=o.pageLoading,c=o.pageEnd,u=o.pageId,!(s<2&&(c||i))){e.next=4;break}return e.abrupt("return");case 4:return 2===s&&(u=0,a.setData({items:[]})),a.setData({pageLoading:!0}),g={uid:0},0!=u&&(g.page_id=a.data.pageId),e.prev=8,e.next=11,n.getInvitationFriend(g);case 11:if(!(p=e.sent).returncode&&p.result){e.next=14;break}throw p;case 14:d=p.result,l=d.items,f=d.pageId,v=d.totalCount,h=d.hasMore,a.setData({items:0!=a.data.pageId?a.data.items.concat(l):l,pageId:0!=l.length?f:0,pageLoading:!1,pageEnd:!h,networkAwait:!1,totalCount:v}),e.next=22;break;case 18:e.prev=18,e.t0=e.catch(8),console.error(e.t0),a.setData({pageEnd:!0,pageLoading:!1});case 22:case"end":return e.stop()}}),t,null,[[8,18]])})))()},getExchangeGoods:function(){var r=this;return t(e().mark((function t(){var a,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,n.getGoodsList({product_type:0});case 3:if((a=e.sent).result){e.next=6;break}throw a;case 6:s=a.result.list,r.setData({goods:0!=s.length?s.slice(0,10):[]}),e.next=14;break;case 10:e.prev=10,e.t0=e.catch(0),console.log,e.t0;case 14:case"end":return e.stop()}}),t,null,[[0,10]])})))()},getIntegral:function(){var r=this;return t(e().mark((function t(){var a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,n.getUserIntegral();case 3:if((a=e.sent).result){e.next=6;break}throw a;case 6:r.setData({integral:a.result?a.result:0}),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(0),console.log(e.t0);case 12:case"end":return e.stop()}}),t,null,[[0,9]])})))()},toGoodsDetail:(0,r.default)(function(){var n=t(e().mark((function t(n){var r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return getApp().AH_STAT.Event.stat("evt","click","auto_reg_new_user_task_gifts_click"),e.next=3,(0,s.getUserInfo)();case 3:if(e.sent.userid){e.next=7;break}return this.goLoginClick(),e.abrupt("return");case 7:r=n.currentTarget.dataset.item,wx.navigateTo({url:"/activity-package/welfare/goods/index?exchangeId=".concat(r.exchangeId,"&productId=").concat(r.productId)});case 9:case"end":return e.stop()}}),t,this)})));return function(e){return n.apply(this,arguments)}}(),300),getTaskCodeUsing:function(){var r=this;return t(e().mark((function t(){var a,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.getNewUserTaskCodeUsing();case 2:a=e.sent,s=a.result,r.setData({sharesId:s});case 5:case"end":return e.stop()}}),t)})))()}});
},{isPage:true,isComponent:true,currentFile:'activity-package/invite-task/index.js'});require("activity-package/invite-task/index.js");$gwx2_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_30 || [];
function gz$gwx2_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_30=true;
var x=['./activity-package/lottery/components/address/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_30_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/lottery/components/address/index.wxml'] = [$gwx2_XC_30, './activity-package/lottery/components/address/index.wxml'];else __wxAppCode__['activity-package/lottery/components/address/index.wxml'] = $gwx2_XC_30( './activity-package/lottery/components/address/index.wxml' );
	;__wxRoute = "activity-package/lottery/components/address/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/lottery/components/address/index.js";define("activity-package/lottery/components/address/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=o(t);if(r&&r.has(e))return r.get(e);var n={},s=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var a in e)if("default"!==a&&Object.prototype.hasOwnProperty.call(e,a)){var i=s?Object.getOwnPropertyDescriptor(e,a):null;i&&(i.get||i.set)?Object.defineProperty(n,a,i):n[a]=e[a]}n.default=e,r&&r.set(e,n);return n}(require("../../../api/api")),s=i(require("../../../../utils/debounce")),a=i(require("../../../../utils/util"));function i(e){return e&&e.__esModule?e:{default:e}}function o(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(o=function(e){return e?r:t})(e)}Component({properties:{prizeInfo:Object},data:{},lifetimes:{attached:function(){this.addressInit()}},methods:{addressInit:function(){var e=this.data.prizeInfo,t=e.name,r=e.phone,n=e.address;this.setData({submitName:t,submitPhone:r,submitAddress:n})},serAdressInfo:(0,s.default)((function(e){var t=e.detail,r=t.value,n=t.value,s=n.address,i=n.name,o=n.phone,u=a.default.regExpName(i),c=a.default.regExpPhone(o),d=!(s.length>0)&&"请填写详细地址";u||c||d?this.showToast(u||c||d):this.submitInfo(r)}),300),submitInfo:function(s){var a=this;return r(e().mark((function r(){var i,o,u,c,d,f;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=a.data,o=i.prizeInfo,u=i.prizeInfo,c=u.addressid,d=u.recordId,s.addressid=c||0,s.recordid=d,e.prev=3,e.next=6,n.setUserAddress(s);case 6:0===(f=e.sent).returncode?(a.triggerEvent("success",t(t({},o),s)),a.triggerEvent("close")):wx.showToast({title:f.message,icon:"none"}),e.next=13;break;case 10:e.prev=10,e.t0=e.catch(3),console.error(e.t0);case 13:case"end":return e.stop()}}),r,null,[[3,10]])})))()},showToast:function(e){wx.showToast({title:e,icon:"none"})}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/lottery/components/address/index.js'});require("activity-package/lottery/components/address/index.js");$gwx2_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_31 || [];
function gz$gwx2_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tapNone'])
Z([3,'layer-box'])
Z([3,'layer__content'])
Z([[7],[3,'layerTitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_31=true;
var x=['./activity-package/lottery/components/layer-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_31_1()
var oRF=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var xSF=_n('view')
_rz(z,xSF,'class',2,e,s,gg)
var oTF=_v()
_(xSF,oTF)
if(_oz(z,3,e,s,gg)){oTF.wxVkey=1
}
var fUF=_n('slot')
_(xSF,fUF)
oTF.wxXCkey=1
_(oRF,xSF)
_(r,oRF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/lottery/components/layer-box/index.wxml'] = [$gwx2_XC_31, './activity-package/lottery/components/layer-box/index.wxml'];else __wxAppCode__['activity-package/lottery/components/layer-box/index.wxml'] = $gwx2_XC_31( './activity-package/lottery/components/layer-box/index.wxml' );
	;__wxRoute = "activity-package/lottery/components/layer-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/lottery/components/layer-box/index.js";define("activity-package/lottery/components/layer-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../utils/helper.js");Component({options:{multipleSlots:!0},properties:{typeId:{type:Number,value:0},layerTitle:{type:String,value:""},disableTitle:{type:Boolean,value:!1}},data:{},lifetimes:{attached:function(){getApp().ah_stat().Event.stat("evt","show","quickapp_follow_window_show",{typeid:this.data.typeId})}},methods:{closeLayer:function(){this.triggerEvent("close")},tapNone:function(){}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/lottery/components/layer-box/index.js'});require("activity-package/lottery/components/layer-box/index.js");$gwx2_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_32 || [];
function gz$gwx2_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'button'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_32=true;
var x=['./activity-package/lottery/components/prize-pool/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_32_1()
var hWF=_n('slot')
_rz(z,hWF,'name',0,e,s,gg)
_(r,hWF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/lottery/components/prize-pool/index.wxml'] = [$gwx2_XC_32, './activity-package/lottery/components/prize-pool/index.wxml'];else __wxAppCode__['activity-package/lottery/components/prize-pool/index.wxml'] = $gwx2_XC_32( './activity-package/lottery/components/prize-pool/index.wxml' );
	;__wxRoute = "activity-package/lottery/components/prize-pool/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/lottery/components/prize-pool/index.js";define("activity-package/lottery/components/prize-pool/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=function(t,e){if(!e&&t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var a=i(e);if(a&&a.has(t))return a.get(t);var r={},s=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var n in t)if("default"!==n&&Object.prototype.hasOwnProperty.call(t,n)){var d=s?Object.getOwnPropertyDescriptor(t,n):null;d&&(d.get||d.set)?Object.defineProperty(r,n,d):r[n]=t[n]}r.default=t,a&&a.set(t,r);return r}(require("../../../api/api.js"));(t=require("../../../../utils/log.js"))&&t.__esModule;function i(t){if("function"!=typeof WeakMap)return null;var e=new WeakMap,a=new WeakMap;return(i=function(t){return t?a:e})(t)}Component({options:{multipleSlots:!0},properties:{list:Array},data:{roundId:0,sharesId:0,isLotterying:!1,current:-1,count:8,timer:0,speed:200,times:0,cycle:10,prize:-1,prizeData:""},lifetimes:{detached:function(){clearTimeout(this.data.timer)}},methods:{startLottery:function(){var t=this;return a(e().mark((function a(){var i,s,n,d,o,u,c,p;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=t.data,s=i.list,n=i.isLotterying,8==s.length){e.next=4;break}return wx.showToast({icon:"none",title:"奖品数量不够"}),e.abrupt("return");case 4:if(!n){e.next=6;break}return e.abrupt("return");case 6:return t.data.isLotterying=!0,t.data.prizeData="",e.prev=8,e.next=11,r.lotteryAction();case 11:if(d=e.sent,t.triggerEvent("reduce"),0!==d.returncode){e.next=24;break}if(o=d.result.prizeId,u=s.map((function(t){return parseInt(t.prizeId)})),!((c=u.indexOf(parseInt(o)))<0)){e.next=19;break}throw d;case 19:t.data.prize=c,t.data.prizeData=d.result,t.startRoll(),e.next=25;break;case 24:throw d;case 25:e.next=33;break;case 27:e.prev=27,e.t0=e.catch(8),p=s.map((function(t){return t.prizeName})).indexOf("谢谢参与"),t.data.prizeData=s[p],t.data.prize=p,t.startRoll();case 33:case"end":return e.stop()}}),a,null,[[8,27]])})))()},gameEnd:function(t){this.triggerEvent("prize",this.data.prizeData)},startRoll:function(){var t=this;if(this.data.times=this.data.times+1,this.oneRoll(),this.data.times>this.data.cycle+10&&this.data.prize===this.data.current){clearTimeout(this.data.timer);var e=this.data.prize;this.data.prize=-1,this.data.times=0,this.data.speed=200,this.data.isLotterying=!1,setTimeout((function(){wx.vibrateLong(),t.gameEnd(e)}),800)}else this.data.times<this.data.cycle?this.data.speed=this.data.speed-10:this.data.times===this.data.cycle?this.data.prize>7&&(this.data.prize=7):this.data.times>this.data.cycle+10&&(0===this.data.prize&&7===this.data.current||this.data.prize===this.data.current+1)?this.data.speed=this.data.speed+110:this.data.speed=this.data.speed+20,this.data.speed<40&&(this.data.speed=40),this.data.timer=setTimeout((function(){t.startRoll()}),this.data.speed)},oneRoll:function(){var t=this.data.current;(t+=1)>this.data.count-1&&(t=0),this.setData({current:t})}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/lottery/components/prize-pool/index.js'});require("activity-package/lottery/components/prize-pool/index.js");$gwx2_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_33 || [];
function gz$gwx2_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_33=true;
var x=['./activity-package/lottery/components/rule-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_33_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/lottery/components/rule-box/index.wxml'] = [$gwx2_XC_33, './activity-package/lottery/components/rule-box/index.wxml'];else __wxAppCode__['activity-package/lottery/components/rule-box/index.wxml'] = $gwx2_XC_33( './activity-package/lottery/components/rule-box/index.wxml' );
	;__wxRoute = "activity-package/lottery/components/rule-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/lottery/components/rule-box/index.js";define("activity-package/lottery/components/rule-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{},data:{items:["1. 每天完成一次查成交价可参与抽奖一次","2. 每天可获得多次抽奖机会","3. 可在首页-全部工具-选车-大屏专属活动查看活动","4. 只有在指定查成交价页面（通过芒果TV相关节目扫码进入）完成询价才能获取抽奖次数，详情以页面提示为准"]},methods:{}});
},{isPage:false,isComponent:true,currentFile:'activity-package/lottery/components/rule-box/index.js'});require("activity-package/lottery/components/rule-box/index.js");$gwx2_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_34 || [];
function gz$gwx2_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'transparent'])
Z([3,'onReload'])
Z([3,'#FFFFFF'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'lottery-box'])
Z([3,'getPrize'])
Z([3,'remainCountReduce'])
Z([3,'prizePool'])
Z([[7],[3,'prizesList']])
Z([[7],[3,'lotteryPrize']])
Z([3,'closeLayer'])
Z([3,'恭喜您'])
Z(z[11])
Z([3,'4'])
Z(z[10])
Z(z[11])
Z([1,true])
Z([3,'未中奖'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_34=true;
var x=['./activity-package/lottery/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_34_1()
var l1F=_mz(z,'page-loading',['background',0,'bind:reload',1,'color',1,'networkAwait',2,'networkFailed',3],[],e,s,gg)
_(r,l1F)
var a2F=_n('view')
_rz(z,a2F,'class',5,e,s,gg)
var t3F=_mz(z,'prize-pool',['bind:prize',6,'bind:reduce',1,'id',2,'list',3],[],e,s,gg)
_(a2F,t3F)
var e4F=_n('rule-box')
_(a2F,e4F)
_(r,a2F)
var oZF=_v()
_(r,oZF)
if(_oz(z,10,e,s,gg)){oZF.wxVkey=1
var b5F=_mz(z,'layer-box',['bind:close',11,'layerTitle',1],[],e,s,gg)
var o6F=_mz(z,'address',['bind:close',13,'data-typeid',1,'prizeInfo',2],[],e,s,gg)
_(b5F,o6F)
_(oZF,b5F)
}
var x7F=_mz(z,'layer-box',['bind:close',16,'disableTitle',1,'layerTitle',2],[],e,s,gg)
_(r,x7F)
var o8F=_n('app-privacy-setting')
_rz(z,o8F,'id',19,e,s,gg)
_(r,o8F)
oZF.wxXCkey=1
oZF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/lottery/index/index.wxml'] = [$gwx2_XC_34, './activity-package/lottery/index/index.wxml'];else __wxAppCode__['activity-package/lottery/index/index.wxml'] = $gwx2_XC_34( './activity-package/lottery/index/index.wxml' );
	;__wxRoute = "activity-package/lottery/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/lottery/index/index.js";define("activity-package/lottery/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=function(t,e){if(!e&&t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var r=i(e);if(r&&r.has(t))return r.get(t);var n={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in t)if("default"!==o&&Object.prototype.hasOwnProperty.call(t,o)){var u=a?Object.getOwnPropertyDescriptor(t,o):null;u&&(u.get||u.set)?Object.defineProperty(n,o,u):n[o]=t[o]}n.default=t,r&&r.set(t,n);return n}(require("../../api/api")),n=(o(require("../../../utils/util.js")),o(require("../../../utils/debounce.js"))),a=require("../../utils/helper.js");function o(t){return t&&t.__esModule?t:{default:t}}function i(t){if("function"!=typeof WeakMap)return null;var e=new WeakMap,r=new WeakMap;return(i=function(t){return t?r:e})(t)}Page({__waitingFunctionNames:[],data:{networkAwait:!0,networkFailed:!1,prizesList:[1,2,3,4,5,6,7,8],userInfo:"",userCanLottery:!1,lotteryPrize:"",lotteryFailed:!1,disLottery:!1},onLoad:function(t){getApp().ah_stat().Page.init(t),this.onReload()},onReload:function(){var r=this,n=this.options.shareFrom;this.setData({shareFrom:n,networkAwait:!0,networkFailed:!1},e(t().mark((function e(){var n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,a.getUserInfo)();case 2:n=t.sent,r.setData({userInfo:n},(function(){r.getBaseData()}));case 4:case"end":return t.stop()}}),e)}))))},onReady:function(){},onShow:function(){this.continueFunction(),getApp().ah_stat().Event.stat("evt","pv","auto_tv_turntable_page_pv",this.options)},continueFunction:function(){var r=this;return e(t().mark((function e(){var n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,a.getUserInfo)();case 2:(n=t.sent).userid&&r.setData({userInfo:n},(function(){r.__waitingFunctionNames.length&&(r.__waitingFunctionNames.map((function(t){r[t]()})),r.__waitingFunctionNames=[])}));case 4:case"end":return t.stop()}}),e)})))()},toLogin:function(){wx.navigateTo({url:"/view/login/login?noauth=1"})},toRecord:(0,n.default)((function(){this.__toRecord()}),300),__toRecord:function(){var r=this;return e(t().mark((function e(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r.data.userInfo.userid){t.next=5;break}return r.__waitingFunctionNames.push("__toRecord"),r.__waitingFunctionNames.push("getLotteryCount"),r.toLogin(),t.abrupt("return");case 5:wx.navigateTo({url:"/activity-package/lottery/my-record/index"});case 6:case"end":return t.stop()}}),e)})))()},closeLayer:(0,n.default)((function(t){this.setData({lotteryPrize:"",lotteryFailed:!1,disLottery:!1})}),300),lotteryStart:(0,n.default)((function(t){getApp().ah_stat().Event.stat("evt","click","auto_tv_turntable_page_done_click"),this.closeLayer(),this.__lotteryStart()}),300),__lotteryStart:function(){var r=this;return e(t().mark((function e(){var n,a,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=r.data,a=n.userInfo,o=n.userCanLottery,a.userid){t.next=5;break}return r.__waitingFunctionNames.push("getLotteryCount"),r.toLogin(),t.abrupt("return");case 5:o?r.selectComponent("#prizePool").startLottery():wx.showToast({icon:"none",title:"暂无抽奖机会"});case 6:case"end":return t.stop()}}),e)})))()},remainCountReduce:function(t){this.getLotteryCount()},getPrize:function(t){"谢谢参与"!==t.detail.prizeName?this.setData({lotteryPrize:t.detail}):this.setData({lotteryFailed:!0})},getBaseData:function(){var r=this;return e(t().mark((function e(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,r.getPrizeList();case 2:return t.next=4,r.getLotteryCount();case 4:r.setData({networkAwait:!1});case 5:case"end":return t.stop()}}),e)})))()},getPrizeList:function(){var n=this;return e(t().mark((function e(){var a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,r.getLotteryPrizeList();case 3:0===(a=t.sent).returncode&&n.setData({prizesList:a.result}),t.next=9;break;case 7:t.prev=7,t.t0=t.catch(0);case 9:case"end":return t.stop()}}),e,null,[[0,7]])})))()},getLotteryCount:function(){var n=this;return e(t().mark((function e(){var a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n.data.userInfo.userid){t.next=3;break}return t.abrupt("return");case 3:return t.prev=3,t.next=6,r.getUserLotteryCount();case 6:if(0!==(a=t.sent).returncode||"有抽奖资格"!==a.message){t.next=11;break}n.setData({userCanLottery:!0}),t.next=12;break;case 11:throw a;case 12:t.next=17;break;case 14:t.prev=14,t.t0=t.catch(3),n.setData({userCanLottery:!1});case 17:case"end":return t.stop()}}),e,null,[[3,14]])})))()}});
},{isPage:true,isComponent:true,currentFile:'activity-package/lottery/index/index.js'});require("activity-package/lottery/index/index.js");$gwx2_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_35 || [];
function gz$gwx2_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'transparent'])
Z([3,'onReload'])
Z([3,'#FFFFFF'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[7],[3,'prizeInfo']])
Z([3,'closeLayer'])
Z([3,'layer-main'])
Z([[2,'=='],[[7],[3,'prizeId']],[1,39]])
Z([3,'setAddressSuccess'])
Z(z[5])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_35=true;
var x=['./activity-package/lottery/my-record/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_35_1()
var hAG=_mz(z,'page-loading',['background',0,'bind:reload',1,'color',1,'networkAwait',2,'networkFailed',3],[],e,s,gg)
_(r,hAG)
var c0F=_v()
_(r,c0F)
if(_oz(z,5,e,s,gg)){c0F.wxVkey=1
var oBG=_n('layer-box')
_rz(z,oBG,'bind:close',6,e,s,gg)
var cCG=_n('view')
_rz(z,cCG,'class',7,e,s,gg)
var oDG=_v()
_(cCG,oDG)
if(_oz(z,8,e,s,gg)){oDG.wxVkey=1
}
var lEG=_mz(z,'address',['bind:success',9,'prizeInfo',1],[],e,s,gg)
_(cCG,lEG)
oDG.wxXCkey=1
_(oBG,cCG)
_(c0F,oBG)
}
var aFG=_n('app-privacy-setting')
_rz(z,aFG,'id',11,e,s,gg)
_(r,aFG)
c0F.wxXCkey=1
c0F.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/lottery/my-record/index.wxml'] = [$gwx2_XC_35, './activity-package/lottery/my-record/index.wxml'];else __wxAppCode__['activity-package/lottery/my-record/index.wxml'] = $gwx2_XC_35( './activity-package/lottery/my-record/index.wxml' );
	;__wxRoute = "activity-package/lottery/my-record/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/lottery/my-record/index.js";define("activity-package/lottery/my-record/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=s(t);if(r&&r.has(e))return r.get(e);var n={},i=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var a in e)if("default"!==a&&Object.prototype.hasOwnProperty.call(e,a)){var o=i?Object.getOwnPropertyDescriptor(e,a):null;o&&(o.get||o.set)?Object.defineProperty(n,a,o):n[a]=e[a]}n.default=e,r&&r.set(e,n);return n}(require("../../api/api")),i=o(require("../../../utils/dayjs")),a=o(require("../../../utils/debounce"));function o(e){return e&&e.__esModule?e:{default:e}}function s(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(s=function(e){return e?r:t})(e)}Page({data:{networkAwait:!0,networkFailed:!1,prizes:{isGeting:!1,isEnd:!1,pageIndex:1,pageSize:20,pageList:[]},prizeInfo:""},onLoad:function(e){this.getList(0)},onReload:function(){this.setData({networkAwait:!0,networkFailed:!1}),this.getList(-1)},onShow:function(){getApp().ah_stat().pvBegin("quickapp_follow_activity_done_pv")},onHide:function(){getApp().ah_stat().pvEnd("quickapp_follow_activity_done_pv")},onUnload:function(){getApp().ah_stat().pvEnd("quickapp_follow_activity_done_pv")},onReachBottom:function(){},showSetAddress:(0,a.default)((function(e){var t=e.currentTarget.dataset.item;this.setData({prizeInfo:t})}),300),setAddressSuccess:function(e){var t=this;this.closeLayer(),this.setData({"prizes.isEnd":!1},(function(){t.getList(-1)}))},closeLayer:(0,a.default)((function(){this.setData({prizeInfo:""})}),300),getList:function(a){var o=this;return r(e().mark((function r(){var s,u,p,c,d,f;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(s=o.data.prizes,u=s.isGeting,p=s.isEnd,c=s.pageList,!u){e.next=4;break}return console.log("正在加载"),e.abrupt("return");case 4:if(!p){e.next=7;break}return console.log("已经获取完了"),e.abrupt("return");case 7:return a<=0&&(c=[]),e.prev=8,o.data.prizes.isGeting=!0,e.next=12,n.getUserRecord();case 12:if(0!==(d=e.sent).returncode){e.next=17;break}return r=d.result,f=(r||[]).map((function(e){return{addressid:e.id,prizeId:e.prizeId,recordId:e.recordId,prizeName:e.prizeName,winDate:(0,i.default)(e.createdSTime).format("YYYY.M.D"),name:e.name||"",phone:e.phone||"",address:e.address||""}})),o.setData({"prizes.pageList":[].concat(t(c),t(f)),"prizes.isEnd":!0,"prizes.isGeting":!1,networkAwait:!1}),e.abrupt("return");case 17:throw d;case 20:e.prev=20,e.t0=e.catch(8),console.error("中奖记录",e.t0),o.setData({"prizes.isEnd":!0,"prizes.isGeting":!1,networkAwait:!1});case 24:case"end":return e.stop()}var r}),r,null,[[8,20]])})))()}});
},{isPage:true,isComponent:true,currentFile:'activity-package/lottery/my-record/index.js'});require("activity-package/lottery/my-record/index.js");$gwx2_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_36 || [];
function gz$gwx2_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_36=true;
var x=['./activity-package/luckybox/components/address/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_36_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/luckybox/components/address/index.wxml'] = [$gwx2_XC_36, './activity-package/luckybox/components/address/index.wxml'];else __wxAppCode__['activity-package/luckybox/components/address/index.wxml'] = $gwx2_XC_36( './activity-package/luckybox/components/address/index.wxml' );
	;__wxRoute = "activity-package/luckybox/components/address/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/luckybox/components/address/index.js";define("activity-package/luckybox/components/address/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=i(require("../../../../utils/debounce.js")),s=i(require("../../../../utils/util.js")),n=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=a(t);if(r&&r.has(e))return r.get(e);var s={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var o=n?Object.getOwnPropertyDescriptor(e,i):null;o&&(o.get||o.set)?Object.defineProperty(s,i,o):s[i]=e[i]}s.default=e,r&&r.set(e,s);return s}(require("../../../api/api.js"));function a(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(a=function(e){return e?r:t})(e)}function i(e){return e&&e.__esModule?e:{default:e}}Component({properties:{recordId:{type:Number,value:0},result:{type:Object,value:null}},data:{cityInfo:null},lifetimes:{attached:function(){var e=this,t=this.data.result;if(t){var r=t.name,s=t.phone,n=t.address;this.setData({setName:r,setPhone:s,setAddress:n||"请输入详细地址"},(function(){if("请输入详细地址"===e.data.setAddress)var t=setTimeout((function(){e.setData({setAddress:""}),clearTimeout(t)}),50)}))}else this.setData({setAddress:"请输入详细地址"},(function(){var t=setTimeout((function(){e.setData({setAddress:""}),clearTimeout(t)}),50)}))}},methods:{submitAddressClick:(0,r.default)((function(e){getApp().AH_STAT.Event.stat("evt","click","auto_gacha_window_click",{typeid:4});var t=e.detail,r=t.value,n=t.value,a=n.address,i=n.name,o=n.phone,u=s.default.regExpName(i),d=s.default.regExpPhone(o),c=!(a.length>0)&&"请填写详细地址";u||d||c?wx.showToast({icon:"none",title:u||d||c}):this.submitInfo(r)}),300),submitInfo:function(r){var s=this;return t(e().mark((function t(){var a,i,o,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=s.data,i=a.result,o=a.recordId,r.addressid=0,r.recordid=o,i&&(r.addressid=i.id,r.recordid=i.recordId),e.prev=4,e.next=7,n.setUserAddress(r);case 7:0===(u=e.sent).returncode?(wx.showToast({icon:"success",title:"保存成功"}),i&&s.triggerEvent("success",{current:i._index,data:{id:u.result,name:r.name,phone:r.phone,address:r.address}}),s.triggerEvent("close")):wx.showToast({title:u.message,icon:"none"}),e.next=14;break;case 11:e.prev=11,e.t0=e.catch(4),console.error(e.t0);case 14:case"end":return e.stop()}}),t,null,[[4,11]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/luckybox/components/address/index.js'});require("activity-package/luckybox/components/address/index.js");$gwx2_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_37 || [];
function gz$gwx2_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_37=true;
var x=['./activity-package/luckybox/components/player/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_37_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/luckybox/components/player/index.wxml'] = [$gwx2_XC_37, './activity-package/luckybox/components/player/index.wxml'];else __wxAppCode__['activity-package/luckybox/components/player/index.wxml'] = $gwx2_XC_37( './activity-package/luckybox/components/player/index.wxml' );
	;__wxRoute = "activity-package/luckybox/components/player/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/luckybox/components/player/index.js";define("activity-package/luckybox/components/player/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=[0,0,0,0,1,2,3,3,4,7,7],r=function(){var r=Math.floor(Math.random()*t.length);return"https://z.autoimg.cn/miniprogram_service/wxapp/luckyball/dan/".concat(t[r],".png")};Component({properties:{},data:{turnRight:!1,renderBalls:[],renderPrize:[]},lifetimes:{attached:function(){this.creatBalls()}},methods:{startClick:function(t){var r=this;this.__timerName&&clearTimeout(this.__timerName),this.setData({turnRight:!0},(function(){r.__timerName=setTimeout((function(){r.setData({turnRight:!1})}),1e3*t)}))},creatBalls:function(){var t=new Array(11).fill(0).map((function(t){return r()})),a=new Array(9).fill(0).map((function(t,r){return"https://z.autoimg.cn/miniprogram_service/wxapp/luckyball/ball/".concat(r,".png?v=1")}));this.setData({renderBalls:t,renderPrize:a})}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/luckybox/components/player/index.js'});require("activity-package/luckybox/components/player/index.js");$gwx2_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_38 || [];
function gz$gwx2_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popbox'])
Z([[2,'!=='],[[7],[3,'title']],[1,1]])
Z([3,'pop__buttons'])
Z([[2,'==='],[[7],[3,'title']],[1,3]])
Z([[2,'==='],[[7],[3,'title']],[1,0]])
Z([[2,'==='],[[7],[3,'title']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_38=true;
var x=['./activity-package/luckybox/components/pop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_38_1()
var oJG=_n('view')
_rz(z,oJG,'class',0,e,s,gg)
var oLG=_n('slot')
_(oJG,oLG)
var xKG=_v()
_(oJG,xKG)
if(_oz(z,1,e,s,gg)){xKG.wxVkey=1
var fMG=_n('view')
_rz(z,fMG,'class',2,e,s,gg)
var cNG=_v()
_(fMG,cNG)
if(_oz(z,3,e,s,gg)){cNG.wxVkey=1
}
var hOG=_v()
_(fMG,hOG)
if(_oz(z,4,e,s,gg)){hOG.wxVkey=1
}
var oPG=_v()
_(fMG,oPG)
if(_oz(z,5,e,s,gg)){oPG.wxVkey=1
}
cNG.wxXCkey=1
hOG.wxXCkey=1
oPG.wxXCkey=1
_(xKG,fMG)
}
xKG.wxXCkey=1
_(r,oJG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/luckybox/components/pop/index.wxml'] = [$gwx2_XC_38, './activity-package/luckybox/components/pop/index.wxml'];else __wxAppCode__['activity-package/luckybox/components/pop/index.wxml'] = $gwx2_XC_38( './activity-package/luckybox/components/pop/index.wxml' );
	;__wxRoute = "activity-package/luckybox/components/pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/luckybox/components/pop/index.js";define("activity-package/luckybox/components/pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{title:Number},data:{},methods:{closeClick:function(){this.triggerEvent("close")},confirmClick:function(){this.triggerEvent("click")}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/luckybox/components/pop/index.js'});require("activity-package/luckybox/components/pop/index.js");$gwx2_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_39 || [];
function gz$gwx2_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'抽奖赢iphone'])
Z([3,'luckbox'])
Z([[2,'>'],[[6],[[7],[3,'lotteryList']],[3,'length']],[1,0]])
Z([3,'game'])
Z([[6],[[7],[3,'prizeList']],[3,'length']])
Z([[7],[3,'costCoinNumber']])
Z([3,'van-toast'])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([3,'closePopupClick'])
Z([3,'https://z.autoimg.cn/miniprogram_service/wxapp/luckyball/popup-close.png'])
Z(z[0])
Z([3,'background: transparent;'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'lotteryResultShow']],[[7],[3,'lotteryResult']]],[[2,'||'],[[2,'<'],[[6],[[7],[3,'lotteryResult']],[3,'prizeId']],[1,0]],[[2,'==='],[[6],[[7],[3,'lotteryResult']],[3,'prizeName']],[1,'谢谢参与']]]])
Z([3,'200'])
Z([3,'toActivityClick'])
Z([3,'3'])
Z(z[11])
Z(z[12])
Z(z[0])
Z(z[14])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'lotteryResultShow']],[[7],[3,'lotteryResult']]],[[2,'>'],[[6],[[7],[3,'lotteryResult']],[3,'prizeId']],[1,0]]],[[2,'!=='],[[6],[[7],[3,'lotteryResult']],[3,'prizeName']],[1,'谢谢参与']]])
Z(z[16])
Z([[2,'==='],[[6],[[7],[3,'lotteryResult']],[3,'prizeType']],[1,3]])
Z([3,'toRecordClick'])
Z([3,'2'])
Z([3,'toAddressClick'])
Z([3,'0'])
Z(z[11])
Z(z[12])
Z(z[0])
Z(z[14])
Z([[7],[3,'editAddressShow']])
Z(z[16])
Z([3,'1'])
Z(z[11])
Z([[6],[[7],[3,'lotteryResult']],[3,'recordId']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_39=true;
var x=['./activity-package/luckybox/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_39_1()
var oRG=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,oRG)
var lSG=_n('view')
_rz(z,lSG,'class',3,e,s,gg)
var aTG=_v()
_(lSG,aTG)
if(_oz(z,4,e,s,gg)){aTG.wxVkey=1
}
var bWG=_n('player')
_rz(z,bWG,'id',5,e,s,gg)
_(lSG,bWG)
var tUG=_v()
_(lSG,tUG)
if(_oz(z,6,e,s,gg)){tUG.wxVkey=1
}
var eVG=_v()
_(lSG,eVG)
if(_oz(z,7,e,s,gg)){eVG.wxVkey=1
}
aTG.wxXCkey=1
tUG.wxXCkey=1
eVG.wxXCkey=1
_(r,lSG)
var oXG=_n('van-toast')
_rz(z,oXG,'id',8,e,s,gg)
_(r,oXG)
var xYG=_mz(z,'app-user-login',['bind:success',9,'id',1],[],e,s,gg)
_(r,xYG)
var oZG=_mz(z,'van-popup',['bind:close',11,'closeIcon',1,'closeable',2,'customStyle',3,'show',4,'zIndex',5],[],e,s,gg)
var f1G=_mz(z,'pop',['bind:click',17,'title',1],[],e,s,gg)
_(oZG,f1G)
_(r,oZG)
var c2G=_mz(z,'van-popup',['bind:close',19,'closeIcon',1,'closeable',2,'customStyle',3,'show',4,'zIndex',5],[],e,s,gg)
var h3G=_v()
_(c2G,h3G)
if(_oz(z,25,e,s,gg)){h3G.wxVkey=1
var o4G=_mz(z,'pop',['bind:click',26,'title',1],[],e,s,gg)
_(h3G,o4G)
}
else{h3G.wxVkey=2
var c5G=_mz(z,'pop',['bind:click',28,'title',1],[],e,s,gg)
_(h3G,c5G)
}
h3G.wxXCkey=1
h3G.wxXCkey=3
h3G.wxXCkey=3
_(r,c2G)
var o6G=_mz(z,'van-popup',['bind:close',30,'closeIcon',1,'closeable',2,'customStyle',3,'show',4,'zIndex',5],[],e,s,gg)
var l7G=_n('pop')
_rz(z,l7G,'title',36,e,s,gg)
var a8G=_mz(z,'address',['bind:close',37,'recordId',1],[],e,s,gg)
_(l7G,a8G)
_(o6G,l7G)
_(r,o6G)
var t9G=_n('app-privacy-setting')
_rz(z,t9G,'id',39,e,s,gg)
_(r,t9G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/luckybox/index/index.wxml'] = [$gwx2_XC_39, './activity-package/luckybox/index/index.wxml'];else __wxAppCode__['activity-package/luckybox/index/index.wxml'] = $gwx2_XC_39( './activity-package/luckybox/index/index.wxml' );
	;__wxRoute = "activity-package/luckybox/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/luckybox/index/index.js";define("activity-package/luckybox/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=p(require("../../miniprogram_npm/@vant/weapp/toast/toast")),n=l(require("../../api/api")),i=(l(require("../../../service/complex/api.js")),p(require("../../../service/user.js"))),s=p(require("../../../utils/debounce.js")),o=require("../../../service/activity-helper.js"),u=require("../../../service/complex/activity-helper.js");function c(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(c=function(e){return e?r:t})(e)}function l(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=c(t);if(r&&r.has(e))return r.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var s=n?Object.getOwnPropertyDescriptor(e,i):null;s&&(s.get||s.set)?Object.defineProperty(a,i,s):a[i]=e[i]}return a.default=e,r&&r.set(e,a),a}function p(e){return e&&e.__esModule?e:{default:e}}Page({__waitingName:"",data:{lotteryRepeatCount:5,lotteryList:[],userScoreTotal:0,lotteryCount:0,costCoinNumber:0,prizeList:[],isDrawing:!1,isShowResult:!0,lotteryResult:null,lotteryResultShow:!1,editAddressShow:!1},onLoad:function(e){(0,o.setLotteryActivityId)(4),getApp().ah_stat().Page.init(e),this.getBaseData()},onReady:function(){this.getLotteryUsers(),this.__game=this.selectComponent("#game"),this.__game.startClick(2)},onShow:function(){getApp().AH_STAT.Event.stat("evt","pv","auto_gacha_page_pv",this.options),this.onShowContinue()},onShowContinue:function(){var e=this;return r(t().mark((function r(){var a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.__waitingName){t.next=2;break}return t.abrupt("return");case 2:if((a=i.default.getUser())&&a.userid){t.next=6;break}return e.__waitingName="",t.abrupt("return");case 6:return t.next=8,e.getCapsuleCount();case 8:return t.next=10,(0,u.asyncUserScoreTotal)();case 10:e[e.__waitingName](),e.__waitingName="";case 12:case"end":return t.stop()}}),r)})))()},onHide:function(){},onUnload:function(){this.__timerName&&clearTimeout(this.__timerName)},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(e){return getApp().AH_STAT.Event.stat("evt","click","auto_gacha_window_click",{typeid:2}),{title:"100%中奖，奖品拿到手软",path:"/activity-package/luckybox/index/index?activityId=".concat((0,o.getLotteryActivityId)()),imageUrl:"https://z.autoimg.cn/miniprogram_service/wxapp/luckyball/share500x400.jpg"}},loginSuccessClick:(0,s.default)((function(){if(this.__waitingName)return this[this.__waitingName](),void(this.__waitingName="")}),300),selectCityClick:(0,s.default)((function(){wx.navigateTo({url:"/publicPackage/pages/select-province/index"})}),300),closePopupClick:(0,s.default)((function(){this.setData({lotteryResultShow:!1,editAddressShow:!1})}),300),toActivityClick:(0,s.default)((function(){this.closePopupClick(),getApp().AH_STAT.Event.stat("evt","click","auto_gacha_window_click",{typeid:5}),wx.navigateTo({url:"/activity-package/welfare/index/index?anchor=newTask"})}),300),toRecordClick:(0,s.default)((function(){this.closePopupClick();var e=i.default.getUser();if(!e||!e.userid)return this.__waitingName="toRecordClick",void i.default.appLogin({statArgv:{source:0}});wx.navigateTo({url:"/activity-package/luckybox/record/index"})}),300),toAddressClick:(0,s.default)((function(){this.setData({editAddressShow:!0})}),300),lotteryClick:(0,s.default)(r(t().mark((function e(){var r,a,s,o,c,l,p,f,d,h,g=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if((r=i.default.getUser())&&r.userid){e.next=5;break}return this.__waitingName="lotteryClick",i.default.appLogin({statArgv:{source:0}}),e.abrupt("return");case 5:if(a=this.data,s=a.isDrawing,o=a.lotteryCount,c=a.costCoinNumber,l=a.userScoreTotal,p=a.lotteryRepeatCount,!s){e.next=9;break}return console.log("正在抽奖中……"),e.abrupt("return");case 9:return!o&&l>c&&this.setData({userScoreTotal:l-c}),this.data.isDrawing=!0,e.prev=11,e.next=14,n.lotteryActionByIntegral();case 14:if(!(f=e.sent).returncode){e.next=17;break}throw f;case 17:if(!((d=f.result).prizeId<0)){e.next=28;break}if(-11!==d.prizeId){e.next=23;break}return this.data.isDrawing=!1,wx.showToast({icon:"none",title:f.message}),e.abrupt("return");case 23:if("查无参与抽奖资格"!==f.message){e.next=28;break}return this.data.isDrawing=!1,this.setData({isShowResult:!0,lotteryResultShow:!0,lotteryResult:d}),getApp().AH_STAT.Event.stat("evt","show","auto_gacha_window_show"),e.abrupt("return");case 28:this.setData({lotteryResult:d},(function(){g.__game.startClick(p),g.__timerName=setTimeout((function(){g.data.isDrawing=!1,g.setData({lotteryResultShow:!0}),clearTimeout(g.__timerName)}),1e3*p)})),e.next=39;break;case 31:if(e.prev=31,e.t0=e.catch(11),console.log(e.t0),this.data.isDrawing=!1,-1!==e.t0.returncode){e.next=38;break}return wx.showToast({icon:"none",title:e.t0.message}),e.abrupt("return");case 38:wx.showToast({icon:"none",title:"网络错误"});case 39:return e.prev=39,o&&this.getCapsuleCount(),h=setTimeout((function(){(0,u.asyncUserScoreTotal)(),clearTimeout(h)}),1e3*this.data.lotteryRepeatCount+300),e.finish(39);case 43:case"end":return e.stop()}}),e,this,[[11,31,39,43]])}))),300),getBaseData:function(){var e=this;return r(t().mark((function r(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return(0,a.default)({message:"活动已停止",zIndex:1e3,mask:!0,duration:0}),t.abrupt("return");case 4:if(!t.sent){t.next=7;break}return t.abrupt("return");case 7:return t.next=9,e.getPrizeList();case 9:return t.next=11,e.getCapsuleCount();case 11:return t.next=13,(0,u.asyncUserScoreTotal)();case 13:case"end":return t.stop()}}),r)})))()},getLotteryUsers:function(){var a=this;return r(t().mark((function r(){var i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,n.lottertSuccessUsers();case 3:i=t.sent,a.setData({lotteryList:[].concat(e(i.result),e(i.result))}),t.next=9;break;case 7:t.prev=7,t.t0=t.catch(0);case 9:case"end":return t.stop()}}),r,null,[[0,7]])})))()},getPrizeList:function(){var e=this;return r(t().mark((function r(){var i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,n.getLotteryPrizeList({});case 3:if(!(i=t.sent).returncode&&i.result){t.next=6;break}throw i;case 6:e.setData({prizeList:i.result}),t.next=12;break;case 9:t.prev=9,t.t0=t.catch(0),(0,a.default)({message:"活动已结束",zIndex:1e3,mask:!0,duration:0});case 12:case"end":return t.stop()}}),r,null,[[0,9]])})))()},getCapsuleCount:function(){var e=this;return r(t().mark((function r(){var i,s,o,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,n.checkUserLotteryCount();case 3:i=t.sent,s=i.result,o=s.lotteryConsume,u=s.lotterycount,e.setData({lotteryCount:u,costCoinNumber:parseInt(o)}),t.next=13;break;case 8:t.prev=8,t.t0=t.catch(0),console.error("获取剩余抽奖次数",t.t0.message),e.setData({lotteryCount:0}),(0,a.default)({message:"活动已结束",zIndex:1e3,mask:!0,duration:0});case 13:case"end":return t.stop()}}),r,null,[[0,8]])})))()}});
},{isPage:true,isComponent:true,currentFile:'activity-package/luckybox/index/index.js'});require("activity-package/luckybox/index/index.js");$gwx2_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_40 || [];
function gz$gwx2_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'奖品列表'])
Z([3,'capsuleactivity-list'])
Z([[2,'=='],[[6],[[7],[3,'pageList']],[3,'length']],[1,0]])
Z([3,'#ffffff'])
Z([3,'http://www2.autoimg.cn/newsdfs/g1/M04/A6/A3/autohomecar__ChcCQ11UtuCAfnyQAAAvT-7nOSI685.png'])
Z([3,'暂无中奖记录'])
Z([[7],[3,'pageList']])
Z([3,'index'])
Z([3,'capsuleactivity-list-item'])
Z([[6],[[7],[3,'item']],[3,'createdSTime']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'giftType']],[1,1]])
Z([3,'closeEditAddress'])
Z([3,'https://z.autoimg.cn/miniprogram_service/wxapp/luckyball/popup-close.png'])
Z(z[0])
Z([3,'background: transparent;'])
Z([[2,'&&'],[[7],[3,'isShowEditAddress']],[[7],[3,'lotteryResult']]])
Z([3,'200'])
Z([3,'1'])
Z([[7],[3,'isShowEditAddress']])
Z(z[13])
Z([3,'addressSuccess'])
Z([[6],[[7],[3,'lotteryResult']],[3,'recordId']])
Z([[7],[3,'lotteryResult']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_40=true;
var x=['./activity-package/luckybox/record/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_40_1()
var bAH=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,bAH)
var oBH=_n('view')
_rz(z,oBH,'class',3,e,s,gg)
var xCH=_v()
_(oBH,xCH)
if(_oz(z,4,e,s,gg)){xCH.wxVkey=1
var oDH=_mz(z,'list-nodata',['color',5,'logo',1,'text',2],[],e,s,gg)
_(xCH,oDH)
}
else{xCH.wxVkey=2
var fEH=_v()
_(xCH,fEH)
var cFH=function(oHH,hGH,cIH,gg){
var lKH=_n('view')
_rz(z,lKH,'class',10,oHH,hGH,gg)
var aLH=_v()
_(lKH,aLH)
if(_oz(z,11,oHH,hGH,gg)){aLH.wxVkey=1
}
var tMH=_v()
_(lKH,tMH)
if(_oz(z,12,oHH,hGH,gg)){tMH.wxVkey=1
}
aLH.wxXCkey=1
tMH.wxXCkey=1
_(cIH,lKH)
return cIH
}
fEH.wxXCkey=2
_2z(z,8,cFH,e,s,gg,fEH,'item','index','index')
}
xCH.wxXCkey=1
xCH.wxXCkey=3
_(r,oBH)
var eNH=_mz(z,'van-popup',['bind:close',13,'closeIcon',1,'closeable',2,'customStyle',3,'show',4,'zIndex',5],[],e,s,gg)
var bOH=_n('pop')
_rz(z,bOH,'title',19,e,s,gg)
var oPH=_v()
_(bOH,oPH)
if(_oz(z,20,e,s,gg)){oPH.wxVkey=1
var xQH=_mz(z,'address',['bind:close',21,'bind:success',1,'recordId',2,'result',3],[],e,s,gg)
_(oPH,xQH)
}
oPH.wxXCkey=1
oPH.wxXCkey=3
_(eNH,bOH)
_(r,eNH)
var oRH=_n('app-privacy-setting')
_rz(z,oRH,'id',25,e,s,gg)
_(r,oRH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/luckybox/record/index.wxml'] = [$gwx2_XC_40, './activity-package/luckybox/record/index.wxml'];else __wxAppCode__['activity-package/luckybox/record/index.wxml'] = $gwx2_XC_40( './activity-package/luckybox/record/index.wxml' );
	;__wxRoute = "activity-package/luckybox/record/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/luckybox/record/index.js";define("activity-package/luckybox/record/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../@babel/runtime/helpers/defineProperty"),i=require("../../../@babel/runtime/helpers/objectSpread2"),s=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var a=c(t);if(a&&a.has(e))return a.get(e);var r={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var s=n?Object.getOwnPropertyDescriptor(e,i):null;s&&(s.get||s.set)?Object.defineProperty(r,i,s):r[i]=e[i]}r.default=e,a&&a.set(e,r);return r}(require("../../api/api")),o=(e=require("../../../utils/dayjs.js"))&&e.__esModule?e:{default:e},u=require("../../../service/activity-helper.js");function c(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,a=new WeakMap;return(c=function(e){return e?a:t})(e)}Page({data:{pageLoading:!1,pageEnd:!1,pageIndex:1,pageSize:20,pageList:[]},onLoad:function(e){(0,u.setLotteryActivityId)(4),this.getList(0),getApp().AH_STAT.Event.stat("evt","pv","auto_gacha_my_page_pv",e)},onReachBottom:function(){var e=this.data,t=e.pageLoading,a=e.pageEnd;t||a?(console.log("pageLoading",t),console.log("pageEnd",a)):this.getList()},addAddress:function(e){var t=e.currentTarget.dataset,a=t.index,r=t.item;this.setData({lotteryResult:i(i({},r),{},{_index:a}),isShowEditAddress:!0})},addressSuccess:function(e){var t=e.detail,a=t.current,r=t.data,s="pageList[".concat(a,"]"),o=this.data.pageList[a];this.setData(n({},s,i(i({},o),r)))},closeEditAddress:function(){this.setData({isShowEditAddress:!1})},getList:function(){var e=this;return r(t().mark((function r(){var n,i,u,c,d,p,g;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.data,i=n.pageList,u=n.pageIndex,c=n.pageSize,e.data.pageLoading=!0,e.setData({pageLoading:!0}),t.prev=3,t.next=6,s.getUserRecord({page:u,size:c});case 6:if(!(d=t.sent).returncode&&d.result){t.next=9;break}throw d;case 9:if(!Array.isArray(d.result)){t.next=15;break}if(d.result.length){t.next=12;break}throw d;case 12:return p=d.result.map((function(e){return e.createdSTimeFormat=(0,o.default)(e.createdSTime).format("YYYY-MM-DD HH:mm:ss"),e})),e.setData({pageList:[].concat(a(i),a(p)),pageIndex:p.length<c?u:u+1,pageEnd:p.length<c}),t.abrupt("return");case 15:if(d.result.totalcount){t.next=17;break}throw d;case 17:g=d.result.list.map((function(e){return e.createdSTimeFormat=(0,o.default)(e.createdSTime).format("YYYY-MM-DD HH:mm:ss"),e})),e.setData({pageList:[].concat(a(i),a(g)),pageIndex:g.length<c?u:u+1,pageEnd:g.length<c}),t.next=23;break;case 21:t.prev=21,t.t0=t.catch(3);case 23:return t.prev=23,e.data.pageLoading=!1,e.setData({pageLoading:!1}),t.finish(23);case 27:case"end":return t.stop()}}),r,null,[[3,21,23,27]])})))()}});
},{isPage:true,isComponent:true,currentFile:'activity-package/luckybox/record/index.js'});require("activity-package/luckybox/record/index.js");$gwx2_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_41 || [];
function gz$gwx2_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'van-count-down'])
Z([[7],[3,'useSlot']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_41=true;
var x=['./activity-package/miniprogram_npm/@vant/weapp/count-down/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_41_1()
var cTH=_n('view')
_rz(z,cTH,'class',0,e,s,gg)
var hUH=_v()
_(cTH,hUH)
if(_oz(z,1,e,s,gg)){hUH.wxVkey=1
var oVH=_n('slot')
_(hUH,oVH)
}
else{hUH.wxVkey=2
}
hUH.wxXCkey=1
_(r,cTH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/miniprogram_npm/@vant/weapp/count-down/index.wxml'] = [$gwx2_XC_41, './activity-package/miniprogram_npm/@vant/weapp/count-down/index.wxml'];else __wxAppCode__['activity-package/miniprogram_npm/@vant/weapp/count-down/index.wxml'] = $gwx2_XC_41( './activity-package/miniprogram_npm/@vant/weapp/count-down/index.wxml' );
	;__wxRoute = "activity-package/miniprogram_npm/@vant/weapp/count-down/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/miniprogram_npm/@vant/weapp/count-down/index.js";define("activity-package/miniprogram_npm/@vant/weapp/count-down/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=require("../common/component"),i=require("./utils");function e(t){return setTimeout(t,30)}t.VantComponent({props:{useSlot:Boolean,millisecond:Boolean,time:{type:Number,observer:"reset"},format:{type:String,value:"HH:mm:ss"},autoStart:{type:Boolean,value:!0}},data:{timeData:i.parseTimeData(0),formattedTime:"0"},destroyed:function(){clearTimeout(this.tid),this.tid=null},methods:{start:function(){this.counting||(this.counting=!0,this.endTime=Date.now()+this.remain,this.tick())},pause:function(){this.counting=!1,clearTimeout(this.tid)},reset:function(){this.pause(),this.remain=this.data.time,this.setRemain(this.remain),this.data.autoStart&&this.start()},tick:function(){this.data.millisecond?this.microTick():this.macroTick()},microTick:function(){var t=this;this.tid=e((function(){t.setRemain(t.getRemain()),0!==t.remain&&t.microTick()}))},macroTick:function(){var t=this;this.tid=e((function(){var e=t.getRemain();i.isSameSecond(e,t.remain)&&0!==e||t.setRemain(e),0!==t.remain&&t.macroTick()}))},getRemain:function(){return Math.max(this.endTime-Date.now(),0)},setRemain:function(t){this.remain=t;var e=i.parseTimeData(t);this.data.useSlot&&this.$emit("change",e),this.setData({formattedTime:i.parseFormat(this.data.format,e)}),0===t&&(this.pause(),this.$emit("finish"))}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/miniprogram_npm/@vant/weapp/count-down/index.js'});require("activity-package/miniprogram_npm/@vant/weapp/count-down/index.js");$gwx2_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_42 || [];
function gz$gwx2_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([a,[3,'custom-class '],[[7],[3,'classPrefix']],[3,' '],[[2,'?:'],[[7],[3,'isImageName']],[1,'van-icon--image'],[[2,'+'],[[2,'+'],[[7],[3,'classPrefix']],[1,'-']],[[7],[3,'name']]]]])
Z([a,[3,'color: '],[[7],[3,'color']],[3,';font-size: '],[[12],[[6],[[7],[3,'utils']],[3,'addUnit']],[[5],[[7],[3,'size']]]],[3,';'],[[7],[3,'customStyle']]])
Z([[2,'||'],[[2,'!=='],[[7],[3,'info']],[1,null]],[[7],[3,'dot']]])
Z([3,'van-icon__info'])
Z([[7],[3,'dot']])
Z([[7],[3,'info']])
Z([[7],[3,'isImageName']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_42=true;
var x=['./activity-package/miniprogram_npm/@vant/weapp/icon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_42_1()
var oXH=_mz(z,'view',['bind:tap',0,'class',1,'style',1],[],e,s,gg)
var lYH=_v()
_(oXH,lYH)
if(_oz(z,3,e,s,gg)){lYH.wxVkey=1
var t1H=_mz(z,'van-info',['customClass',4,'dot',1,'info',2],[],e,s,gg)
_(lYH,t1H)
}
var aZH=_v()
_(oXH,aZH)
if(_oz(z,7,e,s,gg)){aZH.wxVkey=1
}
lYH.wxXCkey=1
lYH.wxXCkey=3
aZH.wxXCkey=1
_(r,oXH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/miniprogram_npm/@vant/weapp/icon/index.wxml'] = [$gwx2_XC_42, './activity-package/miniprogram_npm/@vant/weapp/icon/index.wxml'];else __wxAppCode__['activity-package/miniprogram_npm/@vant/weapp/icon/index.wxml'] = $gwx2_XC_42( './activity-package/miniprogram_npm/@vant/weapp/icon/index.wxml' );
	;__wxRoute = "activity-package/miniprogram_npm/@vant/weapp/icon/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/miniprogram_npm/@vant/weapp/icon/index.js";define("activity-package/miniprogram_npm/@vant/weapp/icon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),require("../common/component").VantComponent({props:{dot:Boolean,info:null,size:null,color:String,customStyle:String,classPrefix:{type:String,value:"van-icon"},name:{type:String,observer:function(e){this.setData({isImageName:-1!==e.indexOf("/")})}}},methods:{onClick:function(){this.$emit("click")}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/miniprogram_npm/@vant/weapp/icon/index.js'});require("activity-package/miniprogram_npm/@vant/weapp/icon/index.js");$gwx2_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_43 || [];
function gz$gwx2_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'&&'],[[2,'!=='],[[7],[3,'info']],[1,null]],[[2,'!=='],[[7],[3,'info']],[1,'']]],[[7],[3,'dot']]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_43=true;
var x=['./activity-package/miniprogram_npm/@vant/weapp/info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_43_1()
var b3H=_v()
_(r,b3H)
if(_oz(z,0,e,s,gg)){b3H.wxVkey=1
}
b3H.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/miniprogram_npm/@vant/weapp/info/index.wxml'] = [$gwx2_XC_43, './activity-package/miniprogram_npm/@vant/weapp/info/index.wxml'];else __wxAppCode__['activity-package/miniprogram_npm/@vant/weapp/info/index.wxml'] = $gwx2_XC_43( './activity-package/miniprogram_npm/@vant/weapp/info/index.wxml' );
	;__wxRoute = "activity-package/miniprogram_npm/@vant/weapp/info/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/miniprogram_npm/@vant/weapp/info/index.js";define("activity-package/miniprogram_npm/@vant/weapp/info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),require("../common/component").VantComponent({props:{dot:Boolean,info:null,customStyle:String}});
},{isPage:false,isComponent:true,currentFile:'activity-package/miniprogram_npm/@vant/weapp/info/index.js'});require("activity-package/miniprogram_npm/@vant/weapp/info/index.js");$gwx2_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_44 || [];
function gz$gwx2_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'custom-class van-loading '],[[2,'?:'],[[7],[3,'vertical']],[1,'van-loading--vertical'],[1,'']]])
Z([[7],[3,'array12']])
Z([3,'index'])
Z([[2,'==='],[[7],[3,'type']],[1,'spinner']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_44=true;
var x=['./activity-package/miniprogram_npm/@vant/weapp/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_44_1()
var x5H=_n('view')
_rz(z,x5H,'class',0,e,s,gg)
var o6H=_v()
_(x5H,o6H)
var f7H=function(h9H,c8H,o0H,gg){
var oBI=_v()
_(o0H,oBI)
if(_oz(z,3,h9H,c8H,gg)){oBI.wxVkey=1
}
oBI.wxXCkey=1
return o0H
}
o6H.wxXCkey=2
_2z(z,1,f7H,e,s,gg,o6H,'item','index','index')
var lCI=_n('slot')
_(x5H,lCI)
_(r,x5H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/miniprogram_npm/@vant/weapp/loading/index.wxml'] = [$gwx2_XC_44, './activity-package/miniprogram_npm/@vant/weapp/loading/index.wxml'];else __wxAppCode__['activity-package/miniprogram_npm/@vant/weapp/loading/index.wxml'] = $gwx2_XC_44( './activity-package/miniprogram_npm/@vant/weapp/loading/index.wxml' );
	;__wxRoute = "activity-package/miniprogram_npm/@vant/weapp/loading/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/miniprogram_npm/@vant/weapp/loading/index.js";define("activity-package/miniprogram_npm/@vant/weapp/loading/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),require("../common/component").VantComponent({props:{color:String,vertical:Boolean,type:{type:String,value:"circular"},size:String,textSize:String},data:{array12:Array.from({length:12})}});
},{isPage:false,isComponent:true,currentFile:'activity-package/miniprogram_npm/@vant/weapp/loading/index.js'});require("activity-package/miniprogram_npm/@vant/weapp/loading/index.js");$gwx2_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_45 || [];
function gz$gwx2_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([3,'noop'])
Z([3,'van-overlay'])
Z([a,[3,'z-index: '],[[7],[3,'zIndex']],[3,'; '],[[7],[3,'customStyle']]])
Z([[7],[3,'duration']])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_45=true;
var x=['./activity-package/miniprogram_npm/@vant/weapp/overlay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_45_1()
var tEI=_mz(z,'van-transition',['bind:tap',0,'catch:touchmove',1,'customClass',1,'customStyle',2,'duration',3,'show',4],[],e,s,gg)
var eFI=_n('slot')
_(tEI,eFI)
_(r,tEI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/miniprogram_npm/@vant/weapp/overlay/index.wxml'] = [$gwx2_XC_45, './activity-package/miniprogram_npm/@vant/weapp/overlay/index.wxml'];else __wxAppCode__['activity-package/miniprogram_npm/@vant/weapp/overlay/index.wxml'] = $gwx2_XC_45( './activity-package/miniprogram_npm/@vant/weapp/overlay/index.wxml' );
	;__wxRoute = "activity-package/miniprogram_npm/@vant/weapp/overlay/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/miniprogram_npm/@vant/weapp/overlay/index.js";define("activity-package/miniprogram_npm/@vant/weapp/overlay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),require("../common/component").VantComponent({props:{show:Boolean,customStyle:String,duration:{type:null,value:300},zIndex:{type:Number,value:1}},methods:{onClick:function(){this.$emit("click")},noop:function(){}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/miniprogram_npm/@vant/weapp/overlay/index.js'});require("activity-package/miniprogram_npm/@vant/weapp/overlay/index.js");$gwx2_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_46 || [];
function gz$gwx2_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'overlay']])
Z([3,'onClickOverlay'])
Z([a,[[7],[3,'overlayStyle']],[3,'; '],[[12],[[6],[[7],[3,'computed']],[3,'overlayStyle']],[[5],[[8],'position',[[7],[3,'position']]]]]])
Z([[7],[3,'duration']])
Z([[7],[3,'show']])
Z([[7],[3,'zIndex']])
Z([[7],[3,'inited']])
Z([3,'onTransitionEnd'])
Z([a,[3,'custom-class '],[[7],[3,'classes']],[3,' '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'popup']],[[4],[[5],[[5],[[7],[3,'position']]],[[9],[[9],[[9],[[8],'withoverlay',[1,true]],[[8],'round',[[7],[3,'round']]]],[[8],'safe',[[7],[3,'safeAreaInsetBottom']]]],[[8],'safeTop',[[7],[3,'safeAreaInsetTop']]]]]]]]])
Z([a,[3,'z-index: '],z[5],[3,'; -webkit-transition-duration:'],[[7],[3,'currentDuration']],[3,'ms; transition-duration:'],[[7],[3,'currentDuration']],[3,'ms; '],[[2,'?:'],[[7],[3,'display']],[1,''],[1,'display: none;']],[3,';'],[[7],[3,'customStyle']]])
Z([[7],[3,'closeable']])
Z([3,'onClickCloseIcon'])
Z([a,[3,'close-icon-class van-popup__close-icon van-popup__close-icon--'],[[7],[3,'closeIconPosition']]])
Z([a,z[8][3],[[7],[3,'iconColor']],z[8][3]])
Z([[7],[3,'closeIcon']])
Z(z[6])
Z(z[7])
Z([a,z[8][1],z[8][2],z[8][3],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'popup']],[[4],[[5],[[5],[[7],[3,'position']]],[[9],[[9],[[8],'round',[[7],[3,'round']]],[[8],'safe',[[7],[3,'safeAreaInsetBottom']]]],[[8],'safeTop',[[7],[3,'safeAreaInsetTop']]]]]]]]])
Z([a,z[9][1],z[5],z[9][3],z[9][4],z[9][5],z[9][4],z[9][7],z[9][8],z[9][9],z[9][10]])
Z(z[10])
Z(z[11])
Z([a,z[12][1],z[12][2]])
Z(z[14])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_46=true;
var x=['./activity-package/miniprogram_npm/@vant/weapp/popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_46_1()
var oHI=_v()
_(r,oHI)
if(_oz(z,0,e,s,gg)){oHI.wxVkey=1
var xII=_mz(z,'van-overlay',['bind:click',1,'customStyle',1,'duration',2,'show',3,'zIndex',4],[],e,s,gg)
var oJI=_v()
_(xII,oJI)
if(_oz(z,6,e,s,gg)){oJI.wxVkey=1
var fKI=_mz(z,'view',['catchtap',-1,'bind:transitionend',7,'class',1,'style',2],[],e,s,gg)
var hMI=_n('slot')
_(fKI,hMI)
var cLI=_v()
_(fKI,cLI)
if(_oz(z,10,e,s,gg)){cLI.wxVkey=1
var oNI=_mz(z,'van-icon',['bind:tap',11,'class',1,'color',2,'name',3],[],e,s,gg)
_(cLI,oNI)
}
cLI.wxXCkey=1
cLI.wxXCkey=3
_(oJI,fKI)
}
oJI.wxXCkey=1
oJI.wxXCkey=3
_(oHI,xII)
}
else if(_oz(z,15,e,s,gg)){oHI.wxVkey=2
var cOI=_mz(z,'view',['bind:transitionend',16,'class',1,'style',2],[],e,s,gg)
var lQI=_n('slot')
_(cOI,lQI)
var oPI=_v()
_(cOI,oPI)
if(_oz(z,19,e,s,gg)){oPI.wxVkey=1
var aRI=_mz(z,'van-icon',['bind:tap',20,'class',1,'name',2],[],e,s,gg)
_(oPI,aRI)
}
oPI.wxXCkey=1
oPI.wxXCkey=3
_(oHI,cOI)
}
oHI.wxXCkey=1
oHI.wxXCkey=3
oHI.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/miniprogram_npm/@vant/weapp/popup/index.wxml'] = [$gwx2_XC_46, './activity-package/miniprogram_npm/@vant/weapp/popup/index.wxml'];else __wxAppCode__['activity-package/miniprogram_npm/@vant/weapp/popup/index.wxml'] = $gwx2_XC_46( './activity-package/miniprogram_npm/@vant/weapp/popup/index.wxml' );
	;__wxRoute = "activity-package/miniprogram_npm/@vant/weapp/popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/miniprogram_npm/@vant/weapp/popup/index.js";define("activity-package/miniprogram_npm/@vant/weapp/popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../common/component"),o=require("../mixins/transition");e.VantComponent({classes:["enter-class","enter-active-class","enter-to-class","leave-class","leave-active-class","leave-to-class","close-icon-class"],mixins:[o.transition(!1)],props:{round:Boolean,closeable:Boolean,customStyle:String,overlayStyle:String,transition:{type:String,observer:"observeClass"},zIndex:{type:Number,value:100},overlay:{type:Boolean,value:!0},closeIcon:{type:String,value:"cross"},closeIconPosition:{type:String,value:"top-right"},closeOnClickOverlay:{type:Boolean,value:!0},position:{type:String,value:"center",observer:"observeClass"},safeAreaInsetBottom:{type:Boolean,value:!0},safeAreaInsetTop:{type:Boolean,value:!1},iconColor:{type:String,value:""}},created:function(){this.observeClass()},methods:{onClickCloseIcon:function(){this.$emit("close")},onClickOverlay:function(){this.$emit("click-overlay"),this.data.closeOnClickOverlay&&this.$emit("close")},observeClass:function(){var e=this.data,o=e.transition,t=e.position,s=e.duration,n={name:o||t};"none"===o?(n.duration=0,this.originDuration=s):null!=this.originDuration&&(n.duration=this.originDuration),this.setData(n)}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/miniprogram_npm/@vant/weapp/popup/index.js'});require("activity-package/miniprogram_npm/@vant/weapp/popup/index.js");$gwx2_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_47 || [];
function gz$gwx2_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'mask']],[[7],[3,'forbidClick']]])
Z([[2,'?:'],[[7],[3,'mask']],[1,''],[1,'background-color: transparent;']])
Z([[7],[3,'show']])
Z([[7],[3,'zIndex']])
Z([3,'van-toast__container'])
Z([a,[3,'z-index: '],z[3]])
Z(z[2])
Z([3,'noop'])
Z([a,[3,'van-toast van-toast--'],[[2,'?:'],[[2,'==='],[[7],[3,'type']],[1,'text']],[1,'text'],[1,'icon']],[3,' van-toast--'],[[7],[3,'position']]])
Z([[2,'==='],[[7],[3,'type']],[1,'text']])
Z([[2,'==='],[[7],[3,'type']],[1,'loading']])
Z([3,'white'])
Z([3,'van-toast__loading'])
Z([[7],[3,'loadingType']])
Z([3,'van-toast__icon'])
Z([[7],[3,'type']])
Z([[7],[3,'message']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_47=true;
var x=['./activity-package/miniprogram_npm/@vant/weapp/toast/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_47_1()
var eTI=_v()
_(r,eTI)
if(_oz(z,0,e,s,gg)){eTI.wxVkey=1
var bUI=_mz(z,'van-overlay',['customStyle',1,'show',1,'zIndex',2],[],e,s,gg)
_(eTI,bUI)
}
var oVI=_mz(z,'van-transition',['customClass',4,'customStyle',1,'show',2],[],e,s,gg)
var xWI=_mz(z,'view',['catch:touchmove',7,'class',1],[],e,s,gg)
var oXI=_v()
_(xWI,oXI)
if(_oz(z,9,e,s,gg)){oXI.wxVkey=1
}
else{oXI.wxVkey=2
var fYI=_v()
_(oXI,fYI)
if(_oz(z,10,e,s,gg)){fYI.wxVkey=1
var h1I=_mz(z,'van-loading',['color',11,'customClass',1,'type',2],[],e,s,gg)
_(fYI,h1I)
}
else{fYI.wxVkey=2
var o2I=_mz(z,'van-icon',['class',14,'name',1],[],e,s,gg)
_(fYI,o2I)
}
var cZI=_v()
_(oXI,cZI)
if(_oz(z,16,e,s,gg)){cZI.wxVkey=1
}
fYI.wxXCkey=1
fYI.wxXCkey=3
fYI.wxXCkey=3
cZI.wxXCkey=1
}
var c3I=_n('slot')
_(xWI,c3I)
oXI.wxXCkey=1
oXI.wxXCkey=3
_(oVI,xWI)
_(r,oVI)
eTI.wxXCkey=1
eTI.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/miniprogram_npm/@vant/weapp/toast/index.wxml'] = [$gwx2_XC_47, './activity-package/miniprogram_npm/@vant/weapp/toast/index.wxml'];else __wxAppCode__['activity-package/miniprogram_npm/@vant/weapp/toast/index.wxml'] = $gwx2_XC_47( './activity-package/miniprogram_npm/@vant/weapp/toast/index.wxml' );
	;__wxRoute = "activity-package/miniprogram_npm/@vant/weapp/toast/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/miniprogram_npm/@vant/weapp/toast/index.js";define("activity-package/miniprogram_npm/@vant/weapp/toast/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),require("../common/component").VantComponent({props:{show:Boolean,mask:Boolean,message:String,forbidClick:Boolean,zIndex:{type:Number,value:1e3},type:{type:String,value:"text"},loadingType:{type:String,value:"circular"},position:{type:String,value:"middle"}},methods:{noop:function(){}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/miniprogram_npm/@vant/weapp/toast/index.js'});require("activity-package/miniprogram_npm/@vant/weapp/toast/index.js");$gwx2_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_48 || [];
function gz$gwx2_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'inited']])
Z([3,'onTransitionEnd'])
Z([a,[3,'van-transition custom-class '],[[7],[3,'classes']]])
Z([a,[3,'-webkit-transition-duration:'],[[7],[3,'currentDuration']],[3,'ms; transition-duration:'],[[7],[3,'currentDuration']],[3,'ms; '],[[2,'?:'],[[7],[3,'display']],[1,''],[1,'display: none !important;']],[3,' '],[[7],[3,'customStyle']]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_48=true;
var x=['./activity-package/miniprogram_npm/@vant/weapp/transition/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_48_1()
var l5I=_v()
_(r,l5I)
if(_oz(z,0,e,s,gg)){l5I.wxVkey=1
var a6I=_mz(z,'view',['bind:transitionend',1,'class',1,'style',2],[],e,s,gg)
var t7I=_n('slot')
_(a6I,t7I)
_(l5I,a6I)
}
l5I.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/miniprogram_npm/@vant/weapp/transition/index.wxml'] = [$gwx2_XC_48, './activity-package/miniprogram_npm/@vant/weapp/transition/index.wxml'];else __wxAppCode__['activity-package/miniprogram_npm/@vant/weapp/transition/index.wxml'] = $gwx2_XC_48( './activity-package/miniprogram_npm/@vant/weapp/transition/index.wxml' );
	;__wxRoute = "activity-package/miniprogram_npm/@vant/weapp/transition/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/miniprogram_npm/@vant/weapp/transition/index.js";define("activity-package/miniprogram_npm/@vant/weapp/transition/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../common/component"),s=require("../mixins/transition");e.VantComponent({classes:["enter-class","enter-active-class","enter-to-class","leave-class","leave-active-class","leave-to-class"],mixins:[s.transition(!0)]});
},{isPage:false,isComponent:true,currentFile:'activity-package/miniprogram_npm/@vant/weapp/transition/index.js'});require("activity-package/miniprogram_npm/@vant/weapp/transition/index.js");$gwx2_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_49 || [];
function gz$gwx2_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'transparent'])
Z([3,'onReload'])
Z([3,'#FFFFFF'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'shouxian-main'])
Z([[7],[3,'exchangeCode']])
Z([3,'shouxian-button'])
Z([[2,'==='],[[6],[[7],[3,'userInfo']],[3,'userid']],[1,0]])
Z([3,'readClick'])
Z([3,'copyClick'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_49=true;
var x=['./activity-package/shouxian/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_49_1()
var b9I=_mz(z,'page-loading',['background',0,'bind:reload',1,'color',1,'networkAwait',2,'networkFailed',3],[],e,s,gg)
_(r,b9I)
var o0I=_n('view')
_rz(z,o0I,'class',5,e,s,gg)
var xAJ=_v()
_(o0I,xAJ)
if(_oz(z,6,e,s,gg)){xAJ.wxVkey=1
}
var oBJ=_n('view')
_rz(z,oBJ,'class',7,e,s,gg)
var fCJ=_v()
_(oBJ,fCJ)
if(_oz(z,8,e,s,gg)){fCJ.wxVkey=1
var cDJ=_n('pa-button')
_rz(z,cDJ,'bindtap',9,e,s,gg)
_(fCJ,cDJ)
}
else{fCJ.wxVkey=2
var hEJ=_n('pa-button')
_rz(z,hEJ,'bindtap',10,e,s,gg)
_(fCJ,hEJ)
}
fCJ.wxXCkey=1
fCJ.wxXCkey=3
fCJ.wxXCkey=3
_(o0I,oBJ)
xAJ.wxXCkey=1
_(r,o0I)
var oFJ=_n('app-privacy-setting')
_rz(z,oFJ,'id',11,e,s,gg)
_(r,oFJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/shouxian/index.wxml'] = [$gwx2_XC_49, './activity-package/shouxian/index.wxml'];else __wxAppCode__['activity-package/shouxian/index.wxml'] = $gwx2_XC_49( './activity-package/shouxian/index.wxml' );
	;__wxRoute = "activity-package/shouxian/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/shouxian/index.js";define("activity-package/shouxian/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),n=u(require("../../utils/debounce.js")),a=u(require("../../utils/dayjs.js")),r=(u(require("../../utils/log.js")),function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var n=i(t);if(n&&n.has(e))return n.get(e);var a={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in e)if("default"!==o&&Object.prototype.hasOwnProperty.call(e,o)){var u=r?Object.getOwnPropertyDescriptor(e,o):null;u&&(u.get||u.set)?Object.defineProperty(a,o,u):a[o]=e[o]}a.default=e,n&&n.set(e,a);return a}(require("../api/api.js"))),o=require("../utils/helper.js");function i(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,n=new WeakMap;return(i=function(e){return e?n:t})(e)}function u(e){return e&&e.__esModule?e:{default:e}}var c="";function s(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;t||(t=(0,a.default)().valueOf());var n=1e3,r=60*n,o=60*r,i=24*o,u=e-t,c=parseInt(u/i),s=parseInt((u-i*c)/o),l=parseInt((u-i*c-o*s)/r),p=parseInt((u-i*c-o*s-r*l)/n);return"".concat(f(c),"天").concat(f(s),"时").concat(f(l),"分").concat(f(p),"秒")}function f(e){return(e=parseInt(e))>9?e:"0".concat(e)}Page({data:{networkAwait:!0,networkFailed:!1,userInfo:"",exchangeCode:"",countDownText:""},onLoad:function(e){this.setData({openIdStr:JSON.stringify(e)})},onReady:function(){},onShow:function(){this.getUserData()},onUnload:function(){c&&clearTimeout(c)},onReload:(0,n.default)((function(){var e=this;this.setData({networkAwait:!0,networkFailed:!1},(function(){e.getBaseData()}))}),300),getUserData:function(){var n=this;return t(e().mark((function t(){var a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,o.getUserInfo)();case 2:a=e.sent,n.setData({userInfo:a},(function(){getApp().AH_STAT.Event.stat("evt","pv","auto_sxian_cj_pv",{uid:a.userid}),n.getBaseData()}));case 4:case"end":return e.stop()}}),t)})))()},toSearchH5:(0,n.default)((function(){if((0,o.isLogin)()){wx.navigateTo({url:"/view/wxpay/h5/index?returnUrl=".concat(encodeURIComponent("https://vip.autohome.com.cn/carwash?rightid=85"))})}else wx.navigateTo({url:"/view/login/login?noauth=1"})}),300),showGuideClick:(0,n.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://mp.weixin.qq.com/s/NhwKHVkc8q3BoZAhhj7PBA"))})}),300),readClick:(0,n.default)((function(){getApp().AH_STAT.Event.stat("evt","click","auto_sxian_cjck_click"),(0,o.isLogin)()||wx.navigateTo({url:"/view/login/login?noauth=1"})}),300),copyClick:(0,n.default)((function(){try{getApp().AH_STAT.Event.stat("evt","click","auto_sxian_cjfz_click")}catch(e){}this.data.exchangeCode}),300),getBaseData:function(){var n=this;return t(e().mark((function t(){var i,u,c,f,l,p,d,h,v,g,w,x,m;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if((0,o.isLogin)()){e.next=3;break}return n.setData({networkAwait:!1}),e.abrupt("return");case 3:return i=n.data.userInfo,u=n.options,c=u.openid,f=u._appid,l=u._timestamp,p=u._sign,e.prev=5,d={_appid:f,_sign:p,_timestamp:l,openid:c,auth:i.session},e.next=9,r.getPASXResult(d);case 9:if(0!==(h=e.sent).returncode||!h.result){e.next=16;break}return v=h.result,g=v.exchangecode,w=v.endtime,x=(0,a.default)(w).valueOf(),m=s(x),n.setData({exchangeCode:g,endTimeStamp:x,countDownText:m},(function(){n.countDownFunc()})),e.abrupt("return");case 16:throw JSON.stringify({params:d,result:h});case 19:e.prev=19,e.t0=e.catch(5),console.error("获取详情",e.t0);case 22:return e.prev=22,n.setData({networkAwait:!1}),e.finish(22);case 25:case"end":return e.stop()}}),t,null,[[5,19,22,25]])})))()},countDownFunc:function(){var e=this,t=this.data.endTimeStamp,n=(0,a.default)().valueOf();if(clearTimeout(c),t-n<=0)this.setData({countDownText:"已过期"});else{var r=s(t,n);this.setData({countDownText:r},(function(){c=setTimeout((function(){e.countDownFunc()}),1e3)}))}}});
},{isPage:true,isComponent:true,currentFile:'activity-package/shouxian/index.js'});require("activity-package/shouxian/index.js");$gwx2_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_50 || [];
function gz$gwx2_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_50=true;
var x=['./activity-package/shouxian/pa-button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_50_1()
var oHJ=_n('slot')
_(r,oHJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/shouxian/pa-button/index.wxml'] = [$gwx2_XC_50, './activity-package/shouxian/pa-button/index.wxml'];else __wxAppCode__['activity-package/shouxian/pa-button/index.wxml'] = $gwx2_XC_50( './activity-package/shouxian/pa-button/index.wxml' );
	;__wxRoute = "activity-package/shouxian/pa-button/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/shouxian/pa-button/index.js";define("activity-package/shouxian/pa-button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'activity-package/shouxian/pa-button/index.js'});require("activity-package/shouxian/pa-button/index.js");$gwx2_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_51 || [];
function gz$gwx2_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'transparent'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_51=true;
var x=['./activity-package/sinopec/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_51_1()
var aJJ=_mz(z,'app-navigation',['back',-1,'home',-1,'background',0],[],e,s,gg)
_(r,aJJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/sinopec/index.wxml'] = [$gwx2_XC_51, './activity-package/sinopec/index.wxml'];else __wxAppCode__['activity-package/sinopec/index.wxml'] = $gwx2_XC_51( './activity-package/sinopec/index.wxml' );
	;__wxRoute = "activity-package/sinopec/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/sinopec/index.js";define("activity-package/sinopec/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../utils/ah_stat.min.js"))&&t.__esModule?t:{default:t};Page({data:{},onLoad:function(t){e.default.Event.stat("evt","show","xs_hl_show",{})},imageLongpress:function(){e.default.Event.stat("evt","click","xs_hl_click",{})}});
},{isPage:true,isComponent:true,currentFile:'activity-package/sinopec/index.js'});require("activity-package/sinopec/index.js");$gwx2_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_52 || [];
function gz$gwx2_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'handlerGobackClick'])
Z(z[0])
Z([3,'话题详情'])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'topic-wrap'])
Z([[2,'==='],[[6],[[7],[3,'topicResult']],[3,'userStatus']],[1,3]])
Z([3,'center'])
Z([[2,'!=='],[[6],[[6],[[7],[3,'topicResult']],[3,'imgList']],[3,'length']],[1,0]])
Z([[2,'==='],[[7],[3,'addressState']],[1,0]])
Z([[2,'!=='],[[6],[[7],[3,'topicResult']],[3,'userStatus']],[1,0]])
Z([3,'onClose'])
Z([3,'background: rgba(0,0,0,0.70)'])
Z([[7],[3,'addressShow']])
Z([3,'6000'])
Z(z[13])
Z(z[14])
Z([[7],[3,'addFlowShow']])
Z(z[16])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_52=true;
var x=['./activity-package/topic/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_52_1()
var eLJ=_mz(z,'app-navigation',['back',0,'bind:back',1,'home',1,'title',2],[],e,s,gg)
_(r,eLJ)
var bMJ=_mz(z,'app-loading',['bind:reload',4,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,bMJ)
var oNJ=_n('view')
_rz(z,oNJ,'class',7,e,s,gg)
var xOJ=_v()
_(oNJ,xOJ)
if(_oz(z,8,e,s,gg)){xOJ.wxVkey=1
}
var oPJ=_n('view')
_rz(z,oPJ,'class',9,e,s,gg)
var fQJ=_v()
_(oPJ,fQJ)
if(_oz(z,10,e,s,gg)){fQJ.wxVkey=1
}
var cRJ=_v()
_(oPJ,cRJ)
if(_oz(z,11,e,s,gg)){cRJ.wxVkey=1
}
var hSJ=_v()
_(oPJ,hSJ)
if(_oz(z,12,e,s,gg)){hSJ.wxVkey=1
}
fQJ.wxXCkey=1
cRJ.wxXCkey=1
hSJ.wxXCkey=1
_(oNJ,oPJ)
xOJ.wxXCkey=1
_(r,oNJ)
var oTJ=_mz(z,'van-popup',['closeable',-1,'round',-1,'bind:close',13,'overlayStyle',1,'show',2,'zIndex',3],[],e,s,gg)
_(r,oTJ)
var cUJ=_mz(z,'van-popup',['closeable',-1,'round',-1,'bind:close',17,'overlayStyle',1,'show',2,'zIndex',3],[],e,s,gg)
_(r,cUJ)
var oVJ=_n('app-privacy-setting')
_rz(z,oVJ,'id',21,e,s,gg)
_(r,oVJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/topic/index.wxml'] = [$gwx2_XC_52, './activity-package/topic/index.wxml'];else __wxAppCode__['activity-package/topic/index.wxml'] = $gwx2_XC_52( './activity-package/topic/index.wxml' );
	;__wxRoute = "activity-package/topic/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/topic/index.js";define("activity-package/topic/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../@babel/runtime/helpers/asyncToGenerator"),r=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var n=o(t);if(n&&n.has(e))return n.get(e);var r={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var s=a?Object.getOwnPropertyDescriptor(e,i):null;s&&(s.get||s.set)?Object.defineProperty(r,i,s):r[i]=e[i]}r.default=e,n&&n.set(e,r);return r}(require("../api/api.js")),a=(e=require("../../utils/debounce"))&&e.__esModule?e:{default:e},i=require("../utils/helper.js");function o(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,n=new WeakMap;return(o=function(e){return e?n:t})(e)}Page({__waitingFunctionNames:[],data:{networkAwait:!0,networkFailed:!1,pid:0,topicResult:null,addressShow:!1,addFlowShow:!1,name:"",address:"",phone:"",order:"",prizeId:0,addressState:null},onLoad:function(e){this.data.pid=e.pid,this.getTopicResult()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(e){var t=this.data.pid;return{title:"话题详情",path:"activity-package/topic/index?pid=".concat(t)}},onReload:(0,a.default)((function(){var e=this;this.setData({networkAwait:!0,networkFailed:!1},(function(){e.getTopicResult()}))}),300),getTopicResult:function(){var e=this;return n(t().mark((function n(){var a,o,s,u,d,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data.pid,t.next=3,(0,i.getUserInfo)();case 3:return o=t.sent,s=o.userid,t.prev=5,t.next=8,r.getTopicResult({pid:a,currUserId:s});case 8:if(u=t.sent,d=u.result,!(c=d.winnerList.filter((function(e){return e.userId===s}))[0])||!c.materialObject){t.next=14;break}return e.setData({topicResult:d,networkAwait:!1,networkFailed:!1,addressState:c.materialObject.state}),t.abrupt("return");case 14:e.setData({topicResult:d,networkAwait:!1,networkFailed:!1}),t.next=20;break;case 17:t.prev=17,t.t0=t.catch(5),e.setData({networkAwait:!1,networkFailed:!0});case 20:case"end":return t.stop()}}),n,null,[[5,17]])})))()},showAddressPopup:function(){this.setData({addressShow:!0})},showFlowPopup:function(e){this.setData({addFlowShow:!0,prizeId:e.target.dataset.id})},addressSubmit:function(){var e=this;return n(t().mark((function n(){var a,o,s,u,d,c,p,l,f,h;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,i.getUserInfo)();case 2:if(a=t.sent,o=a.userid,s=e.data,u=s.pid,d=s.name,c=s.address,p=s.phone,l=s.topicResult.userId,t.prev=5,f={id:o,originator:l,pid:u,uid:o,name:d,address:c,phone:p},d||c||p){t.next=13;break}return t.next=10,r.setAddress(f);case 10:h=t.sent,0===h.returncode&&(e.setData({addressShow:!1,name:"",address:"",phone:""}),e.onClose(),e.getTopicResult());case 13:t.next=18;break;case 15:t.prev=15,t.t0=t.catch(5),console.error("提交地址",t.t0);case 18:case"end":return t.stop()}}),n,null,[[5,15]])})))()},addFlowSubmit:function(){var e=this;return n(t().mark((function n(){var a,o,s,u,d,c,p,l,f,h;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,o=a.prizeId,s=a.topicResult.userId,u=a.pid,d=a.name,c=a.order,t.next=3,(0,i.getUserInfo)();case 3:if(p=t.sent,l=p.userid,t.prev=5,f={id:o,originator:s,pid:u,uid:l,name:d,order:c},d||c){t.next=13;break}return t.next=10,r.setLogisticsOrder(f);case 10:h=t.sent,0===h.returncode&&(e.setData({addFlowShow:!1,name:"",order:""}),e.onClose(),e.getTopicResult());case 13:t.next=18;break;case 15:t.prev=15,t.t0=t.catch(5),console.log("提交物流信息",t.t0);case 18:case"end":return t.stop()}}),n,null,[[5,15]])})))()},onClose:function(){this.data.addressShow?this.setData({addressShow:!1,name:"",address:"",phone:""}):this.setData({addFlowShow:!1,name:"",order:""})},shareLogin:function(){var e=this;if(!(0,i.isLogin)())return wx.navigateTo({url:"/view/login/login?noauth=1"}),void(this.__waitingFunctionNames.length&&(this.__waitingFunctionNames.map((function(t){e[t]()})),this.__waitingFunctionNames=[]))}});
},{isPage:true,isComponent:true,currentFile:'activity-package/topic/index.js'});require("activity-package/topic/index.js");$gwx2_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_53 || [];
function gz$gwx2_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([1,true])
Z([3,'transfrom'])
Z(z[1])
Z([3,'积分提现'])
Z([3,'jumpRule'])
Z([3,'cash__rule'])
Z([3,'#464E64'])
Z([3,'arrow'])
Z([3,'12'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_53=true;
var x=['./activity-package/welfare/cash-out/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_53_1()
var aXJ=_n('view')
_rz(z,aXJ,'class',0,e,s,gg)
var tYJ=_mz(z,'app-navigation',['back',1,'background',1,'home',2,'title',3],[],e,s,gg)
_(aXJ,tYJ)
var eZJ=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
var b1J=_mz(z,'vant-icon',['color',7,'name',1,'size',2],[],e,s,gg)
_(eZJ,b1J)
_(aXJ,eZJ)
_(r,aXJ)
var o2J=_n('app-privacy-setting')
_rz(z,o2J,'id',10,e,s,gg)
_(r,o2J)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/cash-out/index.wxml'] = [$gwx2_XC_53, './activity-package/welfare/cash-out/index.wxml'];else __wxAppCode__['activity-package/welfare/cash-out/index.wxml'] = $gwx2_XC_53( './activity-package/welfare/cash-out/index.wxml' );
	;__wxRoute = "activity-package/welfare/cash-out/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/cash-out/index.js";define("activity-package/welfare/cash-out/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{},onLoad:function(n){},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},submitExchange:function(){wx.showToast({title:"未到兑换时间，请稍后再来",icon:"none"})},jumpRule:function(){wx.navigateTo({url:"/activity-package/welfare/rule-detail/index?title=提现规则"})}});
},{isPage:true,isComponent:true,currentFile:'activity-package/welfare/cash-out/index.js'});require("activity-package/welfare/cash-out/index.js");$gwx2_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_54 || [];
function gz$gwx2_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'banners']],[3,'length']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'banners']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_54=true;
var x=['./activity-package/welfare/components/auto-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_54_1()
var o4J=_v()
_(r,o4J)
if(_oz(z,0,e,s,gg)){o4J.wxVkey=1
var f5J=_v()
_(o4J,f5J)
if(_oz(z,1,e,s,gg)){f5J.wxVkey=1
}
f5J.wxXCkey=1
}
o4J.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/components/auto-banner/index.wxml'] = [$gwx2_XC_54, './activity-package/welfare/components/auto-banner/index.wxml'];else __wxAppCode__['activity-package/welfare/components/auto-banner/index.wxml'] = $gwx2_XC_54( './activity-package/welfare/components/auto-banner/index.wxml' );
	;__wxRoute = "activity-package/welfare/components/auto-banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/components/auto-banner/index.js";define("activity-package/welfare/components/auto-banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../../../service/location.js")),a=s(require("../../../../requests/request.js")),n=s(require("../../../../utils/debounce.js")),i=s(require("../../../../utils/util.js"));function s(e){return e&&e.__esModule?e:{default:e}}Component({properties:{},data:{banners:[],currentIndex:0},lifetimes:{attached:function(){this.getBaseData()}},methods:{getBaseData:function(){var n=this;return t(e().mark((function t(){var i,s,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,r.default.getArea();case 3:return i=e.sent,e.next=6,a.default.getSwiperHadActivity({data:{cityid:i.cityid,province:i.provinceid,cid:"wxcar",clientType:121,status:0}});case 6:if(!(s=e.sent).returncode){e.next=9;break}throw s;case 9:u=s.result.slist,n.setData({banners:u}),e.next=15;break;case 13:e.prev=13,e.t0=e.catch(0);case 15:case"end":return e.stop()}}),t,null,[[0,13]])})))()},swiperChange:function(e){var t=e.detail.current;this.setData({currentIndex:parseInt(t)})},toNext:(0,n.default)((function(e){var t=e.currentTarget.dataset.item;getApp().AH_STAT.Event.stat("evt","click","auto_reg_first_page_click",{typeid:5}),i.default.sweetJumpToNext(t)}),500)}});
},{isPage:false,isComponent:true,currentFile:'activity-package/welfare/components/auto-banner/index.js'});require("activity-package/welfare/components/auto-banner/index.js");$gwx2_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_55 || [];
function gz$gwx2_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_55=true;
var x=['./activity-package/welfare/components/auto-good/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_55_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/components/auto-good/index.wxml'] = [$gwx2_XC_55, './activity-package/welfare/components/auto-good/index.wxml'];else __wxAppCode__['activity-package/welfare/components/auto-good/index.wxml'] = $gwx2_XC_55( './activity-package/welfare/components/auto-good/index.wxml' );
	;__wxRoute = "activity-package/welfare/components/auto-good/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/components/auto-good/index.js";define("activity-package/welfare/components/auto-good/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=(e=require("../../../../utils/debounce.js"))&&e.__esModule?e:{default:e},c=require("../../../utils/helper.js");Component({properties:{showTimer:{type:Boolean,value:!1},itemdata:{type:Object,value:{}}},data:{},pageLifetimes:{show:function(){this.__backReload&&((0,c.getUserInfo)(),this.__backReload=!1)}},methods:{toGoodsDetail:(0,n.default)(function(){var e=a(r().mark((function e(t){var a,n;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(getApp().AH_STAT.Event.stat("evt","click","auto_inte_mall_page_hl_module_click"),(0,c.isLogin)()){e.next=7;break}return this.__backReload=!0,a=getCurrentPages(),a[a.length-1].callLoginPopupClick(),e.abrupt("return");case 7:n=t.currentTarget.dataset.item,wx.navigateTo({url:"/activity-package/welfare/goods/index?exchangeId=".concat(n.exchangeId,"&productId=").concat(n.productId)});case 9:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}(),300),exchangeClick:(0,n.default)(a(r().mark((function e(){var a,n,i,o,u;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(getApp().AH_STAT.Event.stat("evt","click","auto_reg_first_page_click",{typeid:7}),(0,c.isLogin)()){e.next=6;break}return a=getCurrentPages(),a[a.length-1].callLoginPopupClick(),e.abrupt("return");case 6:if(n=this.data.itemdata,i=n.exchangeId,o=n.productId,u=n.product,!(n.product.productType>1)){e.next=10;break}return wx.navigateTo({url:"/activity-package/welfare/goods/index?productId=".concat(o,"&exchangeId=").concat(i)}),e.abrupt("return");case 10:this.triggerEvent("exchange",t({exchangeId:i},u));case 11:case"end":return e.stop()}}),e,this)}))),300)}});
},{isPage:false,isComponent:true,currentFile:'activity-package/welfare/components/auto-good/index.js'});require("activity-package/welfare/components/auto-good/index.js");$gwx2_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_56 || [];
function gz$gwx2_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,10]])
Z([3,'exchangeClick'])
Z([[7],[3,'item']])
Z([[2,'>'],[[7],[3,'timeDiff']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_56=true;
var x=['./activity-package/welfare/components/auto-goods/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_56_1()
var o8J=_v()
_(r,o8J)
var c9J=function(lAK,o0J,aBK,gg){
var eDK=_v()
_(aBK,eDK)
if(_oz(z,2,lAK,o0J,gg)){eDK.wxVkey=1
var bEK=_mz(z,'auto-good',['bind:exchange',3,'itemdata',1,'showTimer',2],[],lAK,o0J,gg)
_(eDK,bEK)
}
eDK.wxXCkey=1
eDK.wxXCkey=3
return aBK
}
o8J.wxXCkey=4
_2z(z,0,c9J,e,s,gg,o8J,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/components/auto-goods/index.wxml'] = [$gwx2_XC_56, './activity-package/welfare/components/auto-goods/index.wxml'];else __wxAppCode__['activity-package/welfare/components/auto-goods/index.wxml'] = $gwx2_XC_56( './activity-package/welfare/components/auto-goods/index.wxml' );
	;__wxRoute = "activity-package/welfare/components/auto-goods/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/components/auto-goods/index.js";define("activity-package/welfare/components/auto-goods/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../utils/debounce.js"))&&e.__esModule?e:{default:e},i=require("../../handleCountDown.js");Component({properties:{timeDiff:{type:Number,value:0},list:{type:Array,value:[]}},data:{timeDiffStr:"",exchangeShow:!1,productInfo:"",vTimerName:""},lifetimes:{detached:function(){this.data.vTimerName&&clearTimeout(this.data.vTimerName)}},methods:{onChange:function(e){(0,i.handleCountDown)(e.detail)?this.setData({timeDiffStr:(0,i.handleCountDown)(e.detail)}):this.hideGoods()},exchangeClick:(0,t.default)((function(e){this.triggerEvent("exchange",{exchangeProductInfo:e.detail})}),300),hideGoods:function(){var e=this;this.data.vTimerName&&clearTimeout(this.data.vTimerName),this.data.vTimerName=setTimeout((function(){e.triggerEvent("hide"),clearTimeout(e.data.vTimerName)}),200)}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/welfare/components/auto-goods/index.js'});require("activity-package/welfare/components/auto-goods/index.js");$gwx2_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_57 || [];
function gz$gwx2_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'kaka-box '],[[2,'||'],[[2,'!'],[[7],[3,'isSignIn']]],[1,'kaka-box--sign']]])
Z([3,'toMyScore'])
Z([3,'kaka__content__text'])
Z([3,'#666D7F'])
Z([3,'arrow'])
Z([3,'12'])
Z([3,'advert'])
Z([3,'toLogin'])
Z([[6],[[7],[3,'newRenderTasks']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_57=true;
var x=['./activity-package/welfare/components/auto-kaka/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_57_1()
var xGK=_n('view')
_rz(z,xGK,'class',0,e,s,gg)
var oHK=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var fIK=_mz(z,'vant-icon',['color',3,'name',1,'size',2],[],e,s,gg)
_(oHK,fIK)
_(xGK,oHK)
var cJK=_mz(z,'auto-steps-task',['bind:advert',6,'bind:login',1,'item',2],[],e,s,gg)
_(xGK,cJK)
_(r,xGK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/components/auto-kaka/index.wxml'] = [$gwx2_XC_57, './activity-package/welfare/components/auto-kaka/index.wxml'];else __wxAppCode__['activity-package/welfare/components/auto-kaka/index.wxml'] = $gwx2_XC_57( './activity-package/welfare/components/auto-kaka/index.wxml' );
	;__wxRoute = "activity-package/welfare/components/auto-kaka/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/components/auto-kaka/index.js";define("activity-package/welfare/components/auto-kaka/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=(e=require("../../../../utils/debounce.js"))&&e.__esModule?e:{default:e},n=require("../../../utils/helper.js");Component({properties:{totalFormat:{type:String,value:""},taskList:{type:Array,observer:function(e){this.initBlock()}}},data:{loading:!0,userInfo:"",isLogin:"",isSignIn:!1,newRenderTasks:[]},pageLifetimes:{show:function(){this.getUserData()}},methods:{getUserData:(0,i.default)((function(){this._asyncUserInfo()}),300),_asyncUserInfo:function(){var e=this;return r(t().mark((function r(){var i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,n.getUserInfo)();case 2:i=t.sent,e.setData({userInfo:i,isLogin:i&&i.userid>0,loading:!1});case 4:case"end":return t.stop()}}),r)})))()},toLogin:function(){this.triggerEvent("login"),getApp().AH_STAT.Event.stat("evt","click","auto_reg_first_page_click",{typeid:3})},toMyScore:(0,i.default)((function(){(0,n.isLogin)()?(wx.navigateTo({url:"/activity-package/welfare/my-record/index"}),getApp().AH_STAT.Event.stat("evt","click","auto_reg_first_page_click",{typeid:4})):this.toLogin()}),300),clickRule:(0,i.default)((function(){this.triggerEvent("clickRule")}),200),clickCashOut:function(){wx.navigateTo({url:"/activity-package/welfare/cash-out/index"})},initBlock:function(){var e=this;this.__renderTimer&&clearTimeout(this.__renderTimer),this.__renderTimer=setTimeout((function(){e.renderList(),clearTimeout(e.__renderTimer)}),200)},renderList:function(){var e=this;return r(t().mark((function r(){var i,n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:i=e.data.taskList,n=i.filter((function(e){return e&&!e.status})),e.setData({newRenderTasks:n});case 3:case"end":return t.stop()}}),r)})))()},advert:function(){this.triggerEvent("advert")}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/welfare/components/auto-kaka/index.js'});require("activity-package/welfare/components/auto-kaka/index.js");$gwx2_XC_58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_58 || [];
function gz$gwx2_XC_58_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_58_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_58_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_58_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_58_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_58_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_58=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_58=true;
var x=['./activity-package/welfare/components/auto-rule/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_58_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_58();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/components/auto-rule/index.wxml'] = [$gwx2_XC_58, './activity-package/welfare/components/auto-rule/index.wxml'];else __wxAppCode__['activity-package/welfare/components/auto-rule/index.wxml'] = $gwx2_XC_58( './activity-package/welfare/components/auto-rule/index.wxml' );
	;__wxRoute = "activity-package/welfare/components/auto-rule/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/components/auto-rule/index.js";define("activity-package/welfare/components/auto-rule/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'activity-package/welfare/components/auto-rule/index.js'});require("activity-package/welfare/components/auto-rule/index.js");$gwx2_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_59 || [];
function gz$gwx2_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sign__content'])
Z([[7],[3,'items']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'__integral']])
Z(z[1])
Z(z[2])
Z([[6],[[7],[3,'item']],[3,'today']])
Z([[2,'&&'],[[7],[3,'isLogined']],[[7],[3,'isTaskCompleted']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'status']],[[7],[3,'taskText']]])
Z([3,'toFinishTheTask'])
Z([3,'sign__but'])
Z([[7],[3,'notCompletedTask']])
Z([3,'0'])
Z([[6],[[7],[3,'notCompletedTask']],[3,'_isShare']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_59=true;
var x=['./activity-package/welfare/components/auto-sign-in/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_59_1()
var cMK=_n('view')
_rz(z,cMK,'class',0,e,s,gg)
var oNK=_v()
_(cMK,oNK)
var lOK=function(tQK,aPK,eRK,gg){
var oTK=_v()
_(eRK,oTK)
if(_oz(z,3,tQK,aPK,gg)){oTK.wxVkey=1
}
oTK.wxXCkey=1
return eRK
}
oNK.wxXCkey=2
_2z(z,1,lOK,e,s,gg,oNK,'item','index','index')
var xUK=_v()
_(cMK,xUK)
var oVK=function(cXK,fWK,hYK,gg){
var c1K=_v()
_(hYK,c1K)
if(_oz(z,6,cXK,fWK,gg)){c1K.wxVkey=1
var o2K=_n('view')
var l3K=_v()
_(o2K,l3K)
if(_oz(z,7,cXK,fWK,gg)){l3K.wxVkey=1
}
else if(_oz(z,8,cXK,fWK,gg)){l3K.wxVkey=2
var a4K=_mz(z,'view',['bindtap',9,'class',1,'data-item',2,'data-typeid',3],[],cXK,fWK,gg)
var t5K=_v()
_(a4K,t5K)
if(_oz(z,13,cXK,fWK,gg)){t5K.wxVkey=1
}
t5K.wxXCkey=1
_(l3K,a4K)
}
else{l3K.wxVkey=3
}
l3K.wxXCkey=1
_(c1K,o2K)
}
c1K.wxXCkey=1
return hYK
}
xUK.wxXCkey=2
_2z(z,4,oVK,e,s,gg,xUK,'item','index','index')
_(r,cMK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/components/auto-sign-in/index.wxml'] = [$gwx2_XC_59, './activity-package/welfare/components/auto-sign-in/index.wxml'];else __wxAppCode__['activity-package/welfare/components/auto-sign-in/index.wxml'] = $gwx2_XC_59( './activity-package/welfare/components/auto-sign-in/index.wxml' );
	;__wxRoute = "activity-package/welfare/components/auto-sign-in/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/components/auto-sign-in/index.js";define("activity-package/welfare/components/auto-sign-in/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=o(require("../../../../utils/debounce.js")),r=o(require("../../../../service/subscribe.js")),a=o(require("../../../../utils/util.js")),s=require("../../../utils/helper.js"),u=require("../../../../service/complex/activity-helper.js"),c=o(require("../../../../service/complex/taskOption.js"));function o(t){return t&&t.__esModule?t:{default:t}}var l=function(){return[1,2,3,4,5,6,7].map((function(t){return{whichDay:t,today:1===t,__icon:"https://z.autoimg.cn/miniprogram_service/wxapp/user-activity/sign-v2/small_gold.png",__integral:0}}))},f=0;function d(t){var e=t.giftConfigList.filter((function(t){return t.giftUrl||t.activityImg}));return t.whichDay<7&&!t.added||0===e.length?"https://z.autoimg.cn/miniprogram_service/wxapp/user-activity/sign-v2/".concat(t.status?"icon-signed":"small_gold",".png"):e[0].giftUrl?e[0].giftUrl:e[0].activityImg?e[0].activityImg:void 0}function g(t){var e=t.giftConfigList.filter((function(t){return t.integral>0}));if(0===e.length)return console.error("签到没有配置积分奖励：",t),0;var i=0;return e.filter((function(t){return 0===t.addedGoods})).map((function(t){i+=t.integral})),i}Component({properties:{userId:{type:Number,observer:function(t){t&&this.getSubscribeStatus()}},list:{type:Array,value:l(),observer:function(t,e){t.length>0&&this.handleSignList(t)}},taskList:{type:Array,value:[],observer:function(t){var e=this;if(t&&!(t.length<=0)){var i=t.filter((function(t){return 0==t.status}))[0],n=t.every((function(t){return 2==t.status}));if(this.setData({isTaskCompleted:n}),!n&&i){var r=i.completeTime,a=i.cooldownTime,s=i.simpleName,c=i._integralOnly,o="".concat(s).concat(c);if(this.setData({notCompletedTask:i,taskText:o}),20===i.taskType){if(!r||r<=0)return;f&&clearInterval(f),f=setInterval((function(){var t=(0,u.handelTaskInterval)(r,a);if(t<=0||!t)return e.setData({taskText:o}),void clearInterval(f);e.setData({taskText:"".concat(s,"(").concat(t,")").concat(c,"积分")})}),1e3)}}}}}},data:{timeDiff:0,items:l(),daysTotal:0,dynamicCount:0,subscribeBoxShow:!1,subscribeId:0,isLogined:!1,isTaskCompleted:!1,notCompletedTask:null,taskText:"",signShareInfo:{title:"签到做任务，超多礼品等你换"}},lifetimes:{attached:function(){this.setData({isLogined:(0,s.isLogin)()})}},methods:a.default.extend(!0,{getSubscribeStatus:function(){return i(e().mark((function t(){return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:case"end":return t.stop()}}),t)})))()},handleSignList:function(e){var i=this;if(e&&0!==e.length){var n=e.map((function(e){return t(t({},e),{},{__icon:d(e),__integral:g(e)})}));this.setData({items:n,daysTotal:n.filter((function(t){return t.status})).length},(function(){i.handleDynamicCount()}))}},handleDynamicCount:function(){var t=this,e=this.data,i=e.daysTotal,n=e.dynamicCount;if(1===i&&7===n&&(n=0),i&&!(n>=i)){var r=n+1;this.setData({dynamicCount:r});var a=setTimeout((function(){t.handleDynamicCount(),clearTimeout(a)}),300)}},signOptionClick:(0,n.default)((function(t){7===t.currentTarget.dataset.item.whichDay&&(getApp().AH_STAT.Event.stat("evt","click","auto_reg_first_page_7day_enter_click"),wx.navigateTo({url:"/activity-package/ball/index"}))})),checkClick:(0,n.default)(function(){var t=i(e().mark((function t(i){var n,a,u=this;return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(console.log(i.detail),i.detail){t.next=8;break}return n=this.data.subscribeId,this.setData({subscribeId:0}),r.default.cancle(n),t.abrupt("return");case 8:return t.next=10,(0,s.getOpenId)();case 10:a=t.sent,"zCJV9sxhcQxo9dGP51Yo70ptIS7zr69Yl3vzOWpTW-8",r.default.subscribeClick("zCJV9sxhcQxo9dGP51Yo70ptIS7zr69Yl3vzOWpTW-8",(function(){r.default.action(10,u.data.userId,-1,a).then((function(t){u.setData({subscribeId:t})}))}));case 13:case"end":return t.stop()}}),t,this)})));return function(e){return t.apply(this,arguments)}}()),signBtnClick:function(t){var e=t.currentTarget.dataset.status;this.triggerEvent("sign",e)}},c.default)});
},{isPage:false,isComponent:true,currentFile:'activity-package/welfare/components/auto-sign-in/index.js'});require("activity-package/welfare/components/auto-sign-in/index.js");$gwx2_XC_60=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_60 || [];
function gz$gwx2_XC_60_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_60_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_60_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_60_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'newRenderTasks']])
Z([3,'index'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_60_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_60_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_60=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_60=true;
var x=['./activity-package/welfare/components/auto-steps-bubble/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_60_1()
var b7K=_v()
_(r,b7K)
var o8K=function(o0K,x9K,fAL,gg){
var hCL=_mz(z,'auto-steps-task',['index',2,'item',1],[],o0K,x9K,gg)
_(fAL,hCL)
return fAL
}
b7K.wxXCkey=4
_2z(z,0,o8K,e,s,gg,b7K,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_60";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_60();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/components/auto-steps-bubble/index.wxml'] = [$gwx2_XC_60, './activity-package/welfare/components/auto-steps-bubble/index.wxml'];else __wxAppCode__['activity-package/welfare/components/auto-steps-bubble/index.wxml'] = $gwx2_XC_60( './activity-package/welfare/components/auto-steps-bubble/index.wxml' );
	;__wxRoute = "activity-package/welfare/components/auto-steps-bubble/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/components/auto-steps-bubble/index.js";define("activity-package/welfare/components/auto-steps-bubble/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/toConsumableArray"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator");Component({properties:{list1:{type:Array,observer:function(e){this.initBlock()}},list2:{type:Array,observer:function(e){this.initBlock()}},remainCount:{type:Number,value:0,observer:function(e){this.initBlock()}}},data:{signShareInfo:{title:"签到做任务，超多礼品等你换"},newRenderTasks:[],lotteryCard:{taskId:-1,simpleName:"去抽奖",_integralOnly:0}},methods:{initBlock:function(){var e=this;this.__renderTimer&&clearTimeout(this.__renderTimer),this.__renderTimer=setTimeout((function(){e.renderList(),clearTimeout(e.__renderTimer)}),200)},renderList:function(){var i=this;return n(e().mark((function n(){var a,s,o,u,l,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:a=i.data,s=a.list1,o=a.list2,u=a.remainCount,l=a.lotteryCard,c=(c=(c=[].concat(t(s),t(o))).filter((function(e){return!e.status}))).filter((function(e,r){return r<4})),i.setData({newRenderTasks:c,lotteryCard:r(r({},l),{},{_integralOnly:u})});case 5:case"end":return e.stop()}}),n)})))()}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/welfare/components/auto-steps-bubble/index.js'});require("activity-package/welfare/components/auto-steps-bubble/index.js");$gwx2_XC_61=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_61 || [];
function gz$gwx2_XC_61_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_61_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_61_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_61_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_61_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_61_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_61=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_61=true;
var x=['./activity-package/welfare/components/auto-steps-task/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_61_1()
var cEL=_v()
_(r,cEL)
if(_oz(z,0,e,s,gg)){cEL.wxVkey=1
}
cEL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_61";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_61();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/components/auto-steps-task/index.wxml'] = [$gwx2_XC_61, './activity-package/welfare/components/auto-steps-task/index.wxml'];else __wxAppCode__['activity-package/welfare/components/auto-steps-task/index.wxml'] = $gwx2_XC_61( './activity-package/welfare/components/auto-steps-task/index.wxml' );
	;__wxRoute = "activity-package/welfare/components/auto-steps-task/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/components/auto-steps-task/index.js";define("activity-package/welfare/components/auto-steps-task/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=s(require("../../../../utils/util.js")),t=require("../../../../service/complex/activity-helper.js"),i=s(require("../../../../service/complex/taskOption.js"));function s(e){return e&&e.__esModule?e:{default:e}}Component({properties:{item:Object,index:{type:Number,value:0}},data:{openWxProMiniStatus:!1,openWxOfficialArticle:!1,userInfo:"",giftShow:!1,successInfo:"",signShareInfo:{title:"签到做任务，超多礼品等你换"}},pageLifetimes:{show:function(){this.data.openWxOfficialArticle&&(this.data.openWxOfficialArticle=!1,(0,t.completeTaskClick)(this,14))}},methods:e.default.extend(!0,{},i.default)});
},{isPage:false,isComponent:true,currentFile:'activity-package/welfare/components/auto-steps-task/index.js'});require("activity-package/welfare/components/auto-steps-task/index.js");$gwx2_XC_62=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_62 || [];
function gz$gwx2_XC_62_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_62_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_62_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_62_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'stepShow']])
Z([[7],[3,'stepIntegrals']])
Z([3,'index'])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_62_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_62_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_62=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_62=true;
var x=['./activity-package/welfare/components/auto-steps/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_62_1()
var lGL=_v()
_(r,lGL)
if(_oz(z,0,e,s,gg)){lGL.wxVkey=1
var aHL=_v()
_(lGL,aHL)
var tIL=function(bKL,eJL,oLL,gg){
var oNL=_v()
_(oLL,oNL)
if(_oz(z,3,bKL,eJL,gg)){oNL.wxVkey=1
}
oNL.wxXCkey=1
return oLL
}
aHL.wxXCkey=2
_2z(z,1,tIL,e,s,gg,aHL,'item','index','index')
}
lGL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_62";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_62();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/components/auto-steps/index.wxml'] = [$gwx2_XC_62, './activity-package/welfare/components/auto-steps/index.wxml'];else __wxAppCode__['activity-package/welfare/components/auto-steps/index.wxml'] = $gwx2_XC_62( './activity-package/welfare/components/auto-steps/index.wxml' );
	;__wxRoute = "activity-package/welfare/components/auto-steps/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/components/auto-steps/index.js";define("activity-package/welfare/components/auto-steps/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=u(t);if(r&&r.has(e))return r.get(e);var i={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var a in e)if("default"!==a&&Object.prototype.hasOwnProperty.call(e,a)){var o=n?Object.getOwnPropertyDescriptor(e,a):null;o&&(o.get||o.set)?Object.defineProperty(i,a,o):i[a]=e[a]}i.default=e,r&&r.set(e,i);return i}(require("../../../../service/complex/api.js")),o=(e=require("../../../../utils/debounce.js"))&&e.__esModule?e:{default:e},c=require("../../../utils/helper.js"),s=require("../../../../service/complex/activity-helper");function u(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(u=function(e){return e?r:t})(e)}Component({properties:{userScoreTotal:{type:Number,value:0,observer:function(e){var t=this;e&&this.data.stepShow&&(this.__createTimer&&clearTimeout(this.__createTimer),this.__createTimer=setTimeout((function(){t.createAnimation(),clearTimeout(t.__createTimer)}),300))}},userScoreTotalFormat:{type:String,value:0}},data:{stepShow:!1,stepIntegrals:[],animationData:null,progressAnimationData:null},lifetimes:{created:function(){this.updateStepClick()},detached:function(){this.__renderAniTimer&&clearTimeout(this.__renderAniTimer)}},pageLifetimes:{show:function(){this.__backReload&&(getUserInfo(),this.__backReload=!1)}},methods:{exchangeClick:(0,o.default)((function(e){if((0,c.isLogin)()){var t=e.currentTarget.dataset.item;wx.navigateTo({url:"/activity-package/welfare/goods/index?exchangeId=".concat(t.exchangeId,"&productId=").concat(t.productId)})}else{this.__backReload=!0;var r=getCurrentPages();r[r.length-1].callLoginPopupClick()}}),300),moreGiftClick:function(){this.triggerEvent("more")},updateStepClick:function(){var e=this;this.stepTimer&&clearTimeout(this.stepTimer),this.stepTimer=setTimeout((function(){e.initStep(),clearTimeout(e.stepTimer)}),1e3)},initStep:function(){var e=this;return n(r().mark((function t(){var n,o;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=[!1,!1,!1],t.prev=1,t.next=4,a.getIntegralExchangeNode();case 4:if((o=t.sent).result||o.result.list){t.next=7;break}throw o;case 7:n=o.result.list.map((function(e){return i(i({},e),{},{integralCountFormat:(0,s.handleExchangeScoreFormat)(e.integralCount)})})),e.setData({stepIntegrals:n}),t.next=13;break;case 11:t.prev=11,t.t0=t.catch(1);case 13:return t.prev=13,e.setData({stepShow:!0},(function(){e.createAnimation()})),t.finish(13);case 16:case"end":return t.stop()}}),t,null,[[1,11,13,16]])})))()},createAnimation:function(){var e=this,r=this.data,i=r.userScoreTotal,n=r.stepIntegrals;try{if(!n.length)throw!1;var a=n.map((function(e){return e.integralCount})),o=[0].concat(t(a),[5e6]),c=this.createSelectorQuery();c.selectAll(".step__section").boundingClientRect(),c.select(".step__item_0").boundingClientRect(),c.exec((function(t){var r=t[0],n=t[1],a=0,c=0;r.map((function(e,t,r){var s=t+1,u=o[t+1],l=o[s]-o[s-1],p=e.width;if(i>=u)a+=p,c+=1;else if(t===c){var h=p-n.width;0!==t&&r.length-1!==t||(h+=n.width/2);var m=o[t],d=i-m;if(!d)return;a+=h*(d/l)+n.width/2}})),a=a>=r.width?r.width:parseInt(a);var s=wx.createAnimation(),u=wx.createAnimation();u.opacity(1).step({duration:500}),s.width(a).step({duration:10*a,timingFunction:"linear"}),e.setData({animationData:s,progressAnimationData:u},(function(){var t=10*a;e.__renderAniTimer=setTimeout((function(){var t=wx.createAnimation();t.opacity(0).step({duration:200}),e.setData({progressAnimationData:t}),clearTimeout(e.__renderAniTimer)}),t>50?t-50:t)}))}))}catch(t){console.error(t);var s=this.createSelectorQuery();s.select(".step__group").boundingClientRect(),s.exec((function(t){var r=t[0],n=r.width*(i/5e6);n=n>=r.width?r.width:parseInt(n);var a=wx.createAnimation();a.width(n).step({duration:15*n,timingFunction:"linear"}),e.setData({animationData:a})}))}}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/welfare/components/auto-steps/index.js'});require("activity-package/welfare/components/auto-steps/index.js");$gwx2_XC_63=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_63 || [];
function gz$gwx2_XC_63_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_63_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_63_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_63_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_63_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_63_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_63=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_63=true;
var x=['./activity-package/welfare/components/coupon-goods/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_63_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_63";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_63();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/components/coupon-goods/index.wxml'] = [$gwx2_XC_63, './activity-package/welfare/components/coupon-goods/index.wxml'];else __wxAppCode__['activity-package/welfare/components/coupon-goods/index.wxml'] = $gwx2_XC_63( './activity-package/welfare/components/coupon-goods/index.wxml' );
	;__wxRoute = "activity-package/welfare/components/coupon-goods/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/components/coupon-goods/index.js";define("activity-package/welfare/components/coupon-goods/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=o(require("../../../../utils/debounce.js")),n=o(require("../../../../utils/util.js")),a=(o(require("../../../../utils/log.js")),require("../../../utils/helper.js"));function o(e){return e&&e.__esModule?e:{default:e}}Component({properties:{itemdata:{type:Object,value:{}}},data:{},methods:{toUseClick:(0,r.default)(function(){var r=t(e().mark((function t(r){var o,i,u,s,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o=this.data.itemdata.coupon,e.next=3,(0,a.getUserInfo)();case 3:if(i=e.sent,o){e.next=6;break}return e.abrupt("return");case 6:getApp().AH_STAT.Event.stat("evt","click","auto_inte_mall_consed_list_click",{typeid:1}),u="/pages/h5/index?url=".concat(encodeURIComponent(o.url.replace("http://","https://"))),s={auto_open_from:"welfare__open",sharepath:encodeURIComponent(u)},c="/pages/home/index".concat(n.default.setQueryParam(s)),wx.navigateToMiniProgram({envVersion:"trial",appId:"wxb705452296882372",path:c,extraData:{userInfo:i},fail:function(e){console.error(e)}});case 11:case"end":return e.stop()}}),t,this)})));return function(e){return r.apply(this,arguments)}}(),300)}});
},{isPage:false,isComponent:true,currentFile:'activity-package/welfare/components/coupon-goods/index.js'});require("activity-package/welfare/components/coupon-goods/index.js");$gwx2_XC_64=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_64 || [];
function gz$gwx2_XC_64_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_64_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_64_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_64_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'card'])
Z([3,'card__info'])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'getWay']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'getWay']],[1,2]])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'getWay']],[1,3]])
Z([3,'card__address'])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'status']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'status']],[1,2]])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'status']],[1,3]])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'status']],[1,4]])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'status']],[1,0]])
Z([3,'cancelClick'])
Z([3,'editSuccessInfo'])
Z([[6],[[7],[3,'itemdata']],[3,'userProductId']])
Z([[7],[3,'addressShow']])
Z([[6],[[7],[3,'itemdata']],[3,'getWay']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_64_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_64_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_64=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_64=true;
var x=['./activity-package/welfare/components/order-goods/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_64_1()
var hQL=_n('view')
_rz(z,hQL,'class',0,e,s,gg)
var oRL=_n('view')
_rz(z,oRL,'class',1,e,s,gg)
var cSL=_v()
_(oRL,cSL)
if(_oz(z,2,e,s,gg)){cSL.wxVkey=1
}
var oTL=_v()
_(oRL,oTL)
if(_oz(z,3,e,s,gg)){oTL.wxVkey=1
}
var lUL=_v()
_(oRL,lUL)
if(_oz(z,4,e,s,gg)){lUL.wxVkey=1
}
cSL.wxXCkey=1
oTL.wxXCkey=1
lUL.wxXCkey=1
_(hQL,oRL)
var aVL=_n('view')
_rz(z,aVL,'class',5,e,s,gg)
var eXL=_n('view')
var bYL=_v()
_(eXL,bYL)
if(_oz(z,6,e,s,gg)){bYL.wxVkey=1
}
var oZL=_v()
_(eXL,oZL)
if(_oz(z,7,e,s,gg)){oZL.wxVkey=1
}
var x1L=_v()
_(eXL,x1L)
if(_oz(z,8,e,s,gg)){x1L.wxVkey=1
}
var o2L=_v()
_(eXL,o2L)
if(_oz(z,9,e,s,gg)){o2L.wxVkey=1
}
bYL.wxXCkey=1
oZL.wxXCkey=1
x1L.wxXCkey=1
o2L.wxXCkey=1
_(aVL,eXL)
var tWL=_v()
_(aVL,tWL)
if(_oz(z,10,e,s,gg)){tWL.wxVkey=1
}
tWL.wxXCkey=1
_(hQL,aVL)
_(r,hQL)
var f3L=_mz(z,'store-address',['bind:cancel',11,'bind:success',1,'recordId',2,'show',3,'type',4],[],e,s,gg)
_(r,f3L)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_64";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_64();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/components/order-goods/index.wxml'] = [$gwx2_XC_64, './activity-package/welfare/components/order-goods/index.wxml'];else __wxAppCode__['activity-package/welfare/components/order-goods/index.wxml'] = $gwx2_XC_64( './activity-package/welfare/components/order-goods/index.wxml' );
	;__wxRoute = "activity-package/welfare/components/order-goods/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/components/order-goods/index.js";define("activity-package/welfare/components/order-goods/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2");Component({properties:{itemdata:{type:Object,value:{}}},data:{addressShow:!1},methods:{showPopClick:function(){getApp().AH_STAT.Event.stat("evt","click","auto_inte_mall_consed_list_click",{typeid:2}),this.setData({addressShow:!0})},editSuccessInfo:function(){this.setData({itemdata:t(t({},this.data.itemdata),{},{status:2})})},cancelClick:function(){this.setData({addressShow:!1})}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/welfare/components/order-goods/index.js'});require("activity-package/welfare/components/order-goods/index.js");$gwx2_XC_65=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_65 || [];
function gz$gwx2_XC_65_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_65_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_65_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_65_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'toGoodsDetail'])
Z([3,'goods-box'])
Z([[7],[3,'itemdata']])
Z([3,'goods__info'])
Z([[6],[[6],[[7],[3,'itemdata']],[3,'product']],[3,'price']])
Z([[6],[[7],[3,'itemdata']],[3,'isCurrentPeriod']])
Z([[6],[[7],[3,'itemdata']],[3,'stock']])
Z([3,'userInfoClick'])
Z([3,'loginBox'])
Z([[2,'&&'],[[7],[3,'exchangeShow']],[[7],[3,'productInfo']]])
Z([3,'closeExchange'])
Z([3,'refreshGoods'])
Z([[7],[3,'productInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_65_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_65_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_65=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_65=true;
var x=['./activity-package/welfare/components/store-goods/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_65_1()
var o6L=_mz(z,'view',['bindtap',0,'class',1,'data-item',1],[],e,s,gg)
var c7L=_n('view')
_rz(z,c7L,'class',3,e,s,gg)
var o8L=_v()
_(c7L,o8L)
if(_oz(z,4,e,s,gg)){o8L.wxVkey=1
}
var l9L=_v()
_(c7L,l9L)
if(_oz(z,5,e,s,gg)){l9L.wxVkey=1
var a0L=_v()
_(l9L,a0L)
if(_oz(z,6,e,s,gg)){a0L.wxVkey=1
}
a0L.wxXCkey=1
}
else{l9L.wxVkey=2
}
o8L.wxXCkey=1
l9L.wxXCkey=1
_(o6L,c7L)
_(r,o6L)
var tAM=_mz(z,'app-user-login',['bind:userinfo',7,'id',1],[],e,s,gg)
_(r,tAM)
var h5L=_v()
_(r,h5L)
if(_oz(z,9,e,s,gg)){h5L.wxVkey=1
var eBM=_mz(z,'exchange-box',['bind:close',10,'bind:refresh',1,'productInfo',2],[],e,s,gg)
_(h5L,eBM)
}
h5L.wxXCkey=1
h5L.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_65";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_65();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/components/store-goods/index.wxml'] = [$gwx2_XC_65, './activity-package/welfare/components/store-goods/index.wxml'];else __wxAppCode__['activity-package/welfare/components/store-goods/index.wxml'] = $gwx2_XC_65( './activity-package/welfare/components/store-goods/index.wxml' );
	;__wxRoute = "activity-package/welfare/components/store-goods/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/components/store-goods/index.js";define("activity-package/welfare/components/store-goods/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=(e=require("../../../../utils/debounce.js"))&&e.__esModule?e:{default:e},c=require("../../../utils/helper.js");Component({properties:{itemdata:{type:Object,value:{}},isSubscribe:{type:Boolean,value:!1}},data:{exchangeShow:!1,productInfo:""},lifetimes:{attached:function(){(0,c.getUserInfo)()}},methods:{toGoodsDetail:(0,n.default)(function(){var e=r(a().mark((function e(t){var r,n;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(getApp().AH_STAT.Event.stat("evt","click","auto_inte_mall_page_hl_module_click"),(0,c.isLogin)()){e.next=6;break}return r=getCurrentPages(),r[r.length-1].callLoginPopupClick(),e.abrupt("return");case 6:n=t.currentTarget.dataset.item,wx.navigateTo({url:"/activity-package/welfare/goods/index?exchangeId=".concat(n.exchangeId,"&productId=").concat(n.productId)});case 8:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}(),300),exchangeClick:(0,n.default)((function(){if((0,c.isLogin)()){var e=this.data.itemdata,a=e.exchangeId,r=e.integralCount,n=e.stock,i=e.product,o=e.product,u=o.productId,l=o.productType;getApp().AH_STAT.Event.stat("evt","click","auto_inte_mall_page_hw_module_click",{typeid:1}),l>1?wx.navigateTo({url:"/activity-package/welfare/goods/index?productId=".concat(u,"&exchangeId=").concat(a)}):this.setData({exchangeShow:!0,productInfo:t(t({},i),{},{exchangeId:a,integralCount:r,stock:n})})}else{var s=getCurrentPages();s[s.length-1].callLoginPopupClick()}}),300),closeExchange:function(){this.setData({exchangeShow:!1})},refreshGoods:function(){var e=getCurrentPages();e[e.length-1].getExchangeCurrentPeriodProducts()},subscribeClick:function(){getApp().AH_STAT.Event.stat("evt","click","auto_inte_mall_page_hw_module_click",{typeid:3}),this.triggerEvent("subscribe")}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/welfare/components/store-goods/index.js'});require("activity-package/welfare/components/store-goods/index.js");$gwx2_XC_66=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_66 || [];
function gz$gwx2_XC_66_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_66_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_66_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_66_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_66_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_66_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_66=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_66=true;
var x=['./activity-package/welfare/components/store-notice/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_66_1()
var oDM=_v()
_(r,oDM)
if(_oz(z,0,e,s,gg)){oDM.wxVkey=1
}
oDM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_66";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_66();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/components/store-notice/index.wxml'] = [$gwx2_XC_66, './activity-package/welfare/components/store-notice/index.wxml'];else __wxAppCode__['activity-package/welfare/components/store-notice/index.wxml'] = $gwx2_XC_66( './activity-package/welfare/components/store-notice/index.wxml' );
	;__wxRoute = "activity-package/welfare/components/store-notice/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/components/store-notice/index.js";define("activity-package/welfare/components/store-notice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=n(t);if(r&&r.has(e))return r.get(e);var a={},o=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var c=o?Object.getOwnPropertyDescriptor(e,i):null;c&&(c.get||c.set)?Object.defineProperty(a,i,c):a[i]=e[i]}a.default=e,r&&r.set(e,a);return a}(require("../../../../service/complex/api.js"));function n(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(n=function(e){return e?r:t})(e)}Component({properties:{},data:{list:[]},lifetimes:{attached:function(){this.getNoticeData()}},methods:{getNoticeData:function(){var n=this;return t(e().mark((function t(){var a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,r.getExchangeNotice({count:20});case 3:a=e.sent,n.setData({list:a.result}),e.next=10;break;case 7:e.prev=7,e.t0=e.catch(0),console.error("消息列表",e.t0);case 10:case"end":return e.stop()}}),t,null,[[0,7]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/welfare/components/store-notice/index.js'});require("activity-package/welfare/components/store-notice/index.js");$gwx2_XC_67=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_67 || [];
function gz$gwx2_XC_67_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_67_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_67_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_67_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'productInfo']],[3,'price']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_67_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_67_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_67=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_67=true;
var x=['./activity-package/welfare/goods/goods-real/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_67_1()
var oFM=_v()
_(r,oFM)
if(_oz(z,0,e,s,gg)){oFM.wxVkey=1
}
var fGM=_n('app-privacy-setting')
_rz(z,fGM,'id',1,e,s,gg)
_(r,fGM)
oFM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_67";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_67();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/goods/goods-real/index.wxml'] = [$gwx2_XC_67, './activity-package/welfare/goods/goods-real/index.wxml'];else __wxAppCode__['activity-package/welfare/goods/goods-real/index.wxml'] = $gwx2_XC_67( './activity-package/welfare/goods/goods-real/index.wxml' );
	;__wxRoute = "activity-package/welfare/goods/goods-real/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/goods/goods-real/index.js";define("activity-package/welfare/goods/goods-real/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{productInfo:Object,pageStyle:{type:String,value:"padding-top:60rpx"}},data:{currentIndex:0},methods:{swiperChange:function(t){var e=t.detail.current;this.setData({currentIndex:e})},exchangeClick:function(t){this.triggerEvent("exchange")},toShareClick:function(t){getApp().AH_STAT.Event.stat("evt","click","auto_inte_mall_cons_card_click",{typeid:4}),this.triggerEvent("share")},toMyExchange:function(t){this.triggerEvent("myExchange")},clickImg:function(t){var e=t.currentTarget.dataset.url;wx.previewImage({urls:[e],current:e})}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/welfare/goods/goods-real/index.js'});require("activity-package/welfare/goods/goods-real/index.js");$gwx2_XC_68=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_68 || [];
function gz$gwx2_XC_68_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_68_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_68_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_68_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_68_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_68_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_68=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_68=true;
var x=['./activity-package/welfare/goods/goods-virtual/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_68_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_68";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_68();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/goods/goods-virtual/index.wxml'] = [$gwx2_XC_68, './activity-package/welfare/goods/goods-virtual/index.wxml'];else __wxAppCode__['activity-package/welfare/goods/goods-virtual/index.wxml'] = $gwx2_XC_68( './activity-package/welfare/goods/goods-virtual/index.wxml' );
	;__wxRoute = "activity-package/welfare/goods/goods-virtual/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/goods/goods-virtual/index.js";define("activity-package/welfare/goods/goods-virtual/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{productInfo:Object,pageStyle:{type:String,value:"padding-top:60rpx"}},data:{},methods:{exchangeClick:function(t){this.triggerEvent("exchange")},toShareClick:function(t){getApp().AH_STAT.Event.stat("evt","click","auto_inte_mall_cons_card_click",{typeid:4}),this.triggerEvent("share")},toMyExchange:function(t){this.triggerEvent("myExchange")}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/welfare/goods/goods-virtual/index.js'});require("activity-package/welfare/goods/goods-virtual/index.js");$gwx2_XC_69=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_69 || [];
function gz$gwx2_XC_69_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_69_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_69_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_69_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'navBackground']])
Z([[7],[3,'nacTitleColor']])
Z(z[0])
Z([[7],[3,'iconTheme']])
Z([3,'兑换详情'])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[7],[3,'isNoData']])
Z([3,'商品已兑完'])
Z([3,'page-main'])
Z([[2,'=='],[[6],[[7],[3,'productInfo']],[3,'productType']],[1,1]])
Z([3,'exchangeClick'])
Z([[7],[3,'pageStyle']])
Z([[7],[3,'productInfo']])
Z(z[14])
Z([3,'toMyExchange'])
Z(z[15])
Z(z[16])
Z([3,'userInfoClick'])
Z([3,'loginBox'])
Z([[2,'&&'],[[7],[3,'exchangeShow']],[[7],[3,'productInfo']]])
Z([3,'closeExchange'])
Z(z[16])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_69_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_69_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_69=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_69=true;
var x=['./activity-package/welfare/goods/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_69_1()
var cKM=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'iconTheme',3,'title',4],[],e,s,gg)
_(r,cKM)
var oLM=_mz(z,'page-loading',['bind:reload',6,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,oLM)
var lMM=_n('view')
_rz(z,lMM,'hidden',9,e,s,gg)
var aNM=_v()
_(lMM,aNM)
if(_oz(z,10,e,s,gg)){aNM.wxVkey=1
var tOM=_n('list-nodata')
_rz(z,tOM,'text',11,e,s,gg)
_(aNM,tOM)
}
else{aNM.wxVkey=2
var ePM=_n('view')
_rz(z,ePM,'class',12,e,s,gg)
var bQM=_v()
_(ePM,bQM)
if(_oz(z,13,e,s,gg)){bQM.wxVkey=1
var oRM=_mz(z,'goods-real',['bind:exchange',14,'pageStyle',1,'productInfo',2],[],e,s,gg)
_(bQM,oRM)
}
else{bQM.wxVkey=2
var xSM=_mz(z,'goods-virtual',['bind:exchange',17,'bind:myExchange',1,'pageStyle',2,'productInfo',3],[],e,s,gg)
_(bQM,xSM)
}
bQM.wxXCkey=1
bQM.wxXCkey=3
bQM.wxXCkey=3
_(aNM,ePM)
}
aNM.wxXCkey=1
aNM.wxXCkey=3
aNM.wxXCkey=3
_(r,lMM)
var oTM=_mz(z,'app-user-login',['bind:userinfo',21,'id',1],[],e,s,gg)
_(r,oTM)
var oJM=_v()
_(r,oJM)
if(_oz(z,23,e,s,gg)){oJM.wxVkey=1
var fUM=_mz(z,'exchange-box',['bind:close',24,'productInfo',1],[],e,s,gg)
_(oJM,fUM)
}
var cVM=_n('app-privacy-setting')
_rz(z,cVM,'id',26,e,s,gg)
_(r,cVM)
oJM.wxXCkey=1
oJM.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_69";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_69();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/goods/index.wxml'] = [$gwx2_XC_69, './activity-package/welfare/goods/index.wxml'];else __wxAppCode__['activity-package/welfare/goods/index.wxml'] = $gwx2_XC_69( './activity-package/welfare/goods/index.wxml' );
	;__wxRoute = "activity-package/welfare/goods/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/goods/index.js";define("activity-package/welfare/goods/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),o=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var a=s(t);if(a&&a.has(e))return a.get(e);var n={},o=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var r in e)if("default"!==r&&Object.prototype.hasOwnProperty.call(e,r)){var c=o?Object.getOwnPropertyDescriptor(e,r):null;c&&(c.get||c.set)?Object.defineProperty(n,r,c):n[r]=e[r]}n.default=e,a&&a.set(e,n);return n}(require("../../../service/complex/api.js")),r=(e=require("../../../utils/debounce.js"))&&e.__esModule?e:{default:e},c=require("../../../service/complex/activity-helper.js"),i=require("../../utils/helper.js");function s(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,a=new WeakMap;return(s=function(e){return e?a:t})(e)}var u=getApp().globalData.navigationBarHeight;Page({data:{networkAwait:!0,networkFailed:!1,isNoData:!1,navBackgroundChange:"#FF3C3C",navBackgroundChange1:"#FFFFFF",navBackground:"transparent",nacTitleColorChange:"#FFFFFF",nacTitleColor:"#111E36",iconThemeChange:"white",iconThemeChange1:"black",iconTheme:"black",pageStyle:"padding-top: ".concat(u,"px;"),productId:0,productInfo:"",exchangeShow:!1,exchangeSuccessShow:!1,exchangeFailedShow:!1,exchangeGoodsData:{show:!1},exchangeSuccessData:{show:!1},writeAddress:{show:!1},integralNotEnoughShow:!1,pageWaitForLogin:!1},onLoad:function(e){var t=this;getApp().AH_STAT.Event.stat("evt","pv","auto_inte_mall_cons_card_pv",this.options),this.setData({exchangeId:e.exchangeId,productId:e.productId},n(a().mark((function e(){return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getGoodsData();case 2:return e.next=4,(0,c.asyncUserScoreTotal)();case 4:case"end":return e.stop()}}),e)}))))},onShow:function(){this.data.pageWaitForLogin&&(this.continueFunction(),this.data.pageWaitForLogin=!1)},onShareAppMessage:function(){var e=this.data,t=e.exchangeId,a=e.productId,n=e.productInfo,o=n.productName,r=n.img;return getApp().globalShareAction({title:o,imageUrl:r,path:"/activity-package/welfare/goods/index?productId=".concat(a,"&exchangeId=").concat(t)})},onPageScroll:function(e){var t=this.data.productInfo.productType;if(e.scrollTop>30){if("transparent"===this.data.navBackground){if(1===t)return void this.setData({navBackground:this.data.navBackgroundChange1,iconTheme:this.data.iconThemeChange1});this.setData({navBackground:this.data.navBackgroundChange,nacTitleColor:this.data.nacTitleColorChange,iconTheme:this.data.iconThemeChange})}}else{if(1===t)return void(this.data.navBackground===this.data.navBackgroundChange1&&this.setData({navBackground:"transparent",nacTitleColor:"#111E36",iconTheme:"black"}));this.data.navBackground===this.data.navBackgroundChange&&this.setData({navBackground:"transparent",nacTitleColor:"#111E36",iconTheme:"black"})}},continueFunction:function(){var e=this;return n(a().mark((function t(){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getGoodsData();case 2:return t.next=4,(0,c.asyncUserScoreTotal)();case 4:case"end":return t.stop()}}),t)})))()},userInfoClick:function(){console.log("登录成功"),this.continueFunction()},toGoodsDetail:(0,r.default)((function(){if((0,i.isLogin)()){var e="/pages/h5/index?url=".concat(encodeURIComponent(coupon.url.replace("http://","https://"))),t={auto_open_from:"welfare__open",sharepath:encodeURIComponent(e)},a="/pages/home/index".concat(Util.setQueryParam(t));wx.navigateToMiniProgram({appId:"wxb705452296882372",path:a,extraData:{userInfo:userInfo},fail:function(e){console.error(e)}})}else{this.selectComponent("#loginBox").getUserInfo()}}),300),toMoreGoods:(0,r.default)((function(){var e=getCurrentPages(),t=e.map((function(e){return e.route})).indexOf("activity-package/welfare/store/index");t>=0?wx.navigateBack({delta:e.length-t-1}):wx.redirectTo({url:"/activity-package/welfare/store/index"})}),300),exchangeClick:(0,r.default)((function(){(0,i.isLogin)()?(this.setData({exchangeShow:!0}),getApp().AH_STAT.Event.stat("evt","click","auto_inte_mall_cons_card_click",{typeid:1})):this.selectComponent("#loginBox").getUserInfo()}),300),closeExchange:(0,r.default)((function(){this.setData({exchangeShow:!1})}),300),toShareClick:function(){getApp().AH_STAT.Event.stat("evt","click","auto_inte_mall_cons_card_click",{typeid:4})},toMyExchange:function(){(0,i.isLogin)()?(wx.navigateTo({url:"/activity-package/welfare/my-order/index"}),getApp().AH_STAT.Event.stat("evt","click","auto_inte_mall_cons_card_click",{typeid:5})):this.selectComponent("#loginBox").getUserInfo()},getGoodsData:function(){var e=this;return n(a().mark((function n(){var r,i;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return r=e.data.exchangeId,a.prev=1,a.next=4,o.getGoodsDetailByExchangeId({exchange_id:r});case 4:(i=a.sent).result&&i.result.stock?e.setData({productInfo:t(t({},i.result.product),{},{exchangeId:r,integralCount:i.result.integralCount,integralCountFormat:(0,c.handleExchangeScoreFormat)(i.result.integralCount),img:i.result.product.img.replace("autohomecar__","686x686_c4_autohomecar__"),imgList:(i.result.product.imgList||[]).map((function(e){return e.replace("autohomecar__","686x686_c4_autohomecar__")}))}),productId:i.result.product.productId}):e.setData({isNoData:!0}),a.next=11;break;case 8:a.prev=8,a.t0=a.catch(1),console.error("商品详情",a.t0);case 11:return a.prev=11,e.setData({networkAwait:!1}),a.finish(11);case 14:case"end":return a.stop()}}),n,null,[[1,8,11,14]])})))()}});
},{isPage:true,isComponent:true,currentFile:'activity-package/welfare/goods/index.js'});require("activity-package/welfare/goods/index.js");$gwx2_XC_70=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_70 || [];
function gz$gwx2_XC_70_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_70_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_70_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_70_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bindScroll'])
Z([3,'page-scroll'])
Z([[7],[3,'scrollIntoView']])
Z([[7],[3,'pageScrollStatus']])
Z([1,true])
Z([[7],[3,'navBackground']])
Z(z[4])
Z([3,'福利中心'])
Z([[7],[3,'activityNoticeShow']])
Z([3,'page-main'])
Z([3,'openAdvert'])
Z([3,'ruleShowClick'])
Z([3,'callLoginPopupClick'])
Z([3,'autokaka'])
Z([[7],[3,'taskList']])
Z([[7],[3,'userScoreTotalFormat']])
Z(z[10])
Z([3,'signBtnClick'])
Z([[7],[3,'signList']])
Z(z[14])
Z([[6],[[7],[3,'userInfo']],[3,'userid']])
Z([3,'page-content'])
Z([[2,'>'],[[6],[[7],[3,'exchangeGoods']],[3,'length']],[1,0]])
Z([3,'moreExchange'])
Z([3,'section-title__mine'])
Z([3,'6'])
Z([3,'#464E64'])
Z([3,'arrow'])
Z([3,'12'])
Z(z[22])
Z([3,'showExchangeBox'])
Z([3,'hideAutoGoods'])
Z([[7],[3,'exchangeGoods']])
Z([[7],[3,'exchangeGoodsTimeDiff']])
Z([[2,'&&'],[[7],[3,'newUserTaskShow']],[[2,'>'],[[6],[[7],[3,'newUserTasks']],[3,'length']],[1,0]]])
Z([[7],[3,'newUserTasks']])
Z([3,'taskId'])
Z([3,'getTaskSuccessGift'])
Z(z[12])
Z([3,'new'])
Z([[7],[3,'item']])
Z([[2,'>'],[[6],[[7],[3,'everyDayTasks']],[3,'length']],[1,0]])
Z([[7],[3,'everyDayTasks']])
Z(z[36])
Z(z[10])
Z(z[37])
Z(z[12])
Z([3,'day'])
Z(z[40])
Z([[7],[3,'pageUnload']])
Z([3,'closeGuideAddMini'])
Z([[7],[3,'guideAddMini']])
Z([3,'userInfoClick'])
Z([3,'loginBox'])
Z([3,'appGuideResubscribe'])
Z([3,'van-toast'])
Z([[7],[3,'isShareShow']])
Z([3,'ruleCloseClick'])
Z([3,'#111E36'])
Z([3,'bottom'])
Z([[7],[3,'isRuleShow']])
Z(z[10])
Z([3,'setSuccessHide'])
Z(z[18])
Z([[7],[3,'successShow']])
Z([[7],[3,'successInfo']])
Z(z[14])
Z([[2,'&&'],[[7],[3,'exchangeShow']],[[7],[3,'exchangeProductInfo']]])
Z([3,'closeExchange'])
Z([3,'updatePageBase'])
Z([[7],[3,'exchangeProductInfo']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_70_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_70_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_70=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_70=true;
var x=['./activity-package/welfare/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_70_1()
var oZM=_mz(z,'scroll-view',['bindscroll',0,'class',1,'scrollIntoView',1,'scrollY',2],[],e,s,gg)
var a2M=_mz(z,'app-navigation',['back',4,'background',1,'home',2,'title',3],[],e,s,gg)
_(oZM,a2M)
var l1M=_v()
_(oZM,l1M)
if(_oz(z,8,e,s,gg)){l1M.wxVkey=1
}
var t3M=_n('view')
_rz(z,t3M,'class',9,e,s,gg)
var e4M=_mz(z,'auto-kaka',['bind:advert',10,'bind:clickRule',1,'bind:login',2,'id',3,'taskList',4,'totalFormat',5],[],e,s,gg)
_(t3M,e4M)
var b5M=_mz(z,'auto-sign-in',['bind:advert',16,'bind:sign',1,'list',2,'taskList',3,'userId',4],[],e,s,gg)
_(t3M,b5M)
var o6M=_n('view')
_rz(z,o6M,'class',21,e,s,gg)
var x7M=_v()
_(o6M,x7M)
if(_oz(z,22,e,s,gg)){x7M.wxVkey=1
var hAN=_mz(z,'view',['bindtap',23,'class',1,'data-typeid',2],[],e,s,gg)
var oBN=_mz(z,'vant-icon',['color',26,'name',1,'size',2],[],e,s,gg)
_(hAN,oBN)
_(x7M,hAN)
}
var o8M=_v()
_(o6M,o8M)
if(_oz(z,29,e,s,gg)){o8M.wxVkey=1
var cCN=_mz(z,'auto-goods',['bind:exchange',30,'bind:hide',1,'list',2,'timeDiff',3],[],e,s,gg)
_(o8M,cCN)
}
var oDN=_n('auto-banner')
_(o6M,oDN)
var f9M=_v()
_(o6M,f9M)
if(_oz(z,34,e,s,gg)){f9M.wxVkey=1
var lEN=_v()
_(f9M,lEN)
var aFN=function(eHN,tGN,bIN,gg){
var xKN=_mz(z,'task-item',['bind:get',37,'bind:login',1,'className',2,'itemdata',3],[],eHN,tGN,gg)
_(bIN,xKN)
return bIN
}
lEN.wxXCkey=4
_2z(z,35,aFN,e,s,gg,lEN,'item','index','taskId')
}
var c0M=_v()
_(o6M,c0M)
if(_oz(z,41,e,s,gg)){c0M.wxVkey=1
var oLN=_v()
_(c0M,oLN)
var fMN=function(hON,cNN,oPN,gg){
var oRN=_mz(z,'task-item',['bind:advert',44,'bind:get',1,'bind:login',2,'className',3,'itemdata',4,'pageUnload',5],[],hON,cNN,gg)
_(oPN,oRN)
return oPN
}
oLN.wxXCkey=4
_2z(z,42,fMN,e,s,gg,oLN,'item','index','taskId')
}
x7M.wxXCkey=1
x7M.wxXCkey=3
o8M.wxXCkey=1
o8M.wxXCkey=3
f9M.wxXCkey=1
f9M.wxXCkey=3
c0M.wxXCkey=1
c0M.wxXCkey=3
_(t3M,o6M)
_(oZM,t3M)
l1M.wxXCkey=1
_(r,oZM)
var lSN=_mz(z,'app-guide-add',['bind:close',50,'show',1],[],e,s,gg)
_(r,lSN)
var aTN=_mz(z,'app-user-login',['bind:userinfo',52,'id',1],[],e,s,gg)
_(r,aTN)
var tUN=_n('app-guide-resubscribe')
_rz(z,tUN,'id',54,e,s,gg)
_(r,tUN)
var eVN=_n('van-toast')
_rz(z,eVN,'id',55,e,s,gg)
_(r,eVN)
var oXM=_v()
_(r,oXM)
if(_oz(z,56,e,s,gg)){oXM.wxVkey=1
}
var bWN=_mz(z,'van-popup',['closeable',-1,'round',-1,'bind:close',57,'iconColor',1,'position',2,'show',3],[],e,s,gg)
var oXN=_n('auto-rule')
_(bWN,oXN)
_(r,bWN)
var xYN=_mz(z,'gift-for-success',['bind:advert',61,'bind:close',1,'list',2,'show',3,'successInfo',4,'taskList',5],[],e,s,gg)
_(r,xYN)
var cYM=_v()
_(r,cYM)
if(_oz(z,67,e,s,gg)){cYM.wxVkey=1
var oZN=_mz(z,'exchange-box',['bind:close',68,'bind:refresh',1,'productInfo',2],[],e,s,gg)
_(cYM,oZN)
}
var f1N=_n('app-privacy-setting')
_rz(z,f1N,'id',71,e,s,gg)
_(r,f1N)
oXM.wxXCkey=1
cYM.wxXCkey=1
cYM.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_70";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_70();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/index/index.wxml'] = [$gwx2_XC_70, './activity-package/welfare/index/index.wxml'];else __wxAppCode__['activity-package/welfare/index/index.wxml'] = $gwx2_XC_70( './activity-package/welfare/index/index.wxml' );
	;__wxRoute = "activity-package/welfare/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/index/index.js";define("activity-package/welfare/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../@babel/runtime/helpers/toConsumableArray"),n=k(require("../../miniprogram_npm/@vant/weapp/toast/toast")),s=v(require("../../../service/complex/api.js")),o=k(require("../../../utils/cache/cacheutil.js")),c=k(require("../../../utils/debounce.js")),i=k(require("../../../utils/dayjs.js")),u=(k(require("../../../utils/log.js")),v(require("../../api/api.js"))),l=k(require("../../../config.js")),d=require("../../../service/complex/activity-helper.js"),h=require("../../utils/helper.js"),p=k(require("../../../service/subscribe.js")),f=k(require("../../../utils/util"));function g(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,a=new WeakMap;return(g=function(e){return e?a:t})(e)}function v(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var a=g(t);if(a&&a.has(e))return a.get(e);var r={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var s in e)if("default"!==s&&Object.prototype.hasOwnProperty.call(e,s)){var o=n?Object.getOwnPropertyDescriptor(e,s):null;o&&(o.get||o.set)?Object.defineProperty(r,s,o):r[s]=e[s]}return r.default=e,a&&a.set(e,r),r}function k(e){return e&&e.__esModule?e:{default:e}}var x=null,m=wx.getMenuButtonBoundingClientRect(),w=m.width,y=m.left,T=getApp().globalData,b=T.windowWidth,S=T.statusBarHeight,I=T.navigationBarHeight;JSON.parse('{"title":"领取成功","list":[{"type":"task","numberStr":500,"rewards":"积分奖励"}],"isHaveExchange":false,"exchangeTips":""}');function D(t){if(!t||!t.length)return[];var a=[];return t.map((function(t,r,n){if(a.map((function(e){return e.productId})).indexOf(t.productId)<0){var s=n.filter((function(e){return e.productId===t.productId})).map((function(e){return e.rewardCount}));a.push(e(e({},t),{},{rewardCount:s.reduce((function(e,t){return e+t}))}))}})),a=a.map((function(e){return{type:"product",numberStr:e.rewardCount,rewards:e.productName}}))}function C(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;getApp().AH_STAT.Event.stat("evt","click","auto_reg_first_page_click",{typeid:e})}Page({__shareTask17Back:!1,data:{statusBarHeight:S,navBackgroundChange:"#ffffff",navBackground:"transparent",noticeStyle:"top: ".concat(I,"px;"),shareStyle:"top: ".concat(I,"px; right: ").concat(Math.floor(b-w-y+w/4*3),"px;"),pageScrollStatus:!0,scrollIntoView:"a",activityNoticeShow:!1,activityNoticeMessage:"",isRuleShow:!1,isShareShow:!1,sharesId:"",userIdCode:"",userInfo:"",userScoreTotal:0,userScoreTotalFormat:"",signList:[],exchangeGoodsTimeDiff:0,exchangeGoods:[],newUserTaskShow:!1,newUserTasks:[],everyDayTasks:[],taskList:[],lotteryRemainCount:0,successShow:!1,successInfo:"",exchangeShow:!1,exchangeProductInfo:"",selectedAnchor:"",pageWaitForLogin:!1,guideAddMini:!1},onLoad:function(e){getApp().ah_stat().Page.init(e),this.data.sharesId=e.sharesId||"",this.data.sharesTaskId=e.sharesTaskId||"",this.data.sharesTaskType=e.sharesTaskType||"",this.data.openFrom=e.openFrom||"",this.setData({openFrom:e.openFrom}),this.loadInit()},onShow:function(){var e=this;if(this.__shareTask17Back)return(0,d.completeTaskClick)(this,17),void(this.__shareTask17Back=!1);var t=this.data,a=t.selectedAnchor,r=t.pageWaitForLogin;a&&(this.setData({scrollIntoView:a},(function(){var t=setTimeout((function(){e.setData({scrollIntoView:"a"}),clearTimeout(t)}),300)})),this.data.selectedAnchor=""),r&&(this.loadInit(),this.data.pageWaitForLogin=!1),this.__isLoadedTasks&&(this.getSignListFunc(),this.loadTaskList()),getApp().AH_STAT.Event.stat("evt","pv","auto_reg_first_page_pv",this.options)},onReady:function(){this.createAd()},onShareAppMessage:function(e){var t="https://z.autoimg.cn/miniprogram_service/wxapp/user-activity/share500x400.jpg?t=".concat((0,i.default)().format("YYYYMMDDHHmm")),a="签到做任务，超多礼品等你换",n={openFrom:"task",sendfrom:"wechat"};if("button"===e.from){var s=e.target.dataset.info,o=this.data,c=o.everyDayTasks,u=o.newUserTasks,l=[].concat(r(c),r(u)).filter((function(e){return 21===e.taskType}));l.length&&(n.sharesTaskId=l[0].taskId,n.sharesTaskType=l[0].taskType),a=s.title,n.sharesId=this.data.userIdCode,this.__shareTask17Back=!0}return getApp().globalShareAction({title:a,imageUrl:t,path:"/activity-package/welfare/index/index".concat(f.default.setQueryParam(n))})},onShareTimeline:function(){var e="https://z.autoimg.cn/miniprogram_service/wxapp/share/common/qiandao_timeline.jpg?t=".concat((0,i.default)().format("YYYYMMDDHHmm")),t=f.default.setQueryParam({openFrom:"task",sendfrom:"timeline"});return getApp().globalShareAction({title:"签到做任务，超多礼品等你换",imageUrl:e,query:t})},onUnload:function(){var e=this;x=null,this.setData({pageUnload:!1},(function(){e.setData({pageUnload:!0})}))},bindScroll:function(e){var t=0;try{t=e.detail.scrollTop}catch(e){}t>50?"transparent"===this.data.navBackground&&this.setData({navBackground:this.data.navBackgroundChange}):this.data.navBackground===this.data.navBackgroundChange&&this.setData({navBackground:"transparent"})},closeNoticeBox:(0,c.default)((function(){this.setData({activityNoticeShow:!1})})),ruleShowClick:(0,c.default)((function(){C(2),wx.navigateTo({url:"/activity-package/welfare/rule-detail/index?title=签到规则"})})),ruleCloseClick:(0,c.default)((function(){this.setData({pageScrollStatus:!0,isRuleShow:!1})})),closeGuideAddMini:(0,c.default)((function(){this.guideTimer&&clearTimeout(this.guideTimer),function(){wx.checkIsAddedToMyMiniProgram?wx.checkIsAddedToMyMiniProgram({success:function(e){var t=e.added,a=e.errMsg;if(t)try{(0,d.completeTaskClick)(this,2)}catch(e){console.log(e)}else console.log("wx.checkIsAddedToMyMiniProgram err",a)}}):(0,d.completeTaskClick)(this,2)}(),this.setData({guideAddMini:!1})}),300),shareShowClick:(0,c.default)((function(){C(1);var e="https://z.autoimg.cn/miniprogram_service/wxapp/user-activity/share_poster.jpg?t=".concat((0,i.default)().format("YYYYMMDDHHmm"));wx.previewImage({urls:[e]})})),hideAutoGoods:function(){this.setData({exchangeGoods:[]})},showExchangeBox:(0,c.default)((function(e){var t=e.detail.exchangeProductInfo;this.setData({exchangeShow:!0,exchangeProductInfo:t})}),300),closeExchange:(0,c.default)((function(){this.setData({exchangeShow:!1,exchangeProductInfo:""})}),300),moreExchange:(0,c.default)((function(e){wx.navigateTo({url:"/activity-package/welfare/store/index"}),C(e.currentTarget.dataset.typeid||6)}),300),signBtnClick:(0,c.default)((function(e){var t=e.detail;getApp().AH_STAT.Event.stat("evt","click","auto_reg_first_page_click",{typeid:3}),1!==t?this.callLoginPopupClick():this.setData({scrollIntoView:"section-task"})}),300),getTaskSuccessGift:(0,c.default)((function(e){var t=e.detail.successInfo;this.setData({successShow:!0,successInfo:t})}),300),callLoginPopupClick:(0,c.default)((function(e){this.selectComponent("#loginBox").getUserInfo()}),300),userInfoClick:(0,c.default)((function(e){this.loadInit()}),300),loadInit:function(){var e=this;return a(t().mark((function a(){var r;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,(0,d.asyncUserScoreTotal)();case 3:t.next=7;break;case 5:t.prev=5,t.t0=t.catch(0);case 7:return t.prev=7,t.next=10,e.getSignListFunc();case 10:t.next=14;break;case 12:t.prev=12,t.t1=t.catch(7);case 14:return t.prev=14,t.next=17,e.loadScoreForGift();case 17:t.next=21;break;case 19:t.prev=19,t.t2=t.catch(14);case 21:return t.prev=21,t.next=24,e.loadInitLayer();case 24:t.next=28;break;case 26:t.prev=26,t.t3=t.catch(21);case 28:return t.prev=28,t.next=31,e.loadTaskList();case 31:t.next=35;break;case 33:t.prev=33,t.t4=t.catch(28);case 35:try{(r=e.selectComponent("#autokaka"))&&r.getUserData()}catch(e){}e.data.activityNoticeMessage||s.activityNotice().then((function(t){e.setData({activityNoticeMessage:t.result,activityNoticeShow:!0})}));case 37:case"end":return t.stop()}}),a,null,[[0,5],[7,12],[14,19],[21,26],[28,33]])})))()},updatePageBase:function(){var e=this;return a(t().mark((function a(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,d.asyncUserScoreTotal)();case 2:return t.next=4,e.loadScoreForGift();case 4:case"end":return t.stop()}}),a)})))()},getSignListFunc:function(){var e=this;return a(t().mark((function a(){var r;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,s.getSignList();case 3:r=t.sent,e.data.signList=r.result,e.setData({signList:r.result}),t.next=12;break;case 8:t.prev=8,t.t0=t.catch(0),console.error("签到列表",t.t0),t.t0&&9e3===t.t0.returncode&&(0,n.default)({message:t.t0.message,mask:!0,forbidClick:!0,duration:0});case 12:case"end":return t.stop()}}),a,null,[[0,8]])})))()},loadScoreForGift:function(){var r=this;return a(t().mark((function a(){var n,o,c,u,l,p;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=r.data.userScoreTotal,o=(0,h.isLogin)(),t.prev=2,t.next=5,s.getGoodsList({product_type:1});case 5:if((c=t.sent).result){t.next=8;break}throw c;case 8:u=c.result,l=u.endTime,p=u.list,r.setData({exchangeGoodsTimeDiff:(0,i.default)(l).diff((0,i.default)(),"millisecond"),exchangeGoods:(p||[]).map((function(t){return e(e({},t),{},{integralCountFormat:(0,d.handleExchangeScoreFormat)(t.integralCount),isNotEnough:o&&t.integralCount>n})}))}),t.next=16;break;case 12:t.prev=12,t.t0=t.catch(2),console.log("积分换好礼",t.t0),r.setData({exchangeGoodsTimeDiff:0,exchangeGoods:[]});case 16:case"end":return t.stop()}}),a,null,[[2,12]])})))()},loadTaskList:function(){var e=arguments,n=this;return a(t().mark((function a(){var o,c,i,l,p,f,g,v,k,x,m,w,y;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.length>0&&void 0!==e[0]?e[0]:""){t.next=4;break}return t.next=4,(0,d.asyncTaskList)();case 4:return n.__isLoadedTasks=!0,t.next=7,(0,h.getUserInfo)();case 7:if(!(o=t.sent)||!o.userid){t.next=43;break}return t.prev=9,t.next=12,s.receiveAllTaskPrize();case 12:if((c=t.sent).result){t.next=15;break}throw c;case 15:return t.next=17,(0,d.asyncTaskList)();case 17:i=!1,l="",p=c.result,f=p.products,g=p.integral,v=p.preExchange,k=p.nextExchange,x=p.totalIntegral,(0,d.asyncUserScoreTotal)(x),v&&v.product?(i=!0,l="您的积分已经可以兑换".concat(v.product.productName)):k&&k.product&&(l="还差".concat((0,d.handleExchangeScoreFormat)(k.integralCount-x),"积分即可兑换").concat(k.product.productName)),m=[],g&&m.push({type:"task",numberStr:g,rewards:"积分奖励"}),w=D(f),m=[].concat(r(m),r(w)),n.setData({successShow:!0,successInfo:{title:"领取成功",list:m,isHaveExchange:i,exchangeTips:l}}),t.next=31;break;case 28:t.prev=28,t.t0=t.catch(9),console.error(t.t0);case 31:return t.prev=31,t.next=34,u.getusercardcount({auth:o.session});case 34:if(!(y=t.sent).returncode){t.next=37;break}throw y;case 37:n.setData({lotteryRemainCount:y.result}),t.next=43;break;case 40:t.prev=40,t.t1=t.catch(31),n.setData({lotteryRemainCount:0});case 43:n.options.anchor&&"a"===n.data.scrollIntoView&&o&&o.userid&&n.setData({scrollIntoView:n.options.anchor},(function(){setTimeout((function(){n.setData({scrollIntoView:"b"})}),500)}));case 44:case"end":return t.stop()}}),a,null,[[9,28],[31,40]])})))()},loadInitLayer:function(){var e=arguments,n=this;return a(t().mark((function a(){var c,i,u,p,f,g,v,k,x,m,w,y,T,b,S,I,C,_,A,M,L,F,U,G,B,N,P,j,E,q,Y,H,R;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return c=e.length>0&&void 0!==e[0]?e[0]:"",e.length>1&&void 0!==e[1]?e[1]:0,t.next=4,(0,h.getUserInfo)();case 4:if(i=t.sent,n.setData({userInfo:i}),i.userid){t.next=9;break}return console.log("未登录不可以签到 == 不自动唤起登录"),t.abrupt("return");case 9:return t.prev=9,t.next=12,s.getUserIdCode();case 12:u=t.sent,n.data.userIdCode=u.result,t.next=18;break;case 16:t.prev=16,t.t0=t.catch(9);case 18:return t.prev=18,t.next=21,(0,d.completeTaskClick)(0,3);case 21:t.next=25;break;case 23:t.prev=23,t.t1=t.catch(18);case 25:return p=n.data,f=p.signList,g=p.openFrom,v=p.sharesId,k=p.sharesTaskId,x=p.sharesTaskType,m=[],w=[],y=[],T=0,b=!1,S="",t.prev=27,t.next=30,o.default.get(o.default.ActivityNewUserPacket);case 30:if(w=t.sent){t.next=33;break}throw res;case 33:t.next=63;break;case 35:if(t.prev=35,t.t2=t.catch(27),(0,d.hasReceivedFunc)()){t.next=62;break}return t.next=40,(0,d.getNewUserGiftFunc)();case 40:if((0,d.hasReceivedFunc)()){t.next=59;break}return t.prev=41,t.next=44,s.receiveNewGift();case 44:if(I=t.sent,C=I.result,_=C.hasReceived,A=C.products,(0,d.updateReceivedFunc)(_),!(_&&A&&A.length>0)){t.next=51;break}w=A.map((function(e){return{numberStr:e.ext1,rewards:e.ext2,type:"new"}})),t.next=52;break;case 51:throw I;case 52:t.next=57;break;case 54:t.prev=54,t.t3=t.catch(41),t.t3&&-2===t.t3.returncode&&wx.showToast({icon:"none",title:"您已领取过新手礼包，不可重复领取哦",duration:1e3});case 57:t.next=60;break;case 59:"newpop"===g&&wx.showToast({icon:"none",title:"您已领取过新手礼包，不可重复领取哦",duration:1e3});case 60:t.next=63;break;case 62:console.log("第一次判断：已经领取过了");case 63:if(M=f.filter((function(e){return e.today}))[0],(L={}).day=M.whichDay,c&&(L.signinday=c),t.prev=67,F=null,"task"!==g||!v){t.next=79;break}return L.invitationCode=v,L.taskId=k,L.task_type=x,t.next=75,s.signShareClick(L);case 75:F=t.sent,n.data.sharesId="",t.next=83;break;case 79:if(0!==M.status){t.next=83;break}return t.next=82,s.signClick(L);case 82:F=t.sent;case 83:if("addnewuser"===g&&v){try{s.addNewUserUsing({invitationcode:v,appversion:l.default.statAppVersion,open_id:getApp().globalData.openid})}catch(e){console.error(e)}n.data.sharesId=""}if(F&&!F.returncode&&F.result){t.next=86;break}throw F;case 86:if(console.log("签到成功",F.result),U=F.result,G=U.receiveTaskReward,B=U.signInGiftList,N=U.preExchange,P=U.nextExchange,0===G.returncode&&G.result&&((0,d.asyncUserScoreTotal)(G.result.totalIntegral),j=G.result,E=j.products,q=j.integral,y=[{type:"task",numberStr:q,rewards:"积分奖励"}],Y=D(E),y=[].concat(r(y),r(Y))),m=B.map((function(e){return!T&&e.activityId&&(T=e.activityId),{type:7===e.whichDay&&e.activityId?"gift":e.addedGoods?"new":"sign",numberStr:e.integral||e.addedGoods,rewards:e.productName}})),!N||!N.product){t.next=95;break}b=!0,S="您的积分已经可以兑换".concat(N.product.productName),t.next=100;break;case 95:if(!P||!P.product){t.next=100;break}return t.next=98,(0,d.asyncUserScoreTotal)();case 98:H=(0,d.getCurrentUserScore)(),S="还差".concat((0,d.handleExchangeScoreFormat)(P.integralCount-H),"积分即可兑换").concat(P.product.productName);case 100:t.next=106;break;case 102:t.prev=102,t.t4=t.catch(67),console.error("签到动作",t.t4),t.t4&&t.t4.returncode&&t.t4.message&&wx.showToast({icon:"none",title:t.t4.message});case 106:[w.length,m.length,y.length].filter((function(e){return e})).length&&(R="签到成功",(w.length||m.length&&"new"===m[0].type||y.length)&&(R="领取成功"),n.setData({successShow:!0,successInfo:{title:R,list:[].concat(r(w),r(m),r(y)),isNewUserGift:w.length>0,isHaveExchange:b,exchangeTips:S,activityId:T}}),n.loadInit(),o.default.remove(o.default.ActivityNewUserPacket));case 107:case"end":return t.stop()}}),a,null,[[9,16],[18,23],[27,35],[41,54],[67,102]])})))()},setSuccessHide:function(){this.setData({successShow:!1,successInfo:""}),this.loadScoreForGift()},finishSubscribeTask:function(){if((0,d.checkSubscribeTaskStatus)())console.log("订阅任务已完成");else{p.default.subscribeClick("MM_exlc0k3LiY5JCagYzDwJEgRM6wq6220dW8-SIy-Q",(function(){p.default.action(19,0,-1).then((function(){(0,d.completeTaskClick)(0,8)}))}),!1,(function(){o.default.put(o.default.ActivityGuideSubscribe,{dateFormat:(0,i.default)().format("YYYY-MM-DD")},-1)}))}},createAd:function(){var e=this;wx.createRewardedVideoAd&&((x=wx.createRewardedVideoAd({adUnitId:"adunit-8d05e9419418340e",multiton:!0})).onError((function(e){console.log("ad err",e)})),x.onClose((function(t){console.log("关闭广告",t),t&&t.isEnded&&(0,d.completeTaskClick)(e,20)})))},openAdvert:function(){x&&x.show().catch((function(e){console.log("激励视频 err---\x3e",e),x.load().then((function(){return x.show()})).catch((function(e){console.log("激励视频 广告显示失败",e),wx.showToast({title:"推荐视频正在准备中，请再试一次",icon:"none"})}))}))}});
},{isPage:true,isComponent:true,currentFile:'activity-package/welfare/index/index.js'});require("activity-package/welfare/index/index.js");$gwx2_XC_71=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_71 || [];
function gz$gwx2_XC_71_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_71_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_71_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_71_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'navBackground']])
Z([3,'#FFFFFF'])
Z(z[0])
Z([3,'white'])
Z([3,'我的兑换'])
Z([3,'transparent'])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'page__content'])
Z([[2,'&&'],[[7],[3,'pageEnd']],[[2,'==='],[[6],[[7],[3,'pageList']],[3,'length']],[1,0]]])
Z([[7],[3,'pageList']])
Z([3,'index'])
Z([[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'product']],[3,'productType']],[1,1]])
Z([[7],[3,'item']])
Z([[2,'!=='],[[6],[[6],[[7],[3,'item']],[3,'product']],[3,'productType']],[1,1]])
Z(z[15])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_71_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_71_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_71=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_71=true;
var x=['./activity-package/welfare/my-order/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_71_1()
var h3N=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'iconTheme',3,'title',4],[],e,s,gg)
_(r,h3N)
var o4N=_mz(z,'page-loading',['background',6,'bind:reload',1,'networkAwait',2,'networkFailed',3],[],e,s,gg)
_(r,o4N)
var c5N=_n('view')
_rz(z,c5N,'class',10,e,s,gg)
var o6N=_v()
_(c5N,o6N)
if(_oz(z,11,e,s,gg)){o6N.wxVkey=1
var l7N=_n('list-nodata')
_(o6N,l7N)
}
var a8N=_v()
_(c5N,a8N)
var t9N=function(bAO,e0N,oBO,gg){
var oDO=_v()
_(oBO,oDO)
if(_oz(z,14,bAO,e0N,gg)){oDO.wxVkey=1
var cFO=_n('order-goods')
_rz(z,cFO,'itemdata',15,bAO,e0N,gg)
_(oDO,cFO)
}
var fEO=_v()
_(oBO,fEO)
if(_oz(z,16,bAO,e0N,gg)){fEO.wxVkey=1
var hGO=_n('coupon-goods')
_rz(z,hGO,'itemdata',17,bAO,e0N,gg)
_(fEO,hGO)
}
oDO.wxXCkey=1
oDO.wxXCkey=3
fEO.wxXCkey=1
fEO.wxXCkey=3
return oBO
}
a8N.wxXCkey=4
_2z(z,12,t9N,e,s,gg,a8N,'item','index','index')
o6N.wxXCkey=1
o6N.wxXCkey=3
_(r,c5N)
var oHO=_n('app-privacy-setting')
_rz(z,oHO,'id',18,e,s,gg)
_(r,oHO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_71";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_71();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/my-order/index.wxml'] = [$gwx2_XC_71, './activity-package/welfare/my-order/index.wxml'];else __wxAppCode__['activity-package/welfare/my-order/index.wxml'] = $gwx2_XC_71( './activity-package/welfare/my-order/index.wxml' );
	;__wxRoute = "activity-package/welfare/my-order/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/my-order/index.js";define("activity-package/welfare/my-order/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var a=s(t);if(a&&a.has(e))return a.get(e);var n={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var o=r?Object.getOwnPropertyDescriptor(e,i):null;o&&(o.get||o.set)?Object.defineProperty(n,i,o):n[i]=e[i]}n.default=e,a&&a.set(e,n);return n}(require("../../../service/complex/api.js")),r=o(require("../../../utils/debounce.js")),i=o(require("../../../utils/dayjs.js"));function o(e){return e&&e.__esModule?e:{default:e}}function s(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,a=new WeakMap;return(s=function(e){return e?a:t})(e)}var u=getApp().globalData.navigationBarHeight;Page({data:{networkAwait:!0,networkFailed:!1,navBackgroundChange:"#FF3C3C",navBackground:"transparent",pageStyle:"padding-top: ".concat(u,"px;"),switchCurrent:1,pageId:0,pageList:[],pageLoading:!1,pageEnd:!1},onLoad:function(e){var t=this;getApp().AH_STAT.Event.stat("evt","pv","auto_inte_mall_consed_pv"),this.setData({switchCurrent:e.tabIndex?parseInt(e.tabIndex):1},(function(){t.getBaseData()}))},onReachBottom:function(){this.getBaseData(1)},onPageScroll:function(e){e.scrollTop>50?"transparent"===this.data.navBackground&&this.setData({navBackground:this.data.navBackgroundChange}):this.data.navBackground===this.data.navBackgroundChange&&this.setData({navBackground:"transparent"})},switchChange:(0,r.default)((function(e){var t=this,a=e.currentTarget.dataset.index,n=this.data.switchCurrent;parseInt(a)!==n&&this.setData({switchCurrent:parseInt(a),pageEnd:!1,pageList:[]},(function(){getApp().AH_STAT.Event.stat("evt","click","auto_inte_mall_consed_tab_click",{typeid:a}),t.getBaseData(-1)}))})),getBaseData:function(){var r=arguments,o=this;return a(e().mark((function a(){var s,u,c,p,d,g,l,f,h,v,b,k;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(s=r.length>0&&void 0!==r[0]?r[0]:0,u=o.data,c=u.switchCurrent,p=u.pageId,d=u.pageList,g=u.pageLoading,l=u.pageEnd,s<=0&&(p=0,d=[],g=!1,l=!1),!g&&!l){e.next=5;break}return e.abrupt("return",!1);case 5:return o.setData({pageLoading:!0}),e.prev=6,e.next=9,n.getMyOrder({product_type:c,page_id:p,take_count:10});case 9:f=e.sent,h=f.result,v=h.items,b=h.hasMore,k=(0,i.default)(),v.forEach((function(e){e.coupon&&(e.couponIsEnd=(0,i.default)(e.coupon.endTime).isBefore(k))})),o.setData({pageList:[].concat(t(d),t(v)),pageId:f.result.pageId,pageEnd:!b,pageLoading:!1}),e.next=20;break;case 16:e.prev=16,e.t0=e.catch(6),console.error("兑换列表",e.t0),o.setData({pageList:s<=0?[]:d,pageEnd:!0});case 20:return e.prev=20,o.setData({networkAwait:!1}),e.finish(20);case 23:case"end":return e.stop()}}),a,null,[[6,16,20,23]])})))()}});
},{isPage:true,isComponent:true,currentFile:'activity-package/welfare/my-order/index.js'});require("activity-package/welfare/my-order/index.js");$gwx2_XC_72=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_72 || [];
function gz$gwx2_XC_72_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_72_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_72_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_72_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'navBackground']])
Z([3,'#FFFFFF'])
Z(z[0])
Z([3,'white'])
Z([3,'积分记录'])
Z([3,'transparent'])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'page-wrap'])
Z([3,'toMyExchange'])
Z([3,'page__arrow'])
Z(z[2])
Z([3,'arrow'])
Z([3,'12'])
Z([3,'page__content'])
Z([[2,'&&'],[[7],[3,'pageEnd']],[[2,'==='],[[6],[[7],[3,'pageGroupList']],[3,'length']],[1,0]]])
Z([[7],[3,'pageGroupList']])
Z([3,'index'])
Z([3,'idx'])
Z([3,'ele'])
Z([[6],[[7],[3,'item']],[3,'list']])
Z(z[20])
Z([[6],[[7],[3,'ele']],[3,'isLimit']])
Z([3,'van-toast'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_72_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_72_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_72=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_72=true;
var x=['./activity-package/welfare/my-record/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_72_1()
var oJO=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'iconTheme',3,'title',4],[],e,s,gg)
_(r,oJO)
var lKO=_mz(z,'page-loading',['background',6,'bind:reload',1,'networkAwait',2,'networkFailed',3],[],e,s,gg)
_(r,lKO)
var aLO=_n('view')
_rz(z,aLO,'class',10,e,s,gg)
var tMO=_mz(z,'view',['bindtap',11,'class',1],[],e,s,gg)
var eNO=_mz(z,'vant-icon',['color',13,'name',1,'size',2],[],e,s,gg)
_(tMO,eNO)
_(aLO,tMO)
var bOO=_n('view')
_rz(z,bOO,'class',16,e,s,gg)
var oPO=_v()
_(bOO,oPO)
if(_oz(z,17,e,s,gg)){oPO.wxVkey=1
var xQO=_n('list-nodata')
_(oPO,xQO)
}
var oRO=_v()
_(bOO,oRO)
var fSO=function(hUO,cTO,oVO,gg){
var oXO=_v()
_(oVO,oXO)
var lYO=function(t1O,aZO,e2O,gg){
var o4O=_v()
_(e2O,o4O)
if(_oz(z,24,t1O,aZO,gg)){o4O.wxVkey=1
}
o4O.wxXCkey=1
return e2O
}
oXO.wxXCkey=2
_2z(z,22,lYO,hUO,cTO,gg,oXO,'ele','idx','idx')
return oVO
}
oRO.wxXCkey=2
_2z(z,18,fSO,e,s,gg,oRO,'item','index','index')
oPO.wxXCkey=1
oPO.wxXCkey=3
_(aLO,bOO)
_(r,aLO)
var x5O=_n('van-toast')
_rz(z,x5O,'id',25,e,s,gg)
_(r,x5O)
var o6O=_n('app-privacy-setting')
_rz(z,o6O,'id',26,e,s,gg)
_(r,o6O)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_72";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_72();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/my-record/index.wxml'] = [$gwx2_XC_72, './activity-package/welfare/my-record/index.wxml'];else __wxAppCode__['activity-package/welfare/my-record/index.wxml'] = $gwx2_XC_72( './activity-package/welfare/my-record/index.wxml' );
	;__wxRoute = "activity-package/welfare/my-record/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/my-record/index.js";define("activity-package/welfare/my-record/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/toConsumableArray"),e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=c(require("../../miniprogram_npm/@vant/weapp/toast/toast")),n=function(t,e){if(!e&&t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var a=s(e);if(a&&a.has(t))return a.get(t);var r={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in t)if("default"!==i&&Object.prototype.hasOwnProperty.call(t,i)){var o=n?Object.getOwnPropertyDescriptor(t,i):null;o&&(o.get||o.set)?Object.defineProperty(r,i,o):r[i]=t[i]}r.default=t,a&&a.set(t,r);return r}(require("../../../service/complex/api.js")),i=c(require("../../../utils/debounce.js")),o=c(require("../../../utils/dayjs.js")),u=require("../../../service/complex/activity-helper.js");function s(t){if("function"!=typeof WeakMap)return null;var e=new WeakMap,a=new WeakMap;return(s=function(t){return t?a:e})(t)}function c(t){return t&&t.__esModule?t:{default:t}}var p=getApp().globalData.navigationBarHeight;function d(e){var a=[];return t(new Set(e.map((function(t){return t.monthStr})))).map((function(t){a.push({monthStr:t,list:e.filter((function(e){return e.monthStr===t}))})})),a}function g(t,e){return t.map((function(t){var e=function(t){var e=t.indexOf("T"),a=(t.indexOf("Z"),t.substr(0,e)),r=t.substr(e+1,8),n=a+" "+r;n=n.replace(/-/g,"/");var i=28800+(i=(i=(i=new Date(Date.parse(n))).getTime())/1e3);return 1e3*i}(t.createdSTime),a="".concat((0,o.default)(e).format("M"),"月");return(0,o.default)().isSame((0,o.default)(e),"month")&&(a="本月"),{monthStr:a,title:t.logNote,timer:(0,o.default)(e).format("YYYY-MM-DD HH:mm:ss"),detail:"".concat(t.integralCount>0?"+":"").concat(t.integralCount),isLimit:t.integralCount>0&&3===t.status}}))}Page({data:{networkAwait:!0,networkFailed:!1,navBackgroundChange:"#FF3C3C",navBackground:"transparent",pageStyle:"padding-top: ".concat(p,"px;"),userScoreTotal:0,userScoreTotalFormat:"",switchCurrent:1,pageId:0,pageList:[],pageGroupList:[],pageLoading:!1,pageEnd:!1},onLoad:function(t){getApp().AH_STAT.Event.stat("evt","pv","auto_inte_details_page_pv"),this.getBaseData()},onReachBottom:function(){this.getRecordList(1)},onPageScroll:function(t){t.scrollTop>50?"transparent"===this.data.navBackground&&this.setData({navBackground:this.data.navBackgroundChange}):this.data.navBackground===this.data.navBackgroundChange&&this.setData({navBackground:"transparent"})},switchChange:(0,i.default)((function(t){var e=this,a=t.currentTarget.dataset.index,r=this.data.switchCurrent;parseInt(a)!==r&&this.setData({switchCurrent:parseInt(a)},(function(){getApp().AH_STAT.Event.stat("evt","click","auto_inte_details_module_click",{typeid:a}),e.getRecordList(-1)}))})),toMyExchange:(0,i.default)((function(){wx.navigateTo({url:"/activity-package/welfare/my-order/index"}),getApp().AH_STAT.Event.stat("evt","click","auto_inte_details_module_click",{typeid:0})}),300),getBaseData:function(){var t=this;return a(e().mark((function a(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getUserData();case 2:return e.next=4,t.getRecordList();case 4:case"end":return e.stop()}}),a)})))()},getUserData:function(){return a(e().mark((function t(){return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:(0,u.asyncUserScoreTotal)();case 1:case"end":return t.stop()}}),t)})))()},getRecordList:function(){var i=arguments,o=this;return a(e().mark((function a(){var u,s,c,p,l,f,v,h,m,k,w,_,b,y;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(u=i.length>0&&void 0!==i[0]?i[0]:0,s=o.data,c=s.switchCurrent,p=s.pageId,l=s.pageList,f=s.pageLoading,v=s.pageEnd,u<=0&&(p=0,l=[],f=!1,v=!1),!f&&!v){e.next=5;break}return e.abrupt("return",!1);case 5:return o.setData({pageLoading:!0}),e.prev=6,e.next=9,n.getScoreRecord({log_type:c,page_id:p,take_count:10});case 9:h=e.sent,m=h.result,k=m.items,w=m.totalCount,_=g(k,c),b=[].concat(t(l),t(_)),y=d(b),o.setData({pageList:b,pageGroupList:y,pageId:h.result.pageId,pageEnd:b.length===w,pageLoading:!1}),e.next=20;break;case 17:e.prev=17,e.t0=e.catch(6),e.t0&&9e3===e.t0.returncode&&(o.setData({pageEnd:!0}),(0,r.default)({message:e.t0.message,mask:!0,forbidClick:!0,duration:0}));case 20:return e.prev=20,o.setData({networkAwait:!1}),e.finish(20);case 23:case"end":return e.stop()}}),a,null,[[6,17,20,23]])})))()}});
},{isPage:true,isComponent:true,currentFile:'activity-package/welfare/my-record/index.js'});require("activity-package/welfare/my-record/index.js");$gwx2_XC_73=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_73 || [];
function gz$gwx2_XC_73_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_73_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_73_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_73_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'#FFFFFF'])
Z(z[0])
Z([[7],[3,'ruleTitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_73_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_73_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_73=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_73=true;
var x=['./activity-package/welfare/rule-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_73_1()
var c8O=_mz(z,'app-navigation',['back',0,'background',1,'home',1,'title',2],[],e,s,gg)
_(r,c8O)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_73";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_73();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/rule-detail/index.wxml'] = [$gwx2_XC_73, './activity-package/welfare/rule-detail/index.wxml'];else __wxAppCode__['activity-package/welfare/rule-detail/index.wxml'] = $gwx2_XC_73( './activity-package/welfare/rule-detail/index.wxml' );
	;__wxRoute = "activity-package/welfare/rule-detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/rule-detail/index.js";define("activity-package/welfare/rule-detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{rules:{"提现规则":[{title:"一、悬赏奖励规则",contents:["1、我们的生活之所以越来越好，社会之所以能发展到现在，其实靠的就是很多人的创新意识、创新精神。科技的发展需要创新，设计的发展同样也需要创新。有句话说的好，生活的向往在于脱离一成不变，设计的未来始于打破千篇一律。","2、好在第七代伊兰特显然探索出了一条创新的道路。在“Sensuous Sportiness(感性运动)”设计理念的基础上，运用了“Parametric Dynamics（参数动力学）”","3、这种只要一眼便可辨别身份的创新设计，充分展现了设计团队无限的想象力"]}],"签到规则":[{title:"",contents:["1、该积分仅限汽车之家小程序内获取与使用；","2、每日可通过签到或任务获得相应积分奖励；","3、签到超过7日或7日内断签将重新计算签到周期；","4、积分可在小程序内兑换精美奖品 ，奖品图片仅供参考，以收到实物为准；","5、兑换成功的实物奖品将在约60个工作日内发货，新疆西藏港澳台地图及境外不发货。请确保填写正确的收货地址和联系人，一旦提交将无法进行更改，如因用户个人原因填写错误的地址和联系方式导致无法正常发货收货，汽车之家将不会进行补发。实物奖品若无质量问题，不支持退换货；如遇奖品缺货，汽车之家有权为兑换人更换同等价值的其他奖品；","6、虚拟奖品直接计入到汽车之家小程序账户中 ，优惠券及实物奖品均可在我的兑换中查看；","7、1-6月获取的积分将于当年12月31日24点清零，7-12月获取的积分将于次年6月30日24点清零；","8、凡以不正当手段获取积分或奖品 (包括但不限于作弊扰乱系统，实施网络攻击等) 参与本活动的用户，汽车之家有权终止其参与活动，取消获奖资格；","9、每人每日仅能兑换一次实物奖品，且每个实物奖品最多只能兑换3次。","10、如有任何疑问，请扫描下方二维码关注汽车之家服务号，留言反馈。",{type:"img",url:"https://z.autoimg.cn/miniprogram_service/wxapp/user-activity/sign-v3/qrcode.jpg"}]}]}},onLoad:function(t){var n=t.title;this.setData({ruleTitle:n})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},clickImg:function(t){var n=t.currentTarget.dataset.url;wx.previewImage({urls:[n]})}});
},{isPage:true,isComponent:true,currentFile:'activity-package/welfare/rule-detail/index.js'});require("activity-package/welfare/rule-detail/index.js");$gwx2_XC_74=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_74 || [];
function gz$gwx2_XC_74_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_74_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_74_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_74_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'navBackground']])
Z([3,'#FFFFFF'])
Z(z[0])
Z([3,'积分商城'])
Z([3,'page-main'])
Z([[7],[3,'pageStyle']])
Z([3,'toRecordPage'])
Z([3,'userbill'])
Z(z[2])
Z([3,'arrow'])
Z([3,'12'])
Z([[2,'!'],[[7],[3,'hasReceived']]])
Z([[2,'>'],[[6],[[7],[3,'scoreForGoods']],[3,'length']],[1,0]])
Z([3,'panel panel--box'])
Z([[7],[3,'scoreForNextSubscribeLoad']])
Z([[7],[3,'scoreForGoods']])
Z([3,'productId'])
Z([[2,'<'],[[7],[3,'index']],[[2,'?:'],[[7],[3,'scoreForGoodsShowMore']],[1,9],[1,3]]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'scoreForGoods']],[3,'length']],[1,3]],[[2,'!'],[[7],[3,'scoreForGoodsShowMore']]]])
Z([3,'showMoreClick'])
Z([3,'panel__goods__more'])
Z([3,'#3C78FF'])
Z([3,'arrow-down'])
Z(z[11])
Z([[2,'||'],[[2,'>'],[[6],[[7],[3,'scoreForCurrentProducts']],[3,'length']],[1,0]],[[2,'>'],[[6],[[7],[3,'scoreForNextProducts']],[3,'length']],[1,0]]])
Z(z[14])
Z(z[15])
Z([[2,'>'],[[6],[[7],[3,'scoreForCurrentProducts']],[3,'length']],[1,0]])
Z([3,'switchTabClick'])
Z([3,'panel__switch__option'])
Z([3,'0'])
Z([[2,'==='],[[7],[3,'switchTabCurrent']],[1,0]])
Z([3,'timrDiffChange'])
Z([3,'DD:HH:mm:ss'])
Z([[7],[3,'scoreForCurrentTimeDiff']])
Z(z[32])
Z([[7],[3,'scoreForCurrentProducts']])
Z([3,'exchangeId'])
Z([[7],[3,'item']])
Z([[2,'==='],[[7],[3,'switchTabCurrent']],[1,1]])
Z([3,'panel__gifts'])
Z([[2,'&&'],[[7],[3,'scoreForNextProductsLoadEnd']],[[2,'==='],[[6],[[7],[3,'scoreForNextProducts']],[3,'length']],[1,0]]])
Z([3,'敬请期待'])
Z([[7],[3,'scoreForNextProducts']])
Z(z[38])
Z([3,'subscribeClick'])
Z([[2,'!'],[[2,'!'],[[7],[3,'scoreForNextIsSubscribe']]]])
Z(z[39])
Z([3,'userInfoClick'])
Z([3,'loginBox'])
Z([3,'appGuideResubscribe'])
Z([3,'van-toast'])
Z([[7],[3,'successShow']])
Z([3,'successHideClick'])
Z(z[53])
Z([[7],[3,'successInfo']])
Z([3,'showNewUserClick'])
Z([3,'store'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_74_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_74_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_74=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_74=true;
var x=['./activity-package/welfare/store/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_74_1()
var cAP=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'title',3],[],e,s,gg)
_(r,cAP)
var oBP=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var eFP=_n('store-notice')
_(oBP,eFP)
var bGP=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
var oHP=_mz(z,'vant-icon',['color',9,'name',1,'size',2],[],e,s,gg)
_(bGP,oHP)
_(oBP,bGP)
var lCP=_v()
_(oBP,lCP)
if(_oz(z,12,e,s,gg)){lCP.wxVkey=1
}
var aDP=_v()
_(oBP,aDP)
if(_oz(z,13,e,s,gg)){aDP.wxVkey=1
var xIP=_n('view')
_rz(z,xIP,'class',14,e,s,gg)
var oJP=_v()
_(xIP,oJP)
if(_oz(z,15,e,s,gg)){oJP.wxVkey=1
}
var cLP=_v()
_(xIP,cLP)
var hMP=function(cOP,oNP,oPP,gg){
var aRP=_v()
_(oPP,aRP)
if(_oz(z,18,cOP,oNP,gg)){aRP.wxVkey=1
}
aRP.wxXCkey=1
return oPP
}
cLP.wxXCkey=2
_2z(z,16,hMP,e,s,gg,cLP,'item','index','productId')
var fKP=_v()
_(xIP,fKP)
if(_oz(z,19,e,s,gg)){fKP.wxVkey=1
var tSP=_mz(z,'view',['bindtap',20,'class',1],[],e,s,gg)
var eTP=_mz(z,'vant-icon',['color',22,'name',1,'size',2],[],e,s,gg)
_(tSP,eTP)
_(fKP,tSP)
}
oJP.wxXCkey=1
fKP.wxXCkey=1
fKP.wxXCkey=3
_(aDP,xIP)
}
var tEP=_v()
_(oBP,tEP)
if(_oz(z,25,e,s,gg)){tEP.wxVkey=1
var bUP=_n('view')
_rz(z,bUP,'class',26,e,s,gg)
var oVP=_v()
_(bUP,oVP)
if(_oz(z,27,e,s,gg)){oVP.wxVkey=1
}
var xWP=_v()
_(bUP,xWP)
if(_oz(z,28,e,s,gg)){xWP.wxVkey=1
var cZP=_mz(z,'view',['bindtap',29,'class',1,'data-index',2],[],e,s,gg)
var h1P=_v()
_(cZP,h1P)
if(_oz(z,32,e,s,gg)){h1P.wxVkey=1
var o2P=_mz(z,'van-count-down',['useSlot',-1,'bind:change',33,'format',1,'time',2],[],e,s,gg)
_(h1P,o2P)
}
h1P.wxXCkey=1
h1P.wxXCkey=3
_(xWP,cZP)
}
var oXP=_v()
_(bUP,oXP)
if(_oz(z,36,e,s,gg)){oXP.wxVkey=1
var c3P=_v()
_(oXP,c3P)
var o4P=function(a6P,l5P,t7P,gg){
var b9P=_n('store-goods')
_rz(z,b9P,'itemdata',39,a6P,l5P,gg)
_(t7P,b9P)
return t7P
}
c3P.wxXCkey=4
_2z(z,37,o4P,e,s,gg,c3P,'item','index','exchangeId')
}
var fYP=_v()
_(bUP,fYP)
if(_oz(z,40,e,s,gg)){fYP.wxVkey=1
var o0P=_n('view')
_rz(z,o0P,'class',41,e,s,gg)
var xAQ=_v()
_(o0P,xAQ)
if(_oz(z,42,e,s,gg)){xAQ.wxVkey=1
var oBQ=_n('list-nodata')
_rz(z,oBQ,'text',43,e,s,gg)
_(xAQ,oBQ)
}
var fCQ=_v()
_(o0P,fCQ)
var cDQ=function(oFQ,hEQ,cGQ,gg){
var lIQ=_mz(z,'store-goods',['bind:subscribe',46,'isSubscribe',1,'itemdata',2],[],oFQ,hEQ,gg)
_(cGQ,lIQ)
return cGQ
}
fCQ.wxXCkey=4
_2z(z,44,cDQ,e,s,gg,fCQ,'item','index','exchangeId')
xAQ.wxXCkey=1
xAQ.wxXCkey=3
_(fYP,o0P)
}
oVP.wxXCkey=1
xWP.wxXCkey=1
xWP.wxXCkey=3
oXP.wxXCkey=1
oXP.wxXCkey=3
fYP.wxXCkey=1
fYP.wxXCkey=3
_(tEP,bUP)
}
lCP.wxXCkey=1
aDP.wxXCkey=1
aDP.wxXCkey=3
tEP.wxXCkey=1
tEP.wxXCkey=3
_(r,oBP)
var aJQ=_mz(z,'app-user-login',['bind:userinfo',49,'id',1],[],e,s,gg)
_(r,aJQ)
var tKQ=_n('app-guide-resubscribe')
_rz(z,tKQ,'id',51,e,s,gg)
_(r,tKQ)
var eLQ=_n('van-toast')
_rz(z,eLQ,'id',52,e,s,gg)
_(r,eLQ)
var o0O=_v()
_(r,o0O)
if(_oz(z,53,e,s,gg)){o0O.wxVkey=1
var bMQ=_mz(z,'gift-for-success',['bind:close',54,'show',1,'successInfo',2],[],e,s,gg)
_(o0O,bMQ)
}
var oNQ=_mz(z,'activity-open-float',['bind:packet',57,'pageName',1],[],e,s,gg)
_(r,oNQ)
o0O.wxXCkey=1
o0O.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_74";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_74();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/store/index.wxml'] = [$gwx2_XC_74, './activity-package/welfare/store/index.wxml'];else __wxAppCode__['activity-package/welfare/store/index.wxml'] = $gwx2_XC_74( './activity-package/welfare/store/index.wxml' );
	;__wxRoute = "activity-package/welfare/store/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/store/index.js";define("activity-package/welfare/store/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=d(require("../../miniprogram_npm/@vant/weapp/toast/toast")),a=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=p(t);if(r&&r.has(e))return r.get(e);var n={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in e)if("default"!==o&&Object.prototype.hasOwnProperty.call(e,o)){var c=a?Object.getOwnPropertyDescriptor(e,o):null;c&&(c.get||c.set)?Object.defineProperty(n,o,c):n[o]=e[o]}n.default=e,r&&r.set(e,n);return n}(require("../../../service/complex/api.js")),o=d(require("../../../utils/debounce.js")),c=d(require("../../../utils/dayjs.js")),s=require("../../../service/complex/activity-helper.js"),i=require("../../utils/helper.js"),u=require("../handleCountDown.js"),l=d(require("../../../service/subscribe.js"));function p(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(p=function(e){return e?r:t})(e)}function d(e){return e&&e.__esModule?e:{default:e}}var f=getApp().globalData.navigationBarHeight;Page({data:{sendMessageTitle:"点我，识别二维码添加小助手",sendMessagePath:"/activity-package/welfare/store/index?openFrom=contact",sendMessageImg:"http://www3.autoimg.cn/lightapp/g24/M06/AA/4A/autohomecar__ChwFjmCvDXGABzswAAAmIMi-r2w731.png",navBackgroundChange:"#FF3C3C",navBackground:"transparent",pageStyle:"padding-top: ".concat(f,"px;"),userScoreTotal:0,hasReceived:!0,scoreForGoods:[],scoreForGoodsShowMore:!1,switchTabCurrent:0,scoreForCurrentProducts:[],scoreForCurrentTimeDiff:0,timeDiffStr:"",scoreForNextProducts:[],scoreForNextProductsLoadEnd:!1,scoreForNextIsSubscribe:!1,scoreForNextSubscribeLoad:!1,timeSectionStr:"",successShow:!1,successInfo:"",pageWaitForLogin:!1},onLoad:function(e){getApp().ah_stat().Page.init(e),this.getBaseData()},onReady:function(){},onShow:function(){getApp().AH_STAT.Event.stat("evt","pv","auto_inte_mall_page_pv",this.options),this.showUserInfo(),this.data.pageWaitForLogin&&(this.getBaseData(),this.userInfoClick(),this.data.pageWaitForLogin=!1)},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){return{title:"来汽车之家积分商城天天换好礼",path:"/activity-package/welfare/store/index?openFrom=share",imageUrl:"https://www3.autoimg.cn/lightapp/g24/M05/F9/B2/autohomecar__ChwFjmCmY_CAG5-9AACIHEJw_Ek412.png"}},onPageScroll:function(e){e.scrollTop>50?"transparent"===this.data.navBackground&&this.setData({navBackground:this.data.navBackgroundChange}):this.data.navBackground===this.data.navBackgroundChange&&this.setData({navBackground:"transparent"})},timrDiffChange:function(e){var t=this;if((0,u.handleCountDown)(e.detail))this.setData({timeDiffStr:(0,u.handleCountDown)(e.detail)});else var r=setTimeout((function(){t.setData({switchTabCurrent:1,scoreForCurrentTimeDiff:0,scoreForCurrentProducts:[]},(function(){clearTimeout(r),t.getExchangeNextPeriodProducts()}))}),e.detail.milliseconds+200)},callLoginPopupClick:(0,o.default)((function(){this.selectComponent("#loginBox").getUserInfo()}),300),userInfoClick:function(e){this.waitFunc&&("getBaseData"!==this.waitFunc&&this.getBaseData(),this[this.waitFunc](),this.waitFunc="")},goLoginClick:(0,o.default)((function(){this.waitFunc="getBaseData",this.callLoginPopupClick()}),300),contactClick:(0,o.default)((function(){wx.previewImage({urls:["http://www3.autoimg.cn/lightapp/g24/M08/0E/8B/autohomecar__Chtk3WC0v66APhGYAACXAsyd6vc925.jpg"]})}),300),shareClick:(0,o.default)((function(){getApp().AH_STAT.Event.stat("evt","click","auto_inte_mall_page_icon_click",{typeid:4})}),300),toRecordPage:(0,o.default)((function(){if(!(0,i.isLogin)())return this.callLoginPopupClick(),void(this.waitFunc="toRecordPage");wx.navigateTo({url:"/activity-package/welfare/my-record/index"})}),300),toActivityHome:(0,o.default)((function(){getApp().AH_STAT.Event.stat("evt","click","auto_inte_mall_page_icon_click",{typeid:1});var e=getCurrentPages(),t=e.map((function(e){return e.route})).indexOf("activity-package/welfare/index/index");t>=0?wx.navigateBack({delta:e.length-t-1}):wx.navigateTo({url:"/activity-package/welfare/index/index"})}),300),showNewUserClick:(0,o.default)((function(){getApp().AH_STAT.Event.stat("evt","click","auto_inte_mall_page_icon_click",{typeid:2}),this.getNewGiftPack()}),300),getNewGiftPack:function(){var e=this;return r(t().mark((function r(){var n,o,c,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if((0,i.isLogin)()){t.next=4;break}return e.callLoginPopupClick(),e.waitFunc="getNewGiftPack",t.abrupt("return");case 4:return t.prev=4,t.next=7,a.receiveNewGift();case 7:n=t.sent,console.log("领取新手礼包",n.result),o=n.result,c=o.hasReceived,s=o.products,c&&s&&s.length>0&&(e.setData({successShow:!0,successInfo:{isNewUserGift:!0,title:"领取成功",isHaveExchange:!1,exchangeTips:"",list:s.map((function(e){return{numberStr:e.ext1,rewards:e.ext2,type:"new"}}))}}),e.getBaseData()),t.next=17;break;case 13:t.prev=13,t.t0=t.catch(4),console.error(t.t0),-2===t.t0.returncode&&(e.setData({hasReceived:!0}),wx.showToast({icon:"none",title:"您已领取过新手礼包，不可重复领取哦",duration:1e3}));case 17:case"end":return t.stop()}}),r,null,[[4,13]])})))()},successHideClick:function(){this.setData({successShow:!1,successInfo:""})},toLottryClick:(0,o.default)((function(){getApp().AH_STAT.Event.stat("evt","click","auto_inte_mall_page_icon_click",{typeid:3}),wx.navigateTo({url:"/activity-package/ball/index"})}),300),subscribeClick:(0,o.default)(function(){var e=r(t().mark((function e(r){var n,a=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!this.data.scoreForNextIsSubscribe){e.next=4;break}return console.log("已经订阅了"),e.abrupt("return");case 4:return getApp().AH_STAT.Event.stat("evt","click","auto_inte_mall_page_new_click",{typeid:r.currentTarget.dataset.typeid}),e.next=7,(0,i.getOpenId)();case 7:n=e.sent,"D4UMF4BTy63CebbUf33iV-6K8p95haB5sjzDuFq-2m8",l.default.subscribeClick("D4UMF4BTy63CebbUf33iV-6K8p95haB5sjzDuFq-2m8",(function(){l.default.action(9,0,-1,n).then((function(e){a.setData({scoreForNextIsSubscribe:e})}))}));case 10:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}(),300),showMoreClick:(0,o.default)((function(){this.setData({scoreForGoodsShowMore:!0}),getApp().AH_STAT.Event.stat("evt","click","auto_inte_mall_cons_card_rec_more_click")}),300),toGoodsDetail:(0,o.default)(function(){var e=r(t().mark((function e(r){var n;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(getApp().AH_STAT.Event.stat("evt","click","auto_inte_mall_page_hl_module_click"),(0,i.isLogin)()){e.next=4;break}return this.callLoginPopupClick(),e.abrupt("return");case 4:n=r.currentTarget.dataset.item,wx.navigateTo({url:"/activity-package/welfare/goods/index?exchangeId=".concat(n.exchangeId,"&productId=").concat(n.productId)});case 6:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}(),300),switchTabClick:(0,o.default)((function(e){var t=this,r=e.currentTarget.dataset.index,n=this.data.switchTabCurrent;parseInt(r)!==n&&this.setData({switchTabCurrent:parseInt(r)},(function(){parseInt(r)?t.getExchangeNextPeriodProducts():t.getExchangeCurrentPeriodProducts()}))}),300),showUserInfo:function(){var e=this;return r(t().mark((function r(){var n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,i.getUserInfo)();case 2:n=t.sent,e.setData({userInfo:n});case 4:case"end":return t.stop()}}),r)})))()},getBaseData:function(){var e=this;return r(t().mark((function r(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.showUserInfo(),t.next=3,e.getUserJoinInfo();case 3:return t.next=5,e.getUserData();case 5:return t.next=7,e.getExchangeGoods();case 7:return t.next=9,e.getExchangeCurrentPeriodProducts();case 9:e.data.scoreForNextIsSubscribe||e.getDingyueStatus();case 11:case"end":return t.stop()}}),r)})))()},getUserJoinInfo:function(){var e=this;return r(t().mark((function r(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,s.getNewUserGiftFunc)();case 2:e.setData({hasReceived:(0,s.hasReceivedFunc)()});case 3:case"end":return t.stop()}}),r)})))()},getUserData:function(){return r(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:(0,s.asyncUserScoreTotal)();case 1:case"end":return e.stop()}}),e)})))()},getExchangeGoods:function(){var e=this;return r(t().mark((function r(){var o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,a.getGoodsList({product_type:2});case 3:if((o=t.sent).result){t.next=6;break}throw o;case 6:e.setData({scoreForGoods:o.result.list||[]}),t.next=13;break;case 9:t.prev=9,t.t0=t.catch(0),console.log("积分换好礼",t.t0),t.t0&&9e3===t.t0.returncode&&(0,n.default)({message:t.t0.message,mask:!0,forbidClick:!0,duration:0});case 13:case"end":return t.stop()}}),r,null,[[0,9]])})))()},getExchangeCurrentPeriodProducts:function(){var n=this;return r(t().mark((function r(){var o,u,l,p,d,f;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=n.data.userScoreTotal,u=(0,i.isLogin)(),t.prev=2,t.next=5,a.getGoodsList({product_type:1,next_period:0});case 5:if((l=t.sent).result){t.next=8;break}throw l;case 8:if(p=l.result,d=p.endTime,0!==(f=p.list).length||!(0,c.default)().isAfter((0,c.default)(d),"second")){t.next=11;break}throw l;case 11:n.setData({scoreForCurrentTimeDiff:(0,c.default)(d).diff((0,c.default)(),"millisecond"),scoreForCurrentProducts:(f||[]).map((function(t){return e(e({},t),{},{integralCountFormat:(0,s.handleExchangeScoreFormat)(t.integralCount),isCurrentPeriod:!0,isNotEnough:u&&t.integralCount>o,percentNumber:20})}))}),t.next=18;break;case 14:t.prev=14,t.t0=t.catch(2),console.log("积分换好礼",t.t0),n.setData({switchTabCurrent:1,scoreForCurrentTimeDiff:0,scoreForCurrentProducts:[]},(function(){n.getExchangeNextPeriodProducts()}));case 18:case"end":return t.stop()}}),r,null,[[2,14]])})))()},getExchangeNextPeriodProducts:function(){var n=this;return r(t().mark((function r(){var o,s,u,l,p,d,f;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=n.data.userScoreTotal,s=(0,i.isLogin)(),t.prev=2,t.next=5,a.getGoodsList({product_type:1,next_period:1});case 5:if((u=t.sent).result){t.next=8;break}throw u;case 8:l=u.result,p=l.startTime,d=l.endTime,f=l.list,n.setData({timeSectionStr:"".concat((0,c.default)(p).format("MM月DD日"),"-").concat((0,c.default)(d).format("MM月DD日")),scoreForNextProducts:(f||[]).map((function(t){return e(e({},t),{},{isNotEnough:s&&t.integralCount>o,percentNumber:20})})),scoreForNextProductsLoadEnd:!0}),t.next=16;break;case 12:t.prev=12,t.t0=t.catch(2),console.log("积分换好礼",t.t0),n.setData({timeSectionStr:"",scoreForNextProducts:[],scoreForNextProductsLoadEnd:!0});case 16:case"end":return t.stop()}}),r,null,[[2,12]])})))()},getDingyueStatus:function(){var e=this;return r(t().mark((function r(){var n,a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,(0,i.getOpenId)();case 3:return n=t.sent,t.next=6,l.default.status(9,0,-1,n);case 6:a=t.sent,e.setData({scoreForNextIsSubscribe:a}),t.next=12;break;case 10:t.prev=10,t.t0=t.catch(0);case 12:return t.prev=12,e.setData({scoreForNextSubscribeLoad:!0}),t.finish(12);case 15:case"end":return t.stop()}}),r,null,[[0,10,12,15]])})))()}});
},{isPage:true,isComponent:true,currentFile:'activity-package/welfare/store/index.js'});require("activity-package/welfare/store/index.js");