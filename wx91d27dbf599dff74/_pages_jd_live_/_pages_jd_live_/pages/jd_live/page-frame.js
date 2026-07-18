var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/channel/anchorRecommend/index',{"component":true,"usingComponents":{"jfs-image":"../../common/jfs-image/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/channel/banner/banner',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/channel/index',{"component":true,"usingComponents":{"error":"../common/error/index","live-list":"./liveList/index","nav-bar":"../../../../components/nav-bar/nav-bar"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/channel/live-card/index',{"component":true,"usingComponents":{"jfs-image":"../../common/jfs-image/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/channel/liveList/index',{"component":true,"usingComponents":{"recycle-view":"../../../self_npm/@jd/mp-recycle-view/recycle-view","recycle-item":"../../../self_npm/@jd/mp-recycle-view/recycle-item","liveroom-card":"../live-card/index","anchor":"../anchorRecommend/index","banner":"../banner/banner"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/error/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/exclusive-price-panel/index',{"component":true,"usingComponents":{"recycle-view":"../../../self_npm/@jd/mp-recycle-view/recycle-view","recycle-item":"../../../self_npm/@jd/mp-recycle-view/recycle-item","snapup-product":"../snapup-product/index","product":"../../shopBag/product/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/image-loader/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/jfs-image/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/loading/index',{"component":true,"usingComponents":{"image-loader":"../../common/image-loader/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/player/live-player',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/player/progress-bar',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/player/video-player',{"component":true,"usingComponents":{"progress-bar":"./progress-bar"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/popcard/index',{"component":true,"usingComponents":{"jfs-image":"../../common/jfs-image/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/search/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/snapup-product/content/index',{"component":true,"usingComponents":{"price":"./price/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/snapup-product/content/price/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/snapup-product/index',{"component":true,"usingComponents":{"content":"./content/index","jd-image":"../jfs-image/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/closed/index',{"component":true,"usingComponents":{"status-bar":"../../statusBar/index"},"navigationStyle":"custom"});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/explain/index',{"component":true,"usingComponents":{"status-bar":"../../statusBar/index","player":"../../common/player/video-player","share":"../live/share/share","pop-card":"../../common/popcard/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/index',{"component":true,"usingComponents":{"replay":"./replay/index","live":"./live/index","closed":"./closed/index","notice":"./notice/index","error":"../common/error/index","loading":"../common/loading/index","status-bar":"../statusBar/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/live/announcement/announcement',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/live/barrage/barrage',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/live/chat/chat',{"component":true,"usingComponents":{"jfs-image":"../../../common/jfs-image/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/live/collectModal/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/live/index',{"component":true,"usingComponents":{"status-bar":"../../statusBar/index","chat":"./chat/chat","barrage":"./barrage/barrage","player":"../../common/player/live-player","announcement":"./announcement/announcement","share":"./share/share","thumbUp":"./thumbUp/index","shopbag":"../../shopBag/index","error":"../../common/error/index","pop-card":"../../common/popcard/index","collect-modal":"./collectModal/index","notice-remind":"./noticeRemind/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/live/noticeRemind/index',{"component":true,"usingComponents":{"jfs-image":"../../../common/jfs-image/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/live/share/share',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/live/thumbUp/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/notice/content/index',{"component":true,"usingComponents":{"preview":"../preview/index","highlight-list":"../highlightList/index","exclusive-price-panel":"../../../common/exclusive-price-panel/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/notice/highlightList/index',{"component":true,"usingComponents":{"jfs-image":"../../../common/jfs-image/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/notice/index',{"component":true,"usingComponents":{"top-card":"../../topCard/index","shop-info":"./shopInfo/index","content-body":"./content/index","status-bar":"../../statusBar/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/notice/preview/index',{"component":true,"usingComponents":{"product":"../../../shopBag/product/index","activity":"../../../shopBag/activity/index","recycle-view":"../../../../self_npm/@jd/mp-recycle-view/recycle-view","recycle-item":"../../../../self_npm/@jd/mp-recycle-view/recycle-item","shop":"../../../shopBag/shop/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/notice/shopInfo/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/replay/index',{"component":true,"usingComponents":{"status-bar":"../../statusBar/index","player":"../../common/player/video-player","shop-bag":"../../shopBag/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/search/historyWord/history-word',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/search/hotWords/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/search/liveRoomCard/index',{"component":true,"usingComponents":{"jfs-image":"../../common/jfs-image/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/search/skuCard/index',{"component":true,"usingComponents":{"jfs-image":"../../common/jfs-image/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/shopBag/activity/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/shopBag/index',{"component":true,"usingComponents":{"shop":"./shop/index","product":"./product/index","activity":"./activity/index","recycle-view":"../../self_npm/@jd/mp-recycle-view/recycle-view","recycle-item":"../../self_npm/@jd/mp-recycle-view/recycle-item"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/shopBag/product/content/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/shopBag/product/index',{"component":true,"usingComponents":{"content":"./content/index","jd-image":"../../common/jfs-image/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/shopBag/shop/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/statusBar/anchorCard/index',{"component":true,"usingComponents":{"jfs-image":"../../common/jfs-image/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/statusBar/idCard/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/statusBar/index',{"component":true,"usingComponents":{"anchor-card":"./anchorCard/index","id-card":"./idCard/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/topCard/index',{"component":true,"usingComponents":{"notice-video":"./noticeVideo/index","subscribe-guider":"../../../common-components/subscribe-guider/index"},"componentPlaceholder":{"subscribe-guider":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/topCard/noticeVideo/index',{"component":true,"usingComponents":{"video-player":"../../common/player/video-player","status-bar":"../../statusBar/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/pages/channel/index',{"usingComponents":{"channel":"../../components/channel/index"},"disableScroll":false,"navigationBarBackgroundColor":"#fa6900","navigationBarTextStyle":"white","navigationStyle":"custom","backgroundTextStyle":"light"});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/pages/explain/index',{"usingComponents":{"explain":"../../components/liveRoom/explain/index"},"disableScroll":false,"navigationBarBackgroundColor":"#fa6900","navigationBarTextStyle":"white","navigationStyle":"custom","backgroundTextStyle":"light"});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/pages/liveRoom/index',{"usingComponents":{"liveroom":"../../components/liveRoom/index"},"disableScroll":false,"navigationBarBackgroundColor":"#fa6900","navigationBarTextStyle":"white","navigationStyle":"custom","backgroundTextStyle":"light"});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/pages/search/index',{"usingComponents":{"recycle-view":"../../self_npm/@jd/mp-recycle-view/recycle-view","recycle-item":"../../self_npm/@jd/mp-recycle-view/recycle-item","search":"../../components/common/search/index","hot-words":"../../components/search/hotWords/index","history-word":"../../components/search/historyWord/history-word","live-room-card":"../../components/search/liveRoomCard/index","sku-card":"../../components/search/skuCard/index"},"navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","navigationStyle":"custom","backgroundTextStyle":"dark"});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view',{"component":true,"usingComponents":{}});__wxCodeSpace__.addTemplateDependencies("pages/jd_live/components/channel/index.skeleton",["pages/jd_live/components/channel/liveCardTpl"]);__wxCodeSpace__.addTemplateDependencies("pages/jd_live/components/channel/index",["pages/jd_live/components/channel/index.skeleton"]);__wxCodeSpace__.addTemplateDependencies("pages/jd_live/components/liveRoom/index",["pages/jd_live/components/liveRoom/liveRoomTpl"]);__wxCodeSpace__.addTemplateDependencies("pages/jd_live/components/shopBag/product/content/index",["pages/jd_live/components/shopBag/product/content/compTpl"]);__wxCodeSpace__.addTemplateDependencies("pages/jd_live/pages/search/index",["pages/jd_live/pages/search/wrapperTpl"]);var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx83=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83 || [];
function gz$gwx83_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_1)return __WXML_GLOBAL__.ops_cached.$gwx83_1
__WXML_GLOBAL__.ops_cached.$gwx83_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skeleton'])
Z([3,'channel-skeleton'])
Z([3,'anchor-recommend'])
Z([3,'title'])
Z([3,'main-title'])
Z([3,'sub-title'])
Z([3,'sku'])
Z([3,'sku-item'])
Z(z[7])
Z(z[7])
Z([3,'liveRoomCard'])
Z(z[10])
Z(z[10])
Z(z[10])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx83_1);return __WXML_GLOBAL__.ops_cached.$gwx83_1
}
function gz$gwx83_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_2)return __WXML_GLOBAL__.ops_cached.$gwx83_2
__WXML_GLOBAL__.ops_cached.$gwx83_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'liveRoomCard'])
Z([3,'live-room-card'])
Z([3,'pic'])
Z([3,'info'])
Z([3,'info-title'])
Z([3,'shop-info'])
Z([3,'avatar'])
Z([3,'name'])
Z([3,'sku-list'])
Z([3,'sku-card'])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx83_2);return __WXML_GLOBAL__.ops_cached.$gwx83_2
}
function gz$gwx83_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_3)return __WXML_GLOBAL__.ops_cached.$gwx83_3
__WXML_GLOBAL__.ops_cached.$gwx83_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'LiveRoom'])
Z([3,'show-live'])
Z([[2,'==='],[[6],[[7],[3,'pullFlow']],[3,'secret']],[1,1]])
Z([3,'暂不支持进入限定专享直播间，请在最新版京东app观看'])
Z([1,false])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'pullFlow']],[3,'status']],[1,1]],[[2,'==='],[[6],[[7],[3,'pullFlow']],[3,'status']],[1,10]]],[[2,'==='],[[6],[[7],[3,'pullFlow']],[3,'status']],[1,11]]])
Z([3,'changePullFlowData'])
Z([3,'setShareInfo'])
Z([3,'onReload'])
Z([[6],[[7],[3,'pullFlow']],[3,'liveId']])
Z([[6],[[7],[3,'pullFlow']],[3,'blurredImg']])
Z([[7],[3,'pullFlow']])
Z([[7],[3,'show']])
Z([[6],[[7],[3,'pullFlow']],[3,'sku']])
Z([[2,'==='],[[6],[[7],[3,'pullFlow']],[3,'status']],[1,3]])
Z(z[7])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z([[2,'==='],[[6],[[7],[3,'pullFlow']],[3,'status']],[1,0]])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[11])
Z(z[12])
Z(z[13])
Z([[2,'==='],[[6],[[7],[3,'pullFlow']],[3,'status']],[1,2]])
Z(z[7])
Z(z[9])
Z(z[11])
Z(z[12])
Z(z[8])
Z([[7],[3,'errMsg']])
Z([[7],[3,'liveRoomKey']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_3);return __WXML_GLOBAL__.ops_cached.$gwx83_3
}
function gz$gwx83_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_4)return __WXML_GLOBAL__.ops_cached.$gwx83_4
__WXML_GLOBAL__.ops_cached.$gwx83_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'activity'])
Z(z[0])
Z([[7],[3,'iconUrl']])
Z([3,'activity-icon'])
Z([3,'aspectFit'])
Z(z[2])
Z([a,[[7],[3,'content']]])
Z([3,'benefitTag'])
Z([[2,'=='],[[7],[3,'benefitTagUiType']],[1,1]])
Z([3,'benefit-tags'])
Z([[7],[3,'tagList']])
Z([3,'text'])
Z([[4],[[5],[[5],[1,'benefit-tag']],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'text']],[1,'自营']],[1,'self']]]])
Z([a,[[6],[[7],[3,'item']],[3,'text']]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'benefitTagUiType']],[1,2]],[[7],[3,'couponTag']]])
Z([3,'benefit-rights'])
Z([[7],[3,'couponTag']])
Z([[12],[[6],[[7],[3,'couponTools']],[3,'getCouponClassName']],[[5],[[6],[[7],[3,'couponTag']],[3,'typeName']]]])
Z([3,'type-name'])
Z([a,[[6],[[7],[3,'couponTag']],[3,'typeName']]])
Z([3,'content'])
Z([a,[[6],[[7],[3,'couponTag']],[3,'content']]])
Z([3,'price'])
Z([3,'product-price'])
Z([3,'price-main'])
Z([a,[3,'color: '],[[7],[3,'textColor']]])
Z(z[22])
Z([[12],[[6],[[7],[3,'format']],[3,'isPrice']],[[5],[[7],[3,'price']]]])
Z([3,'unit'])
Z([3,'￥'])
Z([a,[[12],[[6],[[7],[3,'format']],[3,'getInteger']],[[5],[[7],[3,'price']]]]])
Z([[2,'!=='],[[12],[[6],[[7],[3,'format']],[3,'getDecimal']],[[5],[[7],[3,'price']]]],[1,'00']])
Z([3,'decimal'])
Z([a,[3,'.'],[[12],[[6],[[7],[3,'format']],[3,'getDecimal']],[[5],[[7],[3,'price']]]]])
Z([a,[[7],[3,'price']]])
Z([[7],[3,'priceText']])
Z([3,'price-text'])
Z([a,[3,'\n        '],[[7],[3,'priceText']],[3,'\n      ']])
Z([[7],[3,'highPrice']])
Z([3,'high-price'])
Z([a,z[37][3],[[7],[3,'highPrice']],[3,'\n    ']])
Z([3,'btn-area'])
Z([3,'product-btn'])
Z([[2,'=='],[[6],[[7],[3,'buyBtn']],[3,'buyBtn']],[1,1]])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'buyBtn']],[3,'clickableJudgeTime']],[1,1]],[[2,'=='],[[6],[[7],[3,'buyBtn']],[3,'couponJudgeTime']],[1,1]]])
Z([3,'debounceClick'])
Z([[4],[[5],[[5],[1,'buy-product']],[[2,'&&'],[[2,'||'],[[2,'<'],[[7],[3,'currentTime']],[[7],[3,'startTime']]],[[2,'>'],[[7],[3,'currentTime']],[[7],[3,'endTime']]]],[1,'disabled']]]])
Z([a,z[37][1],[[2,'||'],[[6],[[6],[[7],[3,'buyBtn']],[3,'buyBtnTextMap']],[[2,'+'],[[7],[3,'countdownTitleType']],[1,'']]],[[6],[[7],[3,'buyBtn']],[3,'buyBtnText']]],z[37][3]])
Z(z[45])
Z([[4],[[5],[[5],[1,'buy-product']],[[2,'&&'],[[2,'!='],[[6],[[7],[3,'buyBtn']],[3,'clickable']],[1,1]],[1,'disabled']]]])
Z([a,z[37][1],[[6],[[7],[3,'buyBtn']],[3,'buyBtnText']],z[37][3]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_4);return __WXML_GLOBAL__.ops_cached.$gwx83_4
}
function gz$gwx83_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_5)return __WXML_GLOBAL__.ops_cached.$gwx83_5
__WXML_GLOBAL__.ops_cached.$gwx83_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'Wrapper'])
Z([3,'search-result_title'])
Z([3,'search-result_title_icon'])
Z([a,[3,'\n    '],[[7],[3,'title']],[3,'\n  ']])
Z([3,'onExposure'])
Z([3,'search-result_content'])
Z([3,'first-column'])
Z([3,'firstIndex'])
Z([[6],[[7],[3,'result']],[3,'firstLine']])
Z([3,'key'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'templateType']],[1,0]])
Z([[7],[3,'item']])
Z([[2,'*'],[[7],[3,'firstIndex']],[1,2]])
Z([[7],[3,'keyword']])
Z([[7],[3,'mtest']])
Z(z[11])
Z([[2,'*'],[[7],[3,'index']],[1,2]])
Z(z[13])
Z(z[14])
Z([3,'second-column'])
Z([3,'secondIndex'])
Z([[6],[[7],[3,'result']],[3,'secondLine']])
Z(z[9])
Z(z[10])
Z(z[11])
Z([[2,'+'],[[2,'*'],[[7],[3,'secondIndex']],[1,2]],[1,1]])
Z(z[13])
Z(z[14])
Z(z[11])
Z(z[25])
Z(z[13])
Z(z[14])
Z([[7],[3,'isNoMore']])
Z([3,'no-more-tip'])
Z([3,'no-more-tip-img'])
Z([3,'no-more-tip-text'])
Z([3,'没有更多啦~'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_5);return __WXML_GLOBAL__.ops_cached.$gwx83_5
}
__WXML_GLOBAL__.ops_set.$gwx83=z;
__WXML_GLOBAL__.ops_init.$gwx83=true;
var nv_require=function(){var nnm={"p_./pages/jd_live/components/shopBag/product/content/couponTools.wxs":np_0,"p_./pages/jd_live/utils/wxs/format.wxs":np_1,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/jd_live/components/channel/anchorRecommend/index.wxml']={};
f_['./pages/jd_live/components/channel/anchorRecommend/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/channel/anchorRecommend/index.wxml']['format']();

f_['./pages/jd_live/components/channel/live-card/index.wxml']={};
f_['./pages/jd_live/components/channel/live-card/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/channel/live-card/index.wxml']['format']();

f_['./pages/jd_live/components/channel/liveList/index.wxml']={};
f_['./pages/jd_live/components/channel/liveList/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/channel/liveList/index.wxml']['format']();

f_['./pages/jd_live/components/common/popcard/index.wxml']={};
f_['./pages/jd_live/components/common/popcard/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/common/popcard/index.wxml']['format']();

f_['./pages/jd_live/components/common/snapup-product/content/index.wxml']={};
f_['./pages/jd_live/components/common/snapup-product/content/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/common/snapup-product/content/index.wxml']['format']();

f_['./pages/jd_live/components/common/snapup-product/content/price/index.wxml']={};
f_['./pages/jd_live/components/common/snapup-product/content/price/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/common/snapup-product/content/price/index.wxml']['format']();

f_['./pages/jd_live/components/liveRoom/live/noticeRemind/index.wxml']={};
f_['./pages/jd_live/components/liveRoom/live/noticeRemind/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/liveRoom/live/noticeRemind/index.wxml']['format']();

f_['./pages/jd_live/components/liveRoom/live/thumbUp/index.wxml']={};
f_['./pages/jd_live/components/liveRoom/live/thumbUp/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/liveRoom/live/thumbUp/index.wxml']['format']();

f_['./pages/jd_live/components/liveRoom/notice/highlightList/index.wxml']={};
f_['./pages/jd_live/components/liveRoom/notice/highlightList/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/liveRoom/notice/highlightList/index.wxml']['format']();

f_['./pages/jd_live/components/liveRoom/notice/shopInfo/index.wxml']={};
f_['./pages/jd_live/components/liveRoom/notice/shopInfo/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/liveRoom/notice/shopInfo/index.wxml']['format']();

f_['./pages/jd_live/components/search/liveRoomCard/index.wxml']={};
f_['./pages/jd_live/components/search/liveRoomCard/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/search/liveRoomCard/index.wxml']['format']();

f_['./pages/jd_live/components/search/skuCard/index.wxml']={};
f_['./pages/jd_live/components/search/skuCard/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/search/skuCard/index.wxml']['format']();

f_['./pages/jd_live/components/shopBag/product/content/compTpl.wxml']={};
f_['./pages/jd_live/components/shopBag/product/content/compTpl.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/shopBag/product/content/compTpl.wxml']['format']();
f_['./pages/jd_live/components/shopBag/product/content/compTpl.wxml']['couponTools'] =f_['./pages/jd_live/components/shopBag/product/content/couponTools.wxs'] || nv_require("p_./pages/jd_live/components/shopBag/product/content/couponTools.wxs");
f_['./pages/jd_live/components/shopBag/product/content/compTpl.wxml']['couponTools']();

f_['./pages/jd_live/components/shopBag/product/content/couponTools.wxs'] = nv_require("p_./pages/jd_live/components/shopBag/product/content/couponTools.wxs");
function np_0(){var nv_module={nv_exports:{}};function nv_getCouponClassName(nv_couponName){switch(nv_couponName){case '闪播券':return('coupon has-img flash');case '直播券':return('coupon has-img live');case '待开抢':return('coupon has-img standby');case '已领':return('coupon has-img received');case '已抢光':return('coupon has-img out-sold');default:return('coupon');}};nv_module.nv_exports = ({nv_getCouponClassName:nv_getCouponClassName,});return nv_module.nv_exports;}

f_['./pages/jd_live/components/shopBag/product/content/index.wxml']={};
f_['./pages/jd_live/components/shopBag/product/content/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/shopBag/product/content/index.wxml']['format']();

f_['./pages/jd_live/components/shopBag/shop/index.wxml']={};
f_['./pages/jd_live/components/shopBag/shop/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/shopBag/shop/index.wxml']['format']();

f_['./pages/jd_live/components/statusBar/anchorCard/index.wxml']={};
f_['./pages/jd_live/components/statusBar/anchorCard/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/statusBar/anchorCard/index.wxml']['format']();

f_['./pages/jd_live/components/topCard/index.wxml']={};
f_['./pages/jd_live/components/topCard/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/topCard/index.wxml']['format']();

f_['./pages/jd_live/utils/wxs/format.wxs'] = nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_maxNumber = 99999999;function nv_numberToTenThousand(nv_value,nv_unit){if (!nv_value)return(1);;if (nv_value > nv_maxNumber)return(9999.9 + nv_unit);;return(nv_value < 10000 ? nv_value:nv_parseFloat(nv_value / 10000).nv_toFixed(1) + nv_unit)};function nv_numberWithW(nv_value){return(nv_numberToTenThousand(nv_value,'W'))};function nv_numberWithWan(nv_value){return(nv_numberToTenThousand(nv_value,'万'))};function nv_formatNumber(nv_n){var nv_num = nv_n.nv_toString();return(nv_num[(1)] ? nv_num:'0' + nv_num)};function nv_formatDate(nv_value,nv_hasTime){var nv_date = nv_getDate(nv_value);var nv_year = nv_date.nv_getFullYear();var nv_month = nv_date.nv_getMonth() + 1;var nv_day = nv_date.nv_getDate();var nv_hour = nv_date.nv_getHours();var nv_min = nv_date.nv_getMinutes();var nv_time = ' ';var nv_result = [nv_year,nv_month,nv_day].nv_map(nv_formatNumber).nv_join('.');if (nv_hasTime){nv_time += [nv_hour,nv_min].nv_map(nv_formatNumber).nv_join(':');nv_result += nv_time};return(nv_result)};function nv_formatDateByTpl(nv_time,nv_format){if (!nv_time){return('')};var nv_date = nv_getDate(nv_time);var nv_formatDateStr = nv_format;var nv_items = [({nv_key:'M+',nv_value:nv_date.nv_getMonth() + 1,}),({nv_key:'D+',nv_value:nv_date.nv_getDate(),}),({nv_key:'H+',nv_value:nv_date.nv_getHours(),}),({nv_key:'m+',nv_value:nv_date.nv_getMinutes(),}),({nv_key:'s+',nv_value:nv_date.nv_getSeconds(),}),({nv_key:'q+',nv_value:Math.nv_floor((nv_date.nv_getMonth() + 3) / 3),}),({nv_key:'S',nv_value:nv_date.nv_getMilliseconds(),})];var nv_yearReg = nv_getRegExp('(Y+)');var nv_index;var nv_item;var nv_regExp;if (nv_yearReg.nv_test(nv_formatDateStr)){nv_formatDateStr = nv_formatDateStr.nv_replace(nv_yearReg,function nv_replace(nv_match){return(nv_date.nv_getFullYear().nv_toString().nv_substring(4 - nv_match.nv_length))})};function nv_replaceKeys(nv_value){return(function nv_replace(nv_match){return(nv_match.nv_length === 1 ? nv_value:('00' + nv_value).nv_substring(nv_value.nv_toString().nv_length))})};for(nv_index = 0;nv_index < nv_items.nv_length;nv_index++){nv_item = nv_items[((nt_1=(nv_index),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))];nv_regExp = nv_getRegExp('(' + nv_item.nv_key + ')');if (nv_regExp.nv_test(nv_formatDateStr)){nv_formatDateStr = nv_formatDateStr.nv_replace(nv_regExp,nv_replaceKeys(nv_item.nv_value))}};return(nv_formatDateStr)};function nv_getNumber(nv_value){nv_value=undefined===nv_value?'':nv_value;return(nv_value.nv_replace('¥','').nv_replace('￥',''))};function nv_getInteger(nv_value){var nv_number = nv_parseInt(nv_getNumber(nv_value),10);return(Math.nv_floor(nv_number))};function nv_getDecimal(nv_value){var nv_number = nv_parseFloat(nv_getNumber(nv_value)).nv_toFixed(2);return(nv_number.nv_split('.')[(1)])};function nv_isPrice(nv_value){var nv_priceText = nv_getNumber(nv_value);return(!nv_isNaN(nv_parseInt(nv_priceText,10)))};function nv_getHoursInSecond(nv_sec){var nv_hours = Math.nv_floor(nv_sec / 3600);return(nv_formatNumber(nv_hours))};function nv_getMinutesInSecond(nv_sec){var nv_min = Math.nv_floor((nv_sec % 3600) / 60);return(nv_formatNumber(nv_min))};function nv_getSecondsInSecond(nv_sec){var nv_secs = nv_sec % 60;return(nv_formatNumber(nv_secs))};function nv_formatSecond(nv_sec){var nv_timeGroup = [];nv_timeGroup.nv_push(nv_getHoursInSecond(nv_sec));nv_timeGroup.nv_push(nv_getMinutesInSecond(nv_sec));nv_timeGroup.nv_push(nv_getSecondsInSecond(nv_sec));return(nv_timeGroup.nv_join(':'))};function nv_sliceArray(nv_list,nv_count){return(nv_list.nv_length <= nv_count ? nv_list:nv_list.nv_slice(0,nv_count))};function nv_numberToPersent(nv_num){var nv_persent = nv_num * 100;if (nv_num <= 1){return(nv_persent.nv_toString() + '%')};return(nv_num.nv_toString() + '%')};nv_module.nv_exports = ({nv_numberWithW:nv_numberWithW,nv_formatDate:nv_formatDate,nv_numberWithWan:nv_numberWithWan,nv_getInteger:nv_getInteger,nv_getDecimal:nv_getDecimal,nv_getNumber:nv_getNumber,nv_isPrice:nv_isPrice,nv_getHoursInSecond:nv_getHoursInSecond,nv_getMinutesInSecond:nv_getMinutesInSecond,nv_getSecondsInSecond:nv_getSecondsInSecond,nv_formatSecond:nv_formatSecond,nv_formatDateByTpl:nv_formatDateByTpl,nv_sliceArray:nv_sliceArray,nv_numberToPersent:nv_numberToPersent,});return nv_module.nv_exports;}

var x=['./pages/jd_live/components/channel/index.skeleton.wxml','liveCardTpl.wxml','./pages/jd_live/components/channel/liveCardTpl.wxml','./pages/jd_live/components/liveRoom/liveRoomTpl.wxml','./pages/jd_live/components/shopBag/product/content/compTpl.wxml','./pages/jd_live/pages/search/wrapperTpl.wxml'];d_[x[0]]={}
d_[x[0]]["skeleton"]=function(e,s,r,gg){
var z=gz$gwx83_1()
var b=x[0]+':skeleton'
r.wxVkey=b
gg.f=$gdc(f_["./pages/jd_live/components/channel/index.skeleton.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=e_[x[0]].i
_ai(oB,x[1],e_,x[0],2,4)
var xC=_n('view')
_rz(z,xC,'class',1,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',2,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',3,e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',4,e,s,gg)
_(fE,cF)
var hG=_n('view')
_rz(z,hG,'class',5,e,s,gg)
_(fE,hG)
_(oD,fE)
var oH=_n('view')
_rz(z,oH,'class',6,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',7,e,s,gg)
_(oH,cI)
var oJ=_n('view')
_rz(z,oJ,'class',8,e,s,gg)
_(oH,oJ)
var lK=_n('view')
_rz(z,lK,'class',9,e,s,gg)
_(oH,lK)
_(oD,oH)
_(xC,oD)
var aL=_v()
_(xC,aL)
var tM=_oz(z,10,e,s,gg)
var eN=_gd(x[0],tM,e_,d_)
if(eN){
var bO={}
var cur_globalf=gg.f
aL.wxXCkey=3
eN(bO,bO,aL,gg)
gg.f=cur_globalf
}
else _w(tM,x[0],16,18)
var oP=_v()
_(xC,oP)
var xQ=_oz(z,11,e,s,gg)
var oR=_gd(x[0],xQ,e_,d_)
if(oR){
var fS={}
var cur_globalf=gg.f
oP.wxXCkey=3
oR(fS,fS,oP,gg)
gg.f=cur_globalf
}
else _w(xQ,x[0],17,18)
var cT=_v()
_(xC,cT)
var hU=_oz(z,12,e,s,gg)
var oV=_gd(x[0],hU,e_,d_)
if(oV){
var cW={}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[0],18,18)
var oX=_v()
_(xC,oX)
var lY=_oz(z,13,e,s,gg)
var aZ=_gd(x[0],lY,e_,d_)
if(aZ){
var t1={}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[0],19,18)
var e2=_v()
_(xC,e2)
var b3=_oz(z,14,e,s,gg)
var o4=_gd(x[0],b3,e_,d_)
if(o4){
var x5={}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[0],20,18)
_(r,xC)
oB.pop()
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx83_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["liveRoomCard"]=function(e,s,r,gg){
var z=gz$gwx83_2()
var b=x[2]+':liveRoomCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/jd_live/components/channel/liveCardTpl.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
_(oB,xC)
var oD=_n('view')
_rz(z,oD,'class',3,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',4,e,s,gg)
_(oD,fE)
var cF=_n('view')
_rz(z,cF,'class',5,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',6,e,s,gg)
_(cF,hG)
var oH=_n('view')
_rz(z,oH,'class',7,e,s,gg)
_(cF,oH)
_(oD,cF)
var cI=_n('view')
_rz(z,cI,'class',8,e,s,gg)
var oJ=_n('view')
_rz(z,oJ,'class',9,e,s,gg)
_(cI,oJ)
var lK=_n('view')
_rz(z,lK,'class',10,e,s,gg)
_(cI,lK)
_(oD,cI)
_(oB,oD)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx83_2()
return r
}
e_[x[2]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["LiveRoom"]=function(e,s,r,gg){
var z=gz$gwx83_3()
var b=x[3]+':LiveRoom'
r.wxVkey=b
gg.f=$gdc(f_["./pages/jd_live/components/liveRoom/liveRoomTpl.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
var oD=_mz(z,'error',['errMsg',3,'showReload',1],[],e,s,gg)
_(xC,oD)
}
else if(_oz(z,5,e,s,gg)){xC.wxVkey=2
var fE=_mz(z,'live',['bind:changepullflow',6,'bind:updateshareinfo',1,'bindreload',2,'liveId',3,'poster',4,'pullFlow',5,'show',6,'sku',7],[],e,s,gg)
_(xC,fE)
}
else if(_oz(z,14,e,s,gg)){xC.wxVkey=3
var cF=_mz(z,'replay',['bind:updateshareinfo',15,'liveId',1,'poster',2,'pullFlow',3,'show',4],[],e,s,gg)
_(xC,cF)
}
else if(_oz(z,20,e,s,gg)){xC.wxVkey=4
var hG=_mz(z,'notice',['bind:updateshareinfo',21,'bindreload',1,'liveId',2,'pullFlow',3,'show',4,'sku',5],[],e,s,gg)
_(xC,hG)
}
else if(_oz(z,27,e,s,gg)){xC.wxVkey=5
var oH=_mz(z,'closed',['bind:updateshareinfo',28,'liveId',1,'pullFlow',2,'show',3],[],e,s,gg)
_(xC,oH)
}
else{xC.wxVkey=6
var cI=_mz(z,'error',['bindreload',32,'errMsg',1,'liveRoomKey',2],[],e,s,gg)
_(xC,cI)
}
xC.wxXCkey=1
xC.wxXCkey=3
xC.wxXCkey=3
xC.wxXCkey=3
xC.wxXCkey=3
xC.wxXCkey=3
xC.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx83_3()
return r
}
e_[x[3]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["activity"]=function(e,s,r,gg){
var z=gz$gwx83_4()
var b=x[4]+':activity'
r.wxVkey=b
gg.f=$gdc(f_["./pages/jd_live/components/shopBag/product/content/compTpl.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
var oD=_mz(z,'image',['class',3,'mode',1,'src',2],[],e,s,gg)
_(xC,oD)
}
var fE=_n('text')
var cF=_oz(z,6,e,s,gg)
_(fE,cF)
_(oB,fE)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["benefitTag"]=function(e,s,r,gg){
var z=gz$gwx83_4()
var b=x[4]+':benefitTag'
r.wxVkey=b
gg.f=$gdc(f_["./pages/jd_live/components/shopBag/product/content/compTpl.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,8,e,s,gg)){oB.wxVkey=1
var oD=_n('view')
_rz(z,oD,'class',9,e,s,gg)
var fE=_v()
_(oD,fE)
var cF=function(oH,hG,cI,gg){
var lK=_n('text')
_rz(z,lK,'class',12,oH,hG,gg)
var aL=_oz(z,13,oH,hG,gg)
_(lK,aL)
_(cI,lK)
return cI
}
fE.wxXCkey=2
_2z(z,10,cF,e,s,gg,fE,'item','index','text')
_(oB,oD)
}
var xC=_v()
_(r,xC)
if(_oz(z,14,e,s,gg)){xC.wxVkey=1
var tM=_n('view')
_rz(z,tM,'class',15,e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,16,e,s,gg)){eN.wxVkey=1
var bO=_n('view')
_rz(z,bO,'class',17,e,s,gg)
var oP=_n('view')
_rz(z,oP,'class',18,e,s,gg)
var xQ=_n('text')
var oR=_oz(z,19,e,s,gg)
_(xQ,oR)
_(oP,xQ)
_(bO,oP)
var fS=_n('view')
_rz(z,fS,'class',20,e,s,gg)
var cT=_oz(z,21,e,s,gg)
_(fS,cT)
_(bO,fS)
_(eN,bO)
}
eN.wxXCkey=1
_(xC,tM)
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["price"]=function(e,s,r,gg){
var z=gz$gwx83_4()
var b=x[4]+':price'
r.wxVkey=b
gg.f=$gdc(f_["./pages/jd_live/components/shopBag/product/content/compTpl.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',23,e,s,gg)
var oD=_mz(z,'view',['class',24,'style',1],[],e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',26,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,27,e,s,gg)){hG.wxVkey=1
var cI=_n('text')
_rz(z,cI,'class',28,e,s,gg)
var oJ=_oz(z,29,e,s,gg)
_(cI,oJ)
_(hG,cI)
var lK=_n('text')
var aL=_oz(z,30,e,s,gg)
_(lK,aL)
_(hG,lK)
var oH=_v()
_(hG,oH)
if(_oz(z,31,e,s,gg)){oH.wxVkey=1
var tM=_n('text')
_rz(z,tM,'class',32,e,s,gg)
var eN=_oz(z,33,e,s,gg)
_(tM,eN)
_(oH,tM)
}
oH.wxXCkey=1
}
else{hG.wxVkey=2
var bO=_n('text')
var oP=_oz(z,34,e,s,gg)
_(bO,oP)
_(hG,bO)
}
hG.wxXCkey=1
_(oD,cF)
var fE=_v()
_(oD,fE)
if(_oz(z,35,e,s,gg)){fE.wxVkey=1
var xQ=_n('view')
_rz(z,xQ,'class',36,e,s,gg)
var oR=_oz(z,37,e,s,gg)
_(xQ,oR)
_(fE,xQ)
}
fE.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,38,e,s,gg)){xC.wxVkey=1
var fS=_n('view')
_rz(z,fS,'class',39,e,s,gg)
var cT=_oz(z,40,e,s,gg)
_(fS,cT)
_(xC,fS)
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
d_[x[4]]["btn-area"]=function(e,s,r,gg){
var z=gz$gwx83_4()
var b=x[4]+':btn-area'
r.wxVkey=b
gg.f=$gdc(f_["./pages/jd_live/components/shopBag/product/content/compTpl.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',42,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,43,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
if(_oz(z,44,e,s,gg)){oD.wxVkey=1
var fE=_mz(z,'button',['catch:tap',45,'class',1],[],e,s,gg)
var cF=_oz(z,47,e,s,gg)
_(fE,cF)
_(oD,fE)
}
else{oD.wxVkey=2
var hG=_mz(z,'button',['catch:tap',48,'class',1],[],e,s,gg)
var oH=_oz(z,50,e,s,gg)
_(hG,oH)
_(oD,hG)
}
oD.wxXCkey=1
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
var m3=function(e,s,r,gg){
var z=gz$gwx83_4()
return r
}
e_[x[4]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["Wrapper"]=function(e,s,r,gg){
var z=gz$gwx83_5()
var b=x[5]+':Wrapper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/jd_live/pages/search/wrapperTpl.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var xC=_n('view')
_rz(z,xC,'class',1,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',2,e,s,gg)
_(xC,oD)
var fE=_oz(z,3,e,s,gg)
_(xC,fE)
_(r,xC)
var cF=_mz(z,'view',['bind:exposure',4,'class',1],[],e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',6,e,s,gg)
var oH=_v()
_(hG,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_n('view')
var bO=_v()
_(eN,bO)
if(_oz(z,10,lK,oJ,gg)){bO.wxVkey=1
var oP=_mz(z,'live-room-card',['entity',11,'idx',1,'keyword',2,'mtest',3],[],lK,oJ,gg)
_(bO,oP)
}
else{bO.wxVkey=2
var xQ=_mz(z,'sku-card',['entity',15,'idx',1,'keyword',2,'mtest',3],[],lK,oJ,gg)
_(bO,xQ)
}
bO.wxXCkey=1
bO.wxXCkey=3
bO.wxXCkey=3
_(aL,eN)
return aL
}
oH.wxXCkey=4
_2z(z,8,cI,e,s,gg,oH,'item','firstIndex','key')
_(cF,hG)
var oR=_n('view')
_rz(z,oR,'class',19,e,s,gg)
var fS=_v()
_(oR,fS)
var cT=function(oV,hU,cW,gg){
var lY=_v()
_(cW,lY)
if(_oz(z,23,oV,hU,gg)){lY.wxVkey=1
var aZ=_mz(z,'live-room-card',['entity',24,'idx',1,'keyword',2,'mtest',3],[],oV,hU,gg)
_(lY,aZ)
}
else{lY.wxVkey=2
var t1=_mz(z,'sku-card',['entity',28,'idx',1,'keyword',2,'mtest',3],[],oV,hU,gg)
_(lY,t1)
}
lY.wxXCkey=1
lY.wxXCkey=3
lY.wxXCkey=3
return cW
}
fS.wxXCkey=4
_2z(z,21,cT,e,s,gg,fS,'item','secondIndex','key')
_(cF,oR)
_(r,cF)
var oB=_v()
_(r,oB)
if(_oz(z,32,e,s,gg)){oB.wxVkey=1
var e2=_n('view')
_rz(z,e2,'class',33,e,s,gg)
var b3=_n('view')
_rz(z,b3,'class',34,e,s,gg)
_(e2,b3)
var o4=_n('text')
_rz(z,o4,'class',35,e,s,gg)
var x5=_oz(z,36,e,s,gg)
_(o4,x5)
_(e2,o4)
_(oB,e2)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx83_5()
return r
}
e_[x[5]]={f:m4,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx83();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/channel/index.skeleton.wxml'] = [$gwx83, './pages/jd_live/components/channel/index.skeleton.wxml'];else __wxAppCode__['pages/jd_live/components/channel/index.skeleton.wxml'] = $gwx83( './pages/jd_live/components/channel/index.skeleton.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/channel/liveCardTpl.wxml'] = [$gwx83, './pages/jd_live/components/channel/liveCardTpl.wxml'];else __wxAppCode__['pages/jd_live/components/channel/liveCardTpl.wxml'] = $gwx83( './pages/jd_live/components/channel/liveCardTpl.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/liveRoomTpl.wxml'] = [$gwx83, './pages/jd_live/components/liveRoom/liveRoomTpl.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/liveRoomTpl.wxml'] = $gwx83( './pages/jd_live/components/liveRoom/liveRoomTpl.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/shopBag/product/content/compTpl.wxml'] = [$gwx83, './pages/jd_live/components/shopBag/product/content/compTpl.wxml'];else __wxAppCode__['pages/jd_live/components/shopBag/product/content/compTpl.wxml'] = $gwx83( './pages/jd_live/components/shopBag/product/content/compTpl.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/pages/search/wrapperTpl.wxml'] = [$gwx83, './pages/jd_live/pages/search/wrapperTpl.wxml'];else __wxAppCode__['pages/jd_live/pages/search/wrapperTpl.wxml'] = $gwx83( './pages/jd_live/pages/search/wrapperTpl.wxml' );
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
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/jd_live/components/channel/index.skeleton.wxss'))__COMMON_STYLESHEETS__['./pages/jd_live/components/channel/index.skeleton.wxss']=[".",[1],"channel-skeleton{width:100vw;height:100vh;overflow:hidden;background-color:#fff;border-radius:",[0,20]," ",[0,20]," 0 0}\n.",[1],"channel-skeleton .",[1],"anchor-recommend{padding:",[0,24],";overflow:hidden}\n.",[1],"channel-skeleton .",[1],"anchor-recommend .",[1],"title{width:",[0,214],";padding:",[0,32]," ",[0,16],";float:left}\n.",[1],"main-title{width:",[0,112],";height:",[0,30],";margin-bottom:",[0,10],";background:#eee}\n.",[1],"sub-title{width:",[0,214],";height:",[0,26],";background:#eee}\n.",[1],"channel-skeleton .",[1],"anchor-recommend .",[1],"sku{float:left;height:",[0,136],"}\n.",[1],"channel-skeleton .",[1],"anchor-recommend .",[1],"sku .",[1],"sku-item{display:inline-block;width:",[0,136],";height:",[0,136],";background:#eee;border-radius:",[0,20],";box-shadow:0 2px 20px 0 rgba(0,0,0,.08)}\n.",[1],"channel-skeleton .",[1],"anchor-recommend .",[1],"sku .",[1],"sku-item+.",[1],"sku-item{margin-left:",[0,16],"}\n.",[1],"live-room-card{margin:0 ",[0,24]," ",[0,30],";box-sizing:border-box;display:-webkit-flex;display:flex;border-radius:",[0,20],";box-shadow:0 5px 20px 0 rgba(0,0,0,.2);overflow:hidden}\n.",[1],"pic{width:",[0,360],";background:#eee}\n.",[1],"info,.",[1],"pic{height:",[0,360],"}\n.",[1],"info{padding:",[0,26],";width:",[0,340],";box-sizing:border-box}\n.",[1],"info-title{width:100%;height:",[0,84],";margin-bottom:",[0,22],";background:#eee}\n.",[1],"shop-info{width:100%;height:",[0,52],";margin-bottom:10px;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center}\n.",[1],"shop-info .",[1],"avatar{width:",[0,52],";height:",[0,52],";border-radius:50%;margin-right:",[0,10],";background:#eee}\n.",[1],"shop-info .",[1],"name{width:",[0,220],";height:",[0,28],";background:#eee}\n.",[1],"sku-list{display:-webkit-flex;display:flex}\n.",[1],"sku-card{width:",[0,142],";height:",[0,142],";border-radius:",[0,20],";background:#eee}\n.",[1],"sku-card+.",[1],"sku-card{margin-left:",[0,8],"}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/jd_live/static/css/reset.wxss'))__COMMON_STYLESHEETS__['./pages/jd_live/static/css/reset.wxss']=["wx-button{background-color:none;line-height:inherit;height:auto;border-radius:0;font-size:18px;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;background:none}\nwx-button,wx-button:after{border:none}\n.",[1],"button-hover{background-color:none;background:none}\n",];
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
setCssToHead(["[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item\x22]{display:block}\n[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view\x22]{display:block;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/jd_live/app.wxss"})();;__wxAppCode__['pages/jd_live/components/channel/index.skeleton.wxss'] = setCssToHead([[2,"./pages/jd_live/components/channel/index.skeleton.wxss"]],undefined,{path:"./pages/jd_live/components/channel/index.skeleton.wxss"});__wxAppCode__['pages/jd_live/components/channel/liveCardTpl.wxss'] = setCssToHead([],undefined,{path:"./pages/jd_live/components/channel/liveCardTpl.wxss"});__wxAppCode__['pages/jd_live/components/liveRoom/liveRoomTpl.wxss'] = setCssToHead([],undefined,{path:"./pages/jd_live/components/liveRoom/liveRoomTpl.wxss"});__wxAppCode__['pages/jd_live/components/shopBag/product/content/compTpl.wxss'] = setCssToHead([],undefined,{path:"./pages/jd_live/components/shopBag/product/content/compTpl.wxss"});__wxAppCode__['pages/jd_live/pages/search/wrapperTpl.wxss'] = setCssToHead([],undefined,{path:"./pages/jd_live/pages/search/wrapperTpl.wxss"});;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/jd_live/');$gwx83_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_0 || [];
function gz$gwx83_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'withBanner']],[1,'anchor-recommend-wrapper'],[1,'']])
Z([a,[3,'anchor-recommend ^list-item '],[[2,'?:'],[[7],[3,'withBanner']],[1,'anchor-with-banner'],[1,'']]])
Z([3,'anchor-recommend-title'])
Z([3,'main-title'])
Z([3,'main-title-text'])
Z([3,'aspectFill'])
Z([3,'https://privatedomain.storage.jd.com/prod/miniprogram/assets/icon_title.png'])
Z([3,'main-title-img'])
Z(z[5])
Z([3,'https://privatedomain.storage.jd.com/prod/miniprogram/assets/icon_live.png'])
Z([3,'sub-title'])
Z([3,'实物讲解'])
Z([3,'anchor-recommend-skus'])
Z([[7],[3,'skuList']])
Z([3,'sku'])
Z([3,'goToDetail'])
Z([3,'sku-item'])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z([3,'sku-item-img'])
Z(z[5])
Z([[6],[[7],[3,'item']],[3,'indexImage']])
Z([3,'128'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_0=true;
var x=['./pages/jd_live/components/channel/anchorRecommend/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_0_1()
var hG=_n('view')
_rz(z,hG,'class',0,e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',1,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',2,e,s,gg)
var oJ=_n('view')
_rz(z,oJ,'class',3,e,s,gg)
var lK=_mz(z,'image',['class',4,'mode',1,'src',2],[],e,s,gg)
_(oJ,lK)
var aL=_mz(z,'image',['class',7,'mode',1,'src',2],[],e,s,gg)
_(oJ,aL)
_(cI,oJ)
var tM=_n('view')
_rz(z,tM,'class',10,e,s,gg)
var eN=_oz(z,11,e,s,gg)
_(tM,eN)
_(cI,tM)
_(oH,cI)
var bO=_n('view')
_rz(z,bO,'class',12,e,s,gg)
var oP=_v()
_(bO,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_mz(z,'view',['bindtap',15,'class',1,'data-detail',2,'data-position',3],[],fS,oR,gg)
var cW=_mz(z,'jfs-image',['lazyLoad',-1,'class',19,'mode',1,'src',2,'width',3],[],fS,oR,gg)
_(oV,cW)
_(cT,oV)
return cT
}
oP.wxXCkey=4
_2z(z,13,xQ,e,s,gg,oP,'item','index','sku')
_(oH,bO)
_(hG,oH)
_(r,hG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/channel/anchorRecommend/index.wxml'] = [$gwx83_XC_0, './pages/jd_live/components/channel/anchorRecommend/index.wxml'];else __wxAppCode__['pages/jd_live/components/channel/anchorRecommend/index.wxml'] = $gwx83_XC_0( './pages/jd_live/components/channel/anchorRecommend/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/channel/anchorRecommend/index.wxss'] = setCssToHead([".",[1],"anchor-recommend-wrapper{padding-bottom:",[0,24],";background-color:#fff}\n.",[1],"anchor-recommend{position:relative;height:",[0,136],";padding:",[0,24],";background-color:#fff}\n.",[1],"anchor-with-banner{border-radius:0 0 ",[0,24]," ",[0,24],"!important;box-shadow:0 ",[0,10]," ",[0,40]," 0 rgba(0,0,0,.2)}\n.",[1],"anchor-with-banner:before{position:absolute;top:",[0,-60],";left:0;display:block;content:\x22\x22;width:100%;height:",[0,60],";background-color:#fff}\n.",[1],"anchor-recommend-title{display:block;float:left;width:",[0,154],";padding:",[0,8]," 0}\n.",[1],"anchor-recommend-title .",[1],"main-title{font-size:",[0,28],";color:#191919}\n.",[1],"anchor-recommend-title .",[1],"main-title .",[1],"main-title-text{display:block;width:",[0,116],";height:",[0,34],";margin-bottom:",[0,10],"}\n.",[1],"anchor-recommend-title .",[1],"main-title .",[1],"main-title-img{display:block;width:",[0,52],";height:",[0,26],";margin-bottom:",[0,12],"}\n.",[1],"anchor-recommend-title .",[1],"sub-title{font-size:",[0,22],";color:#b2b2b2}\n.",[1],"anchor-recommend-skus{display:block;float:left;height:",[0,136],"}\n.",[1],"anchor-recommend-skus .",[1],"sku-item{position:relative;display:inline-block;width:",[0,128],";height:",[0,128],";margin-right:",[0,12],";overflow:hidden;background:#fff;border-radius:",[0,12],";box-shadow:0 ",[0,5]," ",[0,40]," 0 rgba(0,0,0,.08)}\n.",[1],"anchor-recommend-skus .",[1],"sku-item:last-child{margin-right:0}\n.",[1],"anchor-recommend-skus .",[1],"sku-item-img{position:absolute;top:0;right:0;bottom:0;left:0;display:inline-block;width:",[0,128],";height:",[0,128],";margin:auto;text-align:center}\n",],undefined,{path:"./pages/jd_live/components/channel/anchorRecommend/index.wxss"});
}$gwx83_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_1 || [];
function gz$gwx83_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'banner-container ^list-item'])
Z([3,'live-icon'])
Z([a,[3,'visibility: '],[[2,'?:'],[[7],[3,'showLiveIcon']],[1,'visible'],[1,'hidden']]])
Z([3,'onChange'])
Z([3,'swiper'])
Z([3,'400'])
Z([3,'3000'])
Z([[7],[3,'list']])
Z([3,'bannerId'])
Z([3,'swiper-item'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'bannerId']])
Z([[7],[3,'index']])
Z(z[11])
Z([a,[3,'swiper-item-container '],[[2,'?:'],[[2,'==='],[[7],[3,'current']],[[7],[3,'index']]],[1,'swiper-item-container_active'],[1,'']]])
Z([[2,'!=='],[[7],[3,'current']],[[7],[3,'index']]])
Z([3,'swiper-item-cover'])
Z([3,'onTap'])
Z([3,'swiper-item-image'])
Z(z[10])
Z(z[12])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'indexImage']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'bannerType']],[1,2]],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,1]]])
Z([3,'thumbs-up-number-like'])
Z(z[21])
Z([3,'https://privatedomain.storage.jd.com/prod/miniprogram/anim/liveThumbAnimation_fb98dfef.png'])
Z([3,'thumbs-up-number-thumb'])
Z(z[21])
Z([3,'https://privatedomain.storage.jd.com/prod/miniprogram/assets/banner_icon_like_bda1d4ca.png'])
Z([3,'dot-list'])
Z(z[7])
Z(z[8])
Z([a,[3,'dot '],[[2,'?:'],[[2,'==='],[[7],[3,'current']],[[7],[3,'index']]],[1,'select-dot'],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_1=true;
var x=['./pages/jd_live/components/channel/banner/banner.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_1_1()
var lY=_n('view')
_rz(z,lY,'class',0,e,s,gg)
var aZ=_mz(z,'div',['class',1,'style',1],[],e,s,gg)
_(lY,aZ)
var t1=_mz(z,'swiper',['autoplay',-1,'circular',-1,'bind:change',3,'class',1,'duration',2,'interval',3],[],e,s,gg)
var e2=_v()
_(t1,e2)
var b3=function(x5,o4,o6,gg){
var c8=_mz(z,'swiper-item',['class',9,'data-detail',1,'data-id',2,'data-position',3,'itemId',4],[],x5,o4,gg)
var h9=_n('view')
_rz(z,h9,'class',14,x5,o4,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,15,x5,o4,gg)){o0.wxVkey=1
var oBB=_n('div')
_rz(z,oBB,'class',16,x5,o4,gg)
_(o0,oBB)
}
var lCB=_mz(z,'image',['bind:tap',17,'class',1,'data-detail',2,'data-position',3,'mode',4,'src',5],[],x5,o4,gg)
_(h9,lCB)
var cAB=_v()
_(h9,cAB)
if(_oz(z,23,x5,o4,gg)){cAB.wxVkey=1
var aDB=_mz(z,'image',['class',24,'mode',1,'src',2],[],x5,o4,gg)
_(cAB,aDB)
var tEB=_mz(z,'image',['class',27,'mode',1,'src',2],[],x5,o4,gg)
_(cAB,tEB)
}
o0.wxXCkey=1
cAB.wxXCkey=1
_(c8,h9)
_(o6,c8)
return o6
}
e2.wxXCkey=2
_2z(z,7,b3,e,s,gg,e2,'item','index','bannerId')
_(lY,t1)
var eFB=_n('view')
_rz(z,eFB,'class',30,e,s,gg)
var bGB=_v()
_(eFB,bGB)
var oHB=function(oJB,xIB,fKB,gg){
var hMB=_n('view')
_rz(z,hMB,'class',33,oJB,xIB,gg)
_(fKB,hMB)
return fKB
}
bGB.wxXCkey=2
_2z(z,31,oHB,e,s,gg,bGB,'item','index','bannerId')
_(lY,eFB)
_(r,lY)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/channel/banner/banner.wxml'] = [$gwx83_XC_1, './pages/jd_live/components/channel/banner/banner.wxml'];else __wxAppCode__['pages/jd_live/components/channel/banner/banner.wxml'] = $gwx83_XC_1( './pages/jd_live/components/channel/banner/banner.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/channel/banner/banner.wxss'] = setCssToHead([".",[1],"banner-container{position:relative;z-index:9}\n.",[1],"live-icon{position:absolute;left:",[0,20],";top:",[0,36],";width:",[0,56],";height:",[0,56],";z-index:999;background:hsla(0,0%,100%,.9) url(https://privatedomain.storage.jd.com/prod/miniprogram/anim/bannerliveAnimation-no-bg_cbe434aa.png) 50%/cover no-repeat;border-radius:",[0,10],"}\n.",[1],"swiper{position:relative;width:",[0,750],";height:",[0,265],";text-align:center}\n.",[1],"swiper-item{position:relative;width:",[0,594],"!important;height:",[0,242],"!important;border-radius:",[0,20],"}\n.",[1],"swiper-item-container{width:",[0,534],"!important;height:100%;background:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/banner-empty_1cd66ff2.png) 50%/98% 98% no-repeat;border-radius:",[0,20],";-webkit-transform:scale(.8);transform:scale(.8);transition:-webkit-transform .5s;transition:transform .5s;transition:transform .5s,-webkit-transform .5s}\n.",[1],"swiper-item-container_active{float:right;-webkit-transform:scale(1);transform:scale(1)}\n.",[1],"swiper-item-cover{position:absolute;left:0;top:0;width:100%;height:100%;background:rgba(0,0,0,.3);border-radius:",[0,20],";z-index:999}\n.",[1],"swiper-item-image{width:",[0,534],";height:",[0,242],";border-radius:",[0,20],";overflow:hidden}\n.",[1],"banner-info{position:absolute;bottom:",[0,26],";left:",[0,40],";transition:all .5s}\n.",[1],"live-title,.",[1],"live-username{color:#fff;display:block;max-width:",[0,330],";text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"live-title{font-size:",[0,28],";font-weight:500}\n.",[1],"live-username{font-size:",[0,22],";font-size:200}\n.",[1],"thumbs-up-number-like{position:absolute;right:",[0,24],";bottom:",[0,84],";width:",[0,60],";height:",[0,180],"}\n.",[1],"thumbs-up-number-thumb{position:absolute;right:",[0,26],";bottom:",[0,26],";width:",[0,56],";height:",[0,56],"}\n.",[1],"dot-list{position:absolute;bottom:",[0,22],";left:50%;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"dot-list\x3e.",[1],"dot{display:inline-block;width:",[0,16],";height:",[0,6],";border-radius:",[0,3],";background:rgba(0,0,0,.2);margin-right:",[0,8],"}\n.",[1],"dot-list\x3e.",[1],"select-dot{background:#fff;width:",[0,24],";border-radius:",[0,3],"}\n",],undefined,{path:"./pages/jd_live/components/channel/banner/banner.wxss"});
}$gwx83_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
}$gwx83_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_3 || [];
function gz$gwx83_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'live-list-item ^list-item'])
Z([3,'jumpTo'])
Z([3,'liveroom-card'])
Z([3,'liveroom-card-title'])
Z([3,'title-text'])
Z([a,[[6],[[7],[3,'data']],[3,'title']]])
Z([[2,'&&'],[[6],[[7],[3,'data']],[3,'benefitTag']],[[6],[[6],[[7],[3,'data']],[3,'benefitTag']],[3,'tagIcon']]])
Z([3,'benefit-tag'])
Z([3,'benefit-tag-image'])
Z([3,'aspectFit'])
Z([[6],[[6],[[7],[3,'data']],[3,'benefitTag']],[3,'tagIcon']])
Z([3,'liveroom-card-cover'])
Z([3,'preload'])
Z([[6],[[7],[3,'data']],[3,'blurredImg']])
Z([3,'cover-image'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'data']],[3,'indexImage']])
Z([3,'252'])
Z([a,[3,'view-number-'],[[6],[[7],[3,'data']],[3,'status']]])
Z([3,'view-number-img'])
Z([3,'view-number-text'])
Z([a,[[12],[[6],[[7],[3,'format']],[3,'numberWithW']],[[5],[[6],[[7],[3,'data']],[3,'pv']]]],[3,'观看']])
Z([[2,'==='],[[6],[[7],[3,'data']],[3,'status']],[1,1]])
Z([3,'thumbs-up-number'])
Z([3,'thumbs-up-number-like'])
Z(z[15])
Z([3,'https://privatedomain.storage.jd.com/prod/miniprogram/anim/liveThumbAnimation_fb98dfef.png'])
Z([3,'thumbs-up-number-thumb'])
Z(z[15])
Z([3,'https://privatedomain.storage.jd.com/prod/miniprogram/assets/banner_icon_like_bda1d4ca.png'])
Z([[6],[[7],[3,'data']],[3,'micLinkType']])
Z([3,'mike'])
Z([a,[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'data']],[3,'micLinkType']],[1,'0']],[1,'连麦中'],[1,'PK连麦中']],[3,' ']])
Z([3,'liveroom-card-info'])
Z([[2,'&&'],[[6],[[7],[3,'data']],[3,'skus']],[[6],[[6],[[7],[3,'data']],[3,'skus']],[3,'length']]])
Z([3,'sku-list'])
Z([[12],[[6],[[7],[3,'format']],[3,'sliceArray']],[[5],[[5],[[6],[[7],[3,'data']],[3,'skus']]],[1,3]]])
Z([3,'sku'])
Z([3,'sku-item'])
Z([3,'sku-item-bg'])
Z(z[15])
Z([[6],[[7],[3,'item']],[3,'img']])
Z([3,'118'])
Z([[6],[[7],[3,'item']],[3,'historyLowestTag']])
Z([3,'history-lowest-tag'])
Z([a,[[6],[[7],[3,'item']],[3,'historyLowestTag']]])
Z([3,'sku-item-price'])
Z([a,[[6],[[7],[3,'item']],[3,'price']]])
Z([3,'sku-list_empty'])
Z([3,'empty-content'])
Z([3,'empty-content-bg'])
Z(z[15])
Z([3,'https://storage.360buyimg.com/privatedomain/prod/mini-live/img/InStock.png'])
Z([3,'empty-content-text'])
Z([3,'备货中'])
Z([3,'shop-info'])
Z([3,'shop-avatar'])
Z([3,'shop-avatar-image'])
Z(z[9])
Z([[6],[[7],[3,'data']],[3,'userPic']])
Z([3,'48'])
Z([[6],[[7],[3,'data']],[3,'userName']])
Z([3,'shop-name'])
Z([a,[[6],[[7],[3,'data']],[3,'userName']]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_3=true;
var x=['./pages/jd_live/components/channel/live-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_3_1()
var b9B=_n('view')
_rz(z,b9B,'class',0,e,s,gg)
var o0B=_mz(z,'view',['bind:tap',1,'class',1],[],e,s,gg)
var xAC=_n('view')
_rz(z,xAC,'class',3,e,s,gg)
var fCC=_n('span')
_rz(z,fCC,'class',4,e,s,gg)
var cDC=_oz(z,5,e,s,gg)
_(fCC,cDC)
_(xAC,fCC)
var oBC=_v()
_(xAC,oBC)
if(_oz(z,6,e,s,gg)){oBC.wxVkey=1
var hEC=_n('span')
_rz(z,hEC,'class',7,e,s,gg)
var oFC=_mz(z,'image',['class',8,'mode',1,'src',2],[],e,s,gg)
_(hEC,oFC)
_(oBC,hEC)
}
oBC.wxXCkey=1
_(o0B,xAC)
var cGC=_n('view')
_rz(z,cGC,'class',11,e,s,gg)
var aJC=_mz(z,'image',['lazyLoad',-1,'class',12,'src',1],[],e,s,gg)
_(cGC,aJC)
var tKC=_mz(z,'jfs-image',['lazyLoad',-1,'class',14,'mode',1,'src',2,'width',3],[],e,s,gg)
_(cGC,tKC)
var eLC=_n('view')
_rz(z,eLC,'class',18,e,s,gg)
var bMC=_n('view')
_rz(z,bMC,'class',19,e,s,gg)
_(eLC,bMC)
var oNC=_n('span')
_rz(z,oNC,'class',20,e,s,gg)
var xOC=_oz(z,21,e,s,gg)
_(oNC,xOC)
_(eLC,oNC)
_(cGC,eLC)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,22,e,s,gg)){oHC.wxVkey=1
var oPC=_n('view')
_rz(z,oPC,'class',23,e,s,gg)
var fQC=_mz(z,'image',['lazyLoad',-1,'class',24,'mode',1,'src',2],[],e,s,gg)
_(oPC,fQC)
var cRC=_mz(z,'image',['lazyLoad',-1,'class',27,'mode',1,'src',2],[],e,s,gg)
_(oPC,cRC)
_(oHC,oPC)
}
var lIC=_v()
_(cGC,lIC)
if(_oz(z,30,e,s,gg)){lIC.wxVkey=1
var hSC=_n('view')
_rz(z,hSC,'class',31,e,s,gg)
var oTC=_oz(z,32,e,s,gg)
_(hSC,oTC)
_(lIC,hSC)
}
oHC.wxXCkey=1
lIC.wxXCkey=1
_(o0B,cGC)
var cUC=_n('view')
_rz(z,cUC,'class',33,e,s,gg)
var oVC=_v()
_(cUC,oVC)
if(_oz(z,34,e,s,gg)){oVC.wxVkey=1
var lWC=_n('view')
_rz(z,lWC,'class',35,e,s,gg)
var aXC=_v()
_(lWC,aXC)
var tYC=function(b1C,eZC,o2C,gg){
var o4C=_n('span')
_rz(z,o4C,'class',38,b1C,eZC,gg)
var c6C=_mz(z,'jfs-image',['lazyLoad',-1,'class',39,'mode',1,'src',2,'width',3],[],b1C,eZC,gg)
_(o4C,c6C)
var f5C=_v()
_(o4C,f5C)
if(_oz(z,43,b1C,eZC,gg)){f5C.wxVkey=1
var h7C=_n('span')
_rz(z,h7C,'class',44,b1C,eZC,gg)
var o8C=_oz(z,45,b1C,eZC,gg)
_(h7C,o8C)
_(f5C,h7C)
}
var c9C=_n('span')
_rz(z,c9C,'class',46,b1C,eZC,gg)
var o0C=_oz(z,47,b1C,eZC,gg)
_(c9C,o0C)
_(o4C,c9C)
f5C.wxXCkey=1
_(o2C,o4C)
return o2C
}
aXC.wxXCkey=4
_2z(z,36,tYC,e,s,gg,aXC,'item','index','sku')
_(oVC,lWC)
}
else{oVC.wxVkey=2
var lAD=_n('view')
_rz(z,lAD,'class',48,e,s,gg)
var aBD=_n('span')
_rz(z,aBD,'class',49,e,s,gg)
var tCD=_mz(z,'image',['lazyLoad',-1,'class',50,'mode',1,'src',2],[],e,s,gg)
_(aBD,tCD)
var eDD=_n('span')
_rz(z,eDD,'class',53,e,s,gg)
var bED=_oz(z,54,e,s,gg)
_(eDD,bED)
_(aBD,eDD)
_(lAD,aBD)
_(oVC,lAD)
}
var oFD=_n('view')
_rz(z,oFD,'class',55,e,s,gg)
var oHD=_n('span')
_rz(z,oHD,'class',56,e,s,gg)
var fID=_mz(z,'jfs-image',['lazyLoad',-1,'class',57,'mode',1,'src',2,'width',3],[],e,s,gg)
_(oHD,fID)
_(oFD,oHD)
var xGD=_v()
_(oFD,xGD)
if(_oz(z,61,e,s,gg)){xGD.wxVkey=1
var cJD=_n('span')
_rz(z,cJD,'class',62,e,s,gg)
var hKD=_oz(z,63,e,s,gg)
_(cJD,hKD)
_(xGD,cJD)
}
xGD.wxXCkey=1
_(cUC,oFD)
oVC.wxXCkey=1
oVC.wxXCkey=3
_(o0B,cUC)
_(b9B,o0B)
_(r,b9B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/channel/live-card/index.wxml'] = [$gwx83_XC_3, './pages/jd_live/components/channel/live-card/index.wxml'];else __wxAppCode__['pages/jd_live/components/channel/live-card/index.wxml'] = $gwx83_XC_3( './pages/jd_live/components/channel/live-card/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/channel/live-card/index.wxss'] = setCssToHead([".",[1],"live-list-item{background:#fff;padding:0 ",[0,24]," ",[0,24],"}\n.",[1],"liveroom-card{overflow:hidden;background:#fff;height:",[0,375],";border-radius:",[0,20],";box-shadow:0 ",[0,10]," ",[0,40]," 0 rgba(0,0,0,.2)}\n.",[1],"liveroom-card-title{position:relative;margin-bottom:",[0,20],";text-indent:",[0,24],";height:",[0,76],";font-size:",[0,28],";line-height:",[0,76],";color:#262626}\n.",[1],"liveroom-card-title .",[1],"title-text{display:block;width:",[0,550],";overflow:hidden;white-space:nowrap;text-overflow:ellipsis}\n.",[1],"liveroom-card-title:after{display:block;content:\x22\x22;width:",[0,702],";height:",[0,20],";background:url(https://storage.360buyimg.com/privatedomain/prod/mini-live/img/partingLine.png) 50%/contain no-repeat}\n.",[1],"liveroom-card-title .",[1],"benefit-tag{position:absolute;top:",[0,10],";right:",[0,18],";display:block;width:",[0,120],";height:",[0,56],"}\n.",[1],"liveroom-card-title .",[1],"benefit-tag .",[1],"benefit-tag-image{position:absolute;top:0;left:0;height:100%;width:100%}\n.",[1],"liveroom-card-cover{margin:0 ",[0,24]," ",[0,24],";position:relative;float:left;width:",[0,252],";height:",[0,252],";overflow:hidden}\n.",[1],"liveroom-card-cover .",[1],"cover-image{width:100%;height:100%;object-fit:cover;border-radius:",[0,12],"}\n.",[1],"liveroom-card-cover .",[1],"view-number-1{position:absolute;top:",[0,12],";left:",[0,12],";height:",[0,30],";overflow:hidden;color:#fff;background-color:rgba(0,0,0,.3);border-radius:",[0,100],"}\n.",[1],"liveroom-card-cover .",[1],"view-number-1 .",[1],"view-number-img{position:relative;display:inline-block;width:",[0,44],";height:",[0,30],";text-align:center;vertical-align:top;background:linear-gradient(#ff6047,#f70024);border-radius:",[0,100]," 0 ",[0,100]," ",[0,100],"}\n.",[1],"liveroom-card-cover .",[1],"view-number-1 .",[1],"view-number-img:after{content:\x22\x22;display:inline-block;width:",[0,24],";height:",[0,30],";background:url(https://privatedomain.storage.jd.com/prod/miniprogram/anim/livingCard_45bf81e0.png) top/contain no-repeat}\n.",[1],"liveroom-card-cover .",[1],"view-number-3{position:absolute;top:",[0,12],";left:",[0,12],";height:",[0,30],";overflow:hidden;color:#fff;background-color:rgba(0,0,0,.3);border-radius:",[0,100],"}\n.",[1],"liveroom-card-cover .",[1],"view-number-3 .",[1],"view-number-img{display:inline-block;vertical-align:top;width:",[0,52],";height:",[0,30],";font-size:",[0,20],";line-height:",[0,30],";text-align:center;background:linear-gradient(#9671ff,#4f29b9)}\n.",[1],"liveroom-card-cover .",[1],"view-number-3 .",[1],"view-number-img:after{content:\x22回放\x22;background:none;width:auto;height:auto}\n.",[1],"liveroom-card-cover .",[1],"view-number-text{display:inline-block;height:",[0,30],";font-size:",[0,20],";line-height:",[0,30],";text-indent:",[0,6],";vertical-align:top;padding-right:",[0,10],"}\n.",[1],"liveroom-card-cover .",[1],"thumbs-up-number{text-align:center}\n.",[1],"liveroom-card-cover .",[1],"thumbs-up-number-like{position:absolute;right:",[0,3],";bottom:",[0,48],";width:",[0,60],";height:",[0,138],"}\n.",[1],"liveroom-card-cover .",[1],"thumbs-up-number-thumb{position:absolute;right:",[0,12],";bottom:",[0,12],";width:",[0,40],";height:",[0,40],"}\n.",[1],"liveroom-card-cover .",[1],"thumbs-up-number .",[1],"thumbs-up-number-text{position:absolute;right:0;bottom:",[0,16],";width:",[0,92],";font-size:",[0,20],";color:#fff;text-shadow:0 ",[0,2]," ",[0,6]," rgba(0,0,0,.5)}\n.",[1],"liveroom-card-cover .",[1],"mike{position:absolute;top:",[0,50],";left:",[0,12],";padding:",[0,5]," ",[0,8],";font-size:",[0,20],";text-indent:",[0,16],";font-weight:400;color:#fff;background-color:rgba(0,0,0,.3);border-radius:",[0,18],"}\n.",[1],"liveroom-card-cover .",[1],"mike:before{position:absolute;top:50%;left:",[0,8],";-webkit-transform:translateY(-50%);transform:translateY(-50%);content:\x22\x22;width:",[0,6],";height:",[0,6],";background-color:#f71129}\n.",[1],"liveroom-card-info{position:relative;box-sizing:border-box;float:left;width:",[0,378],";height:auto}\n.",[1],"liveroom-card .",[1],"sku-list,.",[1],"liveroom-card .",[1],"sku-list_empty{min-height:",[0,182],";margin-bottom:",[0,20],"}\n.",[1],"liveroom-card .",[1],"sku-list .",[1],"sku-item,.",[1],"liveroom-card .",[1],"sku-list_empty .",[1],"empty-content{position:relative;display:inline-block;vertical-align:top;width:",[0,118],";height:auto;border-radius:",[0,20],";margin-right:",[0,12],"}\n.",[1],"liveroom-card .",[1],"sku-list .",[1],"sku-item:last-child{margin-right:0}\n.",[1],"liveroom-card .",[1],"sku-list .",[1],"sku-item .",[1],"sku-item-bg,.",[1],"liveroom-card .",[1],"sku-list_empty .",[1],"empty-content .",[1],"empty-content-bg{margin:",[0,12]," 0 0;width:",[0,118],";height:",[0,118],";border-radius:",[0,12],";overflow:hidden;white-space:nowrap;text-overflow:ellipsis}\n.",[1],"liveroom-card .",[1],"sku-list .",[1],"sku-item .",[1],"history-lowest-tag{position:absolute;top:",[0,102],";left:0;width:",[0,118],";height:",[0,28],";line-height:",[0,28],";background:rgba(0,0,0,.5);font-size:",[0,20],";text-align:center;color:#fff;text-shadow:0 2px 4px rgba(0,0,0,.3);border-radius:0 0 ",[0,12]," ",[0,12],";white-space:nowrap;text-overflow:ellipsis;overflow:hidden}\n.",[1],"liveroom-card .",[1],"sku-list .",[1],"sku-item .",[1],"sku-item-price,.",[1],"liveroom-card .",[1],"sku-list_empty .",[1],"empty-content .",[1],"empty-content-text{display:block;width:100%;text-align:center;font-size:",[0,26],";line-height:1.2;font-family:JDZH-Regular;font-weight:400;color:#262626}\n.",[1],"liveroom-card-info .",[1],"shop-info .",[1],"shop-avatar{display:inline-block;width:",[0,48],";height:",[0,48],";margin-right:",[0,10],";overflow:hidden;vertical-align:top;border-radius:50%;border:",[0,1]," solid #eee;background-size:cover}\n.",[1],"liveroom-card-info .",[1],"shop-info .",[1],"shop-avatar .",[1],"shop-avatar-image{width:100%;height:100%}\n.",[1],"liveroom-card-info .",[1],"shop-info .",[1],"shop-name{display:inline-block;width:",[0,250],";height:",[0,48],";overflow:hidden;font-size:",[0,22],";line-height:",[0,48],";color:#b2b2b2;text-overflow:ellipsis;white-space:nowrap;vertical-align:top}\n.",[1],"preload{width:0;height:0}\n",],undefined,{path:"./pages/jd_live/components/channel/live-card/index.wxss"});
}$gwx83_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_4 || [];
function gz$gwx83_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'batchSetRecycleData']])
Z([3,'onScrollToLower'])
Z([3,'live-list'])
Z([[7],[3,'height']])
Z([3,'recycleId'])
Z([3,'none'])
Z([[7],[3,'refresherEnabled']])
Z([[7],[3,'refresherTriggered']])
Z([[7],[3,'scrollTop']])
Z([3,'refresher'])
Z(z[9])
Z(z[7])
Z([3,'更新中...'])
Z([[7],[3,'canRefresher']])
Z([3,'松手更新'])
Z([3,'下拉刷新'])
Z([[2,'||'],[[7],[3,'showLoading']],[[7],[3,'showFinish']]])
Z([3,'loading-text'])
Z([3,'after'])
Z([[7],[3,'showLoading']])
Z([3,'加载中...'])
Z([[2,'&&'],[[7],[3,'showFinish']],[[2,'!'],[[7],[3,'showLoading']]]])
Z([3,'no-more'])
Z([3,'no-more-image'])
Z([3,'aspectFill'])
Z([3,'https://storage.360buyimg.com/privatedomain/prod/mini-live/img/noMoreeJoy.png'])
Z([3,'没有更多啦~'])
Z([[7],[3,'recycleList']])
Z([3,'cardId'])
Z([3,'onExposure'])
Z([a,[3,'type-'],[[6],[[7],[3,'item']],[3,'templateType']],[3,' recycle-item item-'],[[6],[[7],[3,'item']],[3,'__index__']]])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'templateType']],[1,1]],[[2,'==='],[[6],[[7],[3,'item']],[3,'templateType']],[1,3]]])
Z([3,'live-list-item'])
Z([[6],[[7],[3,'item']],[3,'data']])
Z(z[30][4])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'templateType']],[1,9]])
Z(z[30][4])
Z([[6],[[7],[3,'item']],[3,'list']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'templateType']],[1,4]],[[2,'>='],[[6],[[6],[[7],[3,'item']],[3,'skuList']],[3,'length']],[1,4]]])
Z(z[30][4])
Z([[12],[[6],[[7],[3,'format']],[3,'sliceArray']],[[5],[[5],[[6],[[7],[3,'item']],[3,'skuList']]],[1,4]]])
Z([[7],[3,'hasBanner']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_4=true;
var x=['./pages/jd_live/components/channel/liveList/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_4_1()
var cMD=_mz(z,'recycle-view',['enableBackToTop',-1,'scrollWithAnimation',-1,'batch',0,'bindscrolltolower',1,'class',1,'height',2,'id',3,'refresherDefaultStyle',4,'refresherEnabled',5,'refresherTriggered',6,'scrollTop',7],[],e,s,gg)
var lOD=_mz(z,'view',['class',9,'slot',1],[],e,s,gg)
var aPD=_v()
_(lOD,aPD)
if(_oz(z,11,e,s,gg)){aPD.wxVkey=1
var tQD=_oz(z,12,e,s,gg)
_(aPD,tQD)
}
else if(_oz(z,13,e,s,gg)){aPD.wxVkey=2
var eRD=_oz(z,14,e,s,gg)
_(aPD,eRD)
}
else{aPD.wxVkey=3
var bSD=_oz(z,15,e,s,gg)
_(aPD,bSD)
}
aPD.wxXCkey=1
_(cMD,lOD)
var oND=_v()
_(cMD,oND)
if(_oz(z,16,e,s,gg)){oND.wxVkey=1
var oTD=_mz(z,'view',['class',17,'slot',1],[],e,s,gg)
var xUD=_v()
_(oTD,xUD)
if(_oz(z,19,e,s,gg)){xUD.wxVkey=1
var fWD=_n('text')
var cXD=_oz(z,20,e,s,gg)
_(fWD,cXD)
_(xUD,fWD)
}
var oVD=_v()
_(oTD,oVD)
if(_oz(z,21,e,s,gg)){oVD.wxVkey=1
var hYD=_n('view')
_rz(z,hYD,'class',22,e,s,gg)
var oZD=_mz(z,'image',['class',23,'mode',1,'src',2],[],e,s,gg)
_(hYD,oZD)
var c1D=_n('text')
var o2D=_oz(z,26,e,s,gg)
_(c1D,o2D)
_(hYD,c1D)
_(oVD,hYD)
}
xUD.wxXCkey=1
oVD.wxXCkey=1
_(oND,oTD)
}
var l3D=_v()
_(cMD,l3D)
var a4D=function(e6D,t5D,b7D,gg){
var x9D=_mz(z,'recycle-item',['bind:exposure',29,'class',1],[],e6D,t5D,gg)
var o0D=_v()
_(x9D,o0D)
if(_oz(z,31,e6D,t5D,gg)){o0D.wxVkey=1
var hCE=_mz(z,'liveroom-card',['class',32,'data',1,'floor',2],[],e6D,t5D,gg)
_(o0D,hCE)
}
var fAE=_v()
_(x9D,fAE)
if(_oz(z,35,e6D,t5D,gg)){fAE.wxVkey=1
var oDE=_mz(z,'banner',['floor',36,'list',1],[],e6D,t5D,gg)
_(fAE,oDE)
}
var cBE=_v()
_(x9D,cBE)
if(_oz(z,38,e6D,t5D,gg)){cBE.wxVkey=1
var cEE=_mz(z,'anchor',['floor',39,'skuList',1,'withBanner',2],[],e6D,t5D,gg)
_(cBE,cEE)
}
o0D.wxXCkey=1
o0D.wxXCkey=3
fAE.wxXCkey=1
fAE.wxXCkey=3
cBE.wxXCkey=1
cBE.wxXCkey=3
_(b7D,x9D)
return b7D
}
l3D.wxXCkey=4
_2z(z,27,a4D,e,s,gg,l3D,'item','index','cardId')
oND.wxXCkey=1
_(r,cMD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/channel/liveList/index.wxml'] = [$gwx83_XC_4, './pages/jd_live/components/channel/liveList/index.wxml'];else __wxAppCode__['pages/jd_live/components/channel/liveList/index.wxml'] = $gwx83_XC_4( './pages/jd_live/components/channel/liveList/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/channel/liveList/index.wxss'] = setCssToHead([".",[1],"live-list{position:relative;font-size:",[0,30],"}\n.",[1],"live-list ::-webkit-scrollbar{display:none}\n.",[1],"refresher{position:absolute;color:#fff;text-align:center;width:100%;bottom:10px;font-size:12px}\n.",[1],"item-0:not(.",[1],"type-9) .",[1],"list-item,.",[1],"type-9.",[1],"item-0+.",[1],"type-1 .",[1],"list-item,.",[1],"type-9.",[1],"item-0+.",[1],"type-3 .",[1],"list-item,.",[1],"type-9.",[1],"item-0+.",[1],"type-4 .",[1],"list-item{border-radius:",[0,20]," ",[0,20]," 0 0;padding-top:",[0,24],"}\n.",[1],"loading-text,.",[1],"type-9:not(.",[1],"item-0) .",[1],"list-item{background-color:#fff}\n.",[1],"loading-text{width:100%;min-height:40px;text-align:center;line-height:20px;font-size:14px;color:#ccc}\n.",[1],"no-more{height:92px}\n.",[1],"no-more-image{margin:0 auto 4px;display:block;width:80px;height:50px}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/jd_live/components/channel/liveList/index.wxss:1:57)",{path:"./pages/jd_live/components/channel/liveList/index.wxss"});
}$gwx83_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_5 || [];
function gz$gwx83_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'error-modal'])
Z([3,'err-msg'])
Z([a,[[7],[3,'errMsg']]])
Z([3,'btn-group'])
Z([[7],[3,'showReload']])
Z([3,'reload'])
Z([3,'btn'])
Z([3,'重新加载\n    '])
Z([[7],[3,'showBack']])
Z([3,'back'])
Z(z[6])
Z([3,'返回\n    '])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_5=true;
var x=['./pages/jd_live/components/common/error/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_5_1()
var lGE=_n('view')
_rz(z,lGE,'class',0,e,s,gg)
var aHE=_n('view')
_rz(z,aHE,'class',1,e,s,gg)
var tIE=_oz(z,2,e,s,gg)
_(aHE,tIE)
_(lGE,aHE)
var eJE=_n('view')
_rz(z,eJE,'class',3,e,s,gg)
var bKE=_v()
_(eJE,bKE)
if(_oz(z,4,e,s,gg)){bKE.wxVkey=1
var xME=_mz(z,'button',['bindtap',5,'class',1],[],e,s,gg)
var oNE=_oz(z,7,e,s,gg)
_(xME,oNE)
_(bKE,xME)
}
var oLE=_v()
_(eJE,oLE)
if(_oz(z,8,e,s,gg)){oLE.wxVkey=1
var fOE=_mz(z,'button',['bindtap',9,'class',1],[],e,s,gg)
var cPE=_oz(z,11,e,s,gg)
_(fOE,cPE)
_(oLE,fOE)
}
bKE.wxXCkey=1
oLE.wxXCkey=1
_(lGE,eJE)
_(r,lGE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/error/index.wxml'] = [$gwx83_XC_5, './pages/jd_live/components/common/error/index.wxml'];else __wxAppCode__['pages/jd_live/components/common/error/index.wxml'] = $gwx83_XC_5( './pages/jd_live/components/common/error/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/common/error/index.wxss'] = setCssToHead([".",[1],"error-modal{position:absolute;left:0;top:0;right:0;bottom:0;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;-webkit-flex-direction:column;flex-direction:column;background:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/bg.jpg);background-size:100% 100%;background-repeat:no-repeat;padding:24px;text-align:center}\n.",[1],"err-msg{color:#fff}\n.",[1],"btn-group{display:-webkit-flex;display:flex;margin-top:28px}\n.",[1],"btn{width:130px;height:36px;color:#fff;background-color:transparent;border:1px solid #fff;border-radius:",[0,35],";font-size:14px}\n.",[1],"btn+.",[1],"btn{margin-left:",[0,38],"}\n",],undefined,{path:"./pages/jd_live/components/common/error/index.wxss"});
}$gwx83_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_6 || [];
function gz$gwx83_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[6],[[7],[3,'skuList']],[3,'length']]]])
Z([3,'emptyPage'])
Z([3,'emptyText'])
Z([3,'主播还未上传宝贝哟~'])
Z([[7],[3,'batchSetRecycleData']])
Z([3,'product-inner'])
Z([[7],[3,'height']])
Z([a,[3,'exclusive-price-'],[[7],[3,'liveId']]])
Z([1,false])
Z([[7],[3,'scrollToIndex']])
Z([[7],[3,'recycleItems']])
Z([3,'sku'])
Z([[7],[3,'fixedNotice']])
Z([[6],[[7],[3,'item']],[3,'__index__']])
Z([[7],[3,'item']])
Z([[7],[3,'whiteBg']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_6=true;
var x=['./pages/jd_live/components/common/exclusive-price-panel/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_6_1()
var oRE=_n('view')
_rz(z,oRE,'class',0,e,s,gg)
var cSE=_v()
_(oRE,cSE)
if(_oz(z,1,e,s,gg)){cSE.wxVkey=1
var oTE=_n('view')
_rz(z,oTE,'class',2,e,s,gg)
var lUE=_n('span')
_rz(z,lUE,'class',3,e,s,gg)
var aVE=_oz(z,4,e,s,gg)
_(lUE,aVE)
_(oTE,lUE)
_(cSE,oTE)
}
var tWE=_mz(z,'recycle-view',['scrollWithAnimation',-1,'scrollY',-1,'batch',5,'class',1,'height',2,'id',3,'refresherEnabled',4,'scrollToIndex',5],[],e,s,gg)
var eXE=_v()
_(tWE,eXE)
var bYE=function(x1E,oZE,o2E,gg){
var c4E=_n('recycle-item')
var h5E=_mz(z,'snapup-product',['fixedNotice',13,'position',1,'product',2,'whiteBg',3],[],x1E,oZE,gg)
_(c4E,h5E)
_(o2E,c4E)
return o2E
}
eXE.wxXCkey=4
_2z(z,11,bYE,e,s,gg,eXE,'item','index','sku')
_(oRE,tWE)
cSE.wxXCkey=1
_(r,oRE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/exclusive-price-panel/index.wxml'] = [$gwx83_XC_6, './pages/jd_live/components/common/exclusive-price-panel/index.wxml'];else __wxAppCode__['pages/jd_live/components/common/exclusive-price-panel/index.wxml'] = $gwx83_XC_6( './pages/jd_live/components/common/exclusive-price-panel/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/common/exclusive-price-panel/index.wxss'] = setCssToHead([".",[1],"container{position:absolute;width:100%;z-index:12;top:0;bottom:0;border-radius:10px 10px 0 0}\n.",[1],"container .",[1],"product-inner{position:absolute;top:0;right:0;bottom:0;left:0}\n.",[1],"container .",[1],"emptyPage{width:208px;height:110px;left:50%;top:50%;background:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/emptydog.png) no-repeat;background-size:100% 100%;position:absolute;margin-left:-104px;margin-top:-80px}\n.",[1],"container .",[1],"emptyPage .",[1],"emptyText{display:block;padding-top:125px;font-size:13px;color:#999;text-align:center}\n",],undefined,{path:"./pages/jd_live/components/common/exclusive-price-panel/index.wxss"});
}$gwx83_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_7 || [];
function gz$gwx83_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'image'])
Z([[7],[3,'finishLoadFlag']])
Z([[7],[3,'mode']])
Z([[7],[3,'defaultImage']])
Z([3,'finishLoad'])
Z(z[0])
Z([[2,'!'],[[7],[3,'finishLoadFlag']]])
Z(z[2])
Z([[7],[3,'originalImage']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_7=true;
var x=['./pages/jd_live/components/common/image-loader/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_7_1()
var c7E=_mz(z,'image',['class',0,'hidden',1,'mode',1,'src',2],[],e,s,gg)
_(r,c7E)
var o8E=_mz(z,'image',['bindload',4,'class',1,'hidden',2,'mode',3,'src',4],[],e,s,gg)
_(r,o8E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/image-loader/index.wxml'] = [$gwx83_XC_7, './pages/jd_live/components/common/image-loader/index.wxml'];else __wxAppCode__['pages/jd_live/components/common/image-loader/index.wxml'] = $gwx83_XC_7( './pages/jd_live/components/common/image-loader/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/common/image-loader/index.wxss'] = setCssToHead([".",[1],"image{width:100%;height:100%}\n",],undefined,{path:"./pages/jd_live/components/common/image-loader/index.wxss"});
}$gwx83_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_8 || [];
function gz$gwx83_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'finishLoadFlag']]])
Z([3,'class'])
Z([[7],[3,'mode']])
Z([3,'https://privatedomain.storage.jd.com/prod/miniprogram/assets/imgloading.png'])
Z([3,'onError'])
Z([3,'finishLoad'])
Z(z[1])
Z(z[0])
Z(z[2])
Z([[7],[3,'displaySrc']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_8=true;
var x=['./pages/jd_live/components/common/jfs-image/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_8_1()
var a0E=_v()
_(r,a0E)
if(_oz(z,0,e,s,gg)){a0E.wxVkey=1
var tAF=_mz(z,'image',['class',1,'mode',1,'src',2],[],e,s,gg)
_(a0E,tAF)
}
var eBF=_mz(z,'image',['lazyLoad',-1,'binderror',4,'bindload',1,'class',2,'hidden',3,'mode',4,'src',5],[],e,s,gg)
_(r,eBF)
a0E.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/jfs-image/index.wxml'] = [$gwx83_XC_8, './pages/jd_live/components/common/jfs-image/index.wxml'];else __wxAppCode__['pages/jd_live/components/common/jfs-image/index.wxml'] = $gwx83_XC_8( './pages/jd_live/components/common/jfs-image/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/common/jfs-image/index.wxss'] = setCssToHead([],undefined,{path:"./pages/jd_live/components/common/jfs-image/index.wxss"});
}$gwx83_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_9 || [];
function gz$gwx83_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'load-bg'])
Z([[7],[3,'hide']])
Z([3,'https://privatedomain.storage.jd.com/prod/miniprogram/assets/bg_27ecd880.png'])
Z([[7],[3,'poster']])
Z([3,'loading'])
Z([3,'aspectFit'])
Z([3,'https://storage.360buyimg.com/privatedomain/prod/miniprogram/assets/loading.gif'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_9=true;
var x=['./pages/jd_live/components/common/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_9_1()
var oDF=_mz(z,'view',['class',0,'hidden',1],[],e,s,gg)
var xEF=_mz(z,'image-loader',['defaultImage',2,'originalImage',1],[],e,s,gg)
_(oDF,xEF)
var oFF=_mz(z,'image',['class',4,'mode',1,'src',2],[],e,s,gg)
_(oDF,oFF)
_(r,oDF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/loading/index.wxml'] = [$gwx83_XC_9, './pages/jd_live/components/common/loading/index.wxml'];else __wxAppCode__['pages/jd_live/components/common/loading/index.wxml'] = $gwx83_XC_9( './pages/jd_live/components/common/loading/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/common/loading/index.wxss'] = setCssToHead([".",[1],"load-bg{top:0;right:0;bottom:0;left:0;height:100vh;width:100%;overflow-y:auto;font-size:0;-webkit-overflow-scrolling:touch;background-position:50% 50%;background-size:cover}\n.",[1],"load-bg,.",[1],"loading{position:absolute;z-index:1000}\n.",[1],"loading{top:50%;left:50%;width:100px;height:40px;margin:-25px 0 0 -50px}\n",],undefined,{path:"./pages/jd_live/components/common/loading/index.wxss"});
}$gwx83_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_10 || [];
function gz$gwx83_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'video-player '],[[7],[3,'fillMode']]])
Z([3,'video-player'])
Z([a,[3,'padding-top:'],[[6],[[7],[3,'safeArea']],[3,'top']],[3,'px;']])
Z([[7],[3,'autoPlay']])
Z([3,'attachContextToApp'])
Z([3,'error'])
Z([3,'removeContextToApp'])
Z([3,'netstatus'])
Z([3,'statechange'])
Z([3,'live-player'])
Z([3,'myLive'])
Z([3,'0.2'])
Z([3,'live'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'objectFit']],[1,'contain']],[1,'contain'],[1,'fillCrop']])
Z([[2,'?:'],[[7],[3,'showMini']],[[4],[[5],[1,'push']]],[[4],[[5]]]])
Z([[7],[3,'src']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'fillMode']],[1,'contain']],[[2,'+'],[[2,'+'],[1,'height: '],[[7],[3,'videoHeight']]],[1,';']],[1,'']])
Z([[7],[3,'poster']])
Z([[7],[3,'posterAnimation']])
Z([3,'poster'])
Z([3,'aspectFill'])
Z(z[17])
Z([3,'debugTouch'])
Z([3,'debugTouchEnd'])
Z([3,'debugTouchStart'])
Z([3,'debuger-blackdoor'])
Z([[7],[3,'debugMode']])
Z([3,'debugCloseEnd'])
Z([3,'debugCloseStart'])
Z([3,'display-debug'])
Z([3,'Video Bitrate: '])
Z([3,'value'])
Z([a,[[6],[[7],[3,'debugInfo']],[3,'videoBitrate']]])
Z([3,' kbps'])
Z([3,'audioBitrate: '])
Z(z[31])
Z([a,[[6],[[7],[3,'debugInfo']],[3,'audioBitrate']]])
Z(z[33])
Z([3,'FPS: '])
Z(z[31])
Z([a,[[6],[[7],[3,'debugInfo']],[3,'videoFPS']]])
Z([3,'videoGOP: '])
Z(z[31])
Z([a,[[6],[[7],[3,'debugInfo']],[3,'videoGOP']]])
Z([3,' s'])
Z([3,'netSpeed: '])
Z(z[31])
Z([a,[[6],[[7],[3,'debugInfo']],[3,'netSpeed']]])
Z([3,' B/s'])
Z([3,'netJitter: '])
Z(z[31])
Z([a,[[6],[[7],[3,'debugInfo']],[3,'netJitter']]])
Z([3,'videoWidth: '])
Z(z[31])
Z([a,[[6],[[7],[3,'debugInfo']],[3,'videoWidth']]])
Z([3,'videoHeight: '])
Z(z[31])
Z([a,[[6],[[7],[3,'debugInfo']],[3,'videoHeight']]])
Z([3,'videoAspectRatio: '])
Z(z[31])
Z([a,[[7],[3,'debugVideoAspectRatio']]])
Z([3,'debugPlayCOT: '])
Z(z[31])
Z([a,[[7],[3,'debugPlayCOT']]])
Z([3,'debugFirstIdrCOT: '])
Z(z[31])
Z([a,[[7],[3,'debugFirstIdrCOT']]])
Z([3,'testChangeSrc'])
Z([3,'changeSrc: '])
Z(z[31])
Z([3,'2317506_fhd.flv'])
Z([3,'display-status-code'])
Z([3,'true'])
Z([[2,'+'],[1,'item'],[[7],[3,'globalIndex']]])
Z([[7],[3,'debugStatusCode']])
Z([[2,'+'],[1,'item'],[[7],[3,'index']]])
Z(z[31])
Z([a,[[6],[[7],[3,'item']],[3,'code']]])
Z([a,[3,': '],[[6],[[7],[3,'item']],[3,'message']],[3,'\n      ']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_10=true;
var x=['./pages/jd_live/components/common/player/live-player.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_10_1()
var cHF=_mz(z,'view',['class',0,'id',1,'style',1],[],e,s,gg)
var cKF=_mz(z,'live-player',['autoplay',3,'bindenterpictureinpicture',1,'binderror',2,'bindleavepictureinpicture',3,'bindnetstatus',4,'bindstatechange',5,'class',6,'id',7,'minCache',8,'mode',9,'objectFit',10,'pictureInPictureMode',11,'src',12,'style',13],[],e,s,gg)
_(cHF,cKF)
var hIF=_v()
_(cHF,hIF)
if(_oz(z,17,e,s,gg)){hIF.wxVkey=1
var oLF=_mz(z,'image',['animation',18,'class',1,'mode',2,'src',3],[],e,s,gg)
_(hIF,oLF)
}
var lMF=_mz(z,'view',['bindtap',22,'bindtouchend',1,'bindtouchstart',2,'class',3],[],e,s,gg)
_(cHF,lMF)
var oJF=_v()
_(cHF,oJF)
if(_oz(z,26,e,s,gg)){oJF.wxVkey=1
var aNF=_mz(z,'view',['bindtouchend',27,'bindtouchstart',1,'class',2],[],e,s,gg)
var tOF=_n('view')
var ePF=_oz(z,30,e,s,gg)
_(tOF,ePF)
var bQF=_n('span')
_rz(z,bQF,'class',31,e,s,gg)
var oRF=_oz(z,32,e,s,gg)
_(bQF,oRF)
_(tOF,bQF)
var xSF=_oz(z,33,e,s,gg)
_(tOF,xSF)
_(aNF,tOF)
var oTF=_n('view')
var fUF=_oz(z,34,e,s,gg)
_(oTF,fUF)
var cVF=_n('span')
_rz(z,cVF,'class',35,e,s,gg)
var hWF=_oz(z,36,e,s,gg)
_(cVF,hWF)
_(oTF,cVF)
var oXF=_oz(z,37,e,s,gg)
_(oTF,oXF)
_(aNF,oTF)
var cYF=_n('view')
var oZF=_oz(z,38,e,s,gg)
_(cYF,oZF)
var l1F=_n('span')
_rz(z,l1F,'class',39,e,s,gg)
var a2F=_oz(z,40,e,s,gg)
_(l1F,a2F)
_(cYF,l1F)
_(aNF,cYF)
var t3F=_n('view')
var e4F=_oz(z,41,e,s,gg)
_(t3F,e4F)
var b5F=_n('span')
_rz(z,b5F,'class',42,e,s,gg)
var o6F=_oz(z,43,e,s,gg)
_(b5F,o6F)
_(t3F,b5F)
var x7F=_oz(z,44,e,s,gg)
_(t3F,x7F)
_(aNF,t3F)
var o8F=_n('view')
var f9F=_oz(z,45,e,s,gg)
_(o8F,f9F)
var c0F=_n('span')
_rz(z,c0F,'class',46,e,s,gg)
var hAG=_oz(z,47,e,s,gg)
_(c0F,hAG)
_(o8F,c0F)
var oBG=_oz(z,48,e,s,gg)
_(o8F,oBG)
_(aNF,o8F)
var cCG=_n('view')
var oDG=_oz(z,49,e,s,gg)
_(cCG,oDG)
var lEG=_n('span')
_rz(z,lEG,'class',50,e,s,gg)
var aFG=_oz(z,51,e,s,gg)
_(lEG,aFG)
_(cCG,lEG)
_(aNF,cCG)
var tGG=_n('view')
var eHG=_oz(z,52,e,s,gg)
_(tGG,eHG)
var bIG=_n('span')
_rz(z,bIG,'class',53,e,s,gg)
var oJG=_oz(z,54,e,s,gg)
_(bIG,oJG)
_(tGG,bIG)
_(aNF,tGG)
var xKG=_n('view')
var oLG=_oz(z,55,e,s,gg)
_(xKG,oLG)
var fMG=_n('span')
_rz(z,fMG,'class',56,e,s,gg)
var cNG=_oz(z,57,e,s,gg)
_(fMG,cNG)
_(xKG,fMG)
_(aNF,xKG)
var hOG=_n('view')
var oPG=_oz(z,58,e,s,gg)
_(hOG,oPG)
var cQG=_n('span')
_rz(z,cQG,'class',59,e,s,gg)
var oRG=_oz(z,60,e,s,gg)
_(cQG,oRG)
_(hOG,cQG)
_(aNF,hOG)
var lSG=_n('view')
var aTG=_oz(z,61,e,s,gg)
_(lSG,aTG)
var tUG=_n('span')
_rz(z,tUG,'class',62,e,s,gg)
var eVG=_oz(z,63,e,s,gg)
_(tUG,eVG)
_(lSG,tUG)
_(aNF,lSG)
var bWG=_n('view')
var oXG=_oz(z,64,e,s,gg)
_(bWG,oXG)
var xYG=_n('span')
_rz(z,xYG,'class',65,e,s,gg)
var oZG=_oz(z,66,e,s,gg)
_(xYG,oZG)
_(bWG,xYG)
_(aNF,bWG)
var f1G=_n('view')
_rz(z,f1G,'bindtap',67,e,s,gg)
var c2G=_oz(z,68,e,s,gg)
_(f1G,c2G)
var h3G=_n('span')
_rz(z,h3G,'class',69,e,s,gg)
var o4G=_oz(z,70,e,s,gg)
_(h3G,o4G)
_(f1G,h3G)
_(aNF,f1G)
_(oJF,aNF)
var c5G=_mz(z,'scroll-view',['scrollY',-1,'class',71,'enhanced',1,'scrollIntoView',2],[],e,s,gg)
var o6G=_v()
_(c5G,o6G)
var l7G=function(t9G,a8G,e0G,gg){
var oBH=_n('view')
_rz(z,oBH,'id',75,t9G,a8G,gg)
var xCH=_n('span')
_rz(z,xCH,'class',76,t9G,a8G,gg)
var oDH=_oz(z,77,t9G,a8G,gg)
_(xCH,oDH)
_(oBH,xCH)
var fEH=_oz(z,78,t9G,a8G,gg)
_(oBH,fEH)
_(e0G,oBH)
return e0G
}
o6G.wxXCkey=2
_2z(z,74,l7G,e,s,gg,o6G,'item','index','')
_(oJF,c5G)
}
hIF.wxXCkey=1
oJF.wxXCkey=1
_(r,cHF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/player/live-player.wxml'] = [$gwx83_XC_10, './pages/jd_live/components/common/player/live-player.wxml'];else __wxAppCode__['pages/jd_live/components/common/player/live-player.wxml'] = $gwx83_XC_10( './pages/jd_live/components/common/player/live-player.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/common/player/live-player.wxss'] = setCssToHead([".",[1],"video-player{position:absolute;top:0;right:0;bottom:0;left:0;transition:padding-top .3s ease;overflow:hidden}\n.",[1],"video-player.",[1],"fill .",[1],"live-player{width:100%;height:100%}\n.",[1],"video-player.",[1],"contain .",[1],"live-player{width:100%;height:0;max-height:100%}\n.",[1],"video-player .",[1],"poster{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}\n.",[1],"video-player .",[1],"waiting{position:absolute;top:50%;left:50%;width:100px;height:40px;margin:-25px 0 0 -50px;z-index:10}\n.",[1],"video-player .",[1],"debuger-blackdoor{position:fixed;top:30%;left:0;width:100px;height:100px;z-index:1}\n.",[1],"video-player .",[1],"display-debug{left:20px}\n.",[1],"video-player .",[1],"display-debug,.",[1],"video-player .",[1],"display-status-code{position:absolute;top:120px;z-index:9999;font-size:12px;padding:12px;border-radius:6px;color:#fff;background-color:rgba(0,0,0,.3)}\n.",[1],"video-player .",[1],"display-status-code{right:20px;max-width:120px;height:150px}\n.",[1],"video-player .",[1],"display-debug .",[1],"value,.",[1],"video-player .",[1],"display-status-code .",[1],"value{color:#ff0}\n",],undefined,{path:"./pages/jd_live/components/common/player/live-player.wxss"});
}$gwx83_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_11 || [];
function gz$gwx83_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'playVideoBox ^^video-process-bar'])
Z([3,'left'])
Z([3,'process-content'])
Z([3,'togglePlaying'])
Z([3,'view btnContainer'])
Z([a,[3,'playBtn '],[[2,'?:'],[[2,'!'],[[7],[3,'paused']]],[1,'active'],[1,'']]])
Z([3,'view videoTimer'])
Z([a,[[7],[3,'videoTimeStart']]])
Z([3,'handleProgressClick'])
Z([3,'view progress-bar'])
Z([3,'nr-controller-progress'])
Z([3,'progress'])
Z([3,'nr-controller-progress controller-progress-passed'])
Z([a,[3,'width:'],[[7],[3,'videoProgressPercent']]])
Z([3,'commitTimeChange'])
Z([3,'moveDragging'])
Z([3,'searchTime'])
Z([3,'nr-controller-dot'])
Z(z[6])
Z([a,[[7],[3,'videoTimeEnd']]])
Z([3,'right'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_11=true;
var x=['./pages/jd_live/components/common/player/progress-bar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_11_1()
var hGH=_n('view')
_rz(z,hGH,'class',0,e,s,gg)
var oHH=_n('slot')
_rz(z,oHH,'name',1,e,s,gg)
_(hGH,oHH)
var cIH=_n('view')
_rz(z,cIH,'class',2,e,s,gg)
var oJH=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var lKH=_n('i')
_rz(z,lKH,'class',5,e,s,gg)
_(oJH,lKH)
_(cIH,oJH)
var aLH=_n('view')
_rz(z,aLH,'class',6,e,s,gg)
var tMH=_oz(z,7,e,s,gg)
_(aLH,tMH)
_(cIH,aLH)
var eNH=_mz(z,'view',['catchtap',8,'class',1],[],e,s,gg)
var bOH=_mz(z,'view',['class',10,'id',1],[],e,s,gg)
var oPH=_mz(z,'view',['class',12,'style',1],[],e,s,gg)
var xQH=_mz(z,'view',['catchtouchend',14,'catchtouchmove',1,'catchtouchstart',2,'class',3],[],e,s,gg)
_(oPH,xQH)
_(bOH,oPH)
_(eNH,bOH)
_(cIH,eNH)
var oRH=_n('view')
_rz(z,oRH,'class',18,e,s,gg)
var fSH=_oz(z,19,e,s,gg)
_(oRH,fSH)
_(cIH,oRH)
_(hGH,cIH)
var cTH=_n('slot')
_rz(z,cTH,'name',20,e,s,gg)
_(hGH,cTH)
_(r,hGH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/player/progress-bar.wxml'] = [$gwx83_XC_11, './pages/jd_live/components/common/player/progress-bar.wxml'];else __wxAppCode__['pages/jd_live/components/common/player/progress-bar.wxml'] = $gwx83_XC_11( './pages/jd_live/components/common/player/progress-bar.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/common/player/progress-bar.wxss'] = setCssToHead([".",[1],"playVideoBox{position:absolute;right:0;bottom:0;left:0;z-index:1;transition:bottom .3s ease}\n.",[1],"playVideoBox,.",[1],"process-content{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;-webkit-user-select:none;user-select:none}\n.",[1],"process-content{-webkit-flex:1;flex:1;background:rgba(0,0,0,.3);border-radius:19px;height:38px;padding:0 6px}\n.",[1],"process-content\x3e.",[1],"view{margin-left:6px;margin-right:6px}\n.",[1],"playVideoBox.",[1],"hideContorl{bottom:-30px}\n.",[1],"process-content .",[1],"btnContainer{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;margin-left:0;margin-right:0;width:38px;height:38px;-webkit-flex:0 0 auto;flex:0 0 auto}\n.",[1],"process-content .",[1],"playBtn{display:inline-block;-webkit-align-items:center;align-items:center;width:15px;height:16px;background:url(https://storage.360buyimg.com/privatedomain/prod/miniprogram/assets/player_play.png) no-repeat;background-size:100%}\n.",[1],"process-content .",[1],"playBtn.",[1],"active{height:16px;background:url(https://storage.360buyimg.com/privatedomain/prod/miniprogram/assets/player_pause.png) no-repeat;background-size:100% 100%}\n.",[1],"process-content .",[1],"progress-bar{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-align-items:center;align-items:center;height:20px}\n.",[1],"process-content .",[1],"progress-bar .",[1],"slider{margin:0}\n.",[1],"process-content .",[1],"nr-controller-progress{position:relative;width:100%;height:4px;background-color:hsla(0,0%,100%,.5);border-radius:100px}\n.",[1],"process-content .",[1],"controller-progress-passed{position:absolute;top:0;left:0;min-width:8px;max-width:calc(100% - 8px);background:#ff3a3a;-webkit-user-select:none;user-select:none}\n.",[1],"process-content .",[1],"nr-controller-dot{position:absolute;top:-6px;right:-8px;z-index:5;width:16px;height:16px;background-color:#fff;border-radius:50%}\n.",[1],"process-content .",[1],"videoTimer{font-family:Helvetica Neue,Helvetica,Tahoma,Monospace,sans-serif;font-size:10px;line-height:30px;color:#fff}\n",],undefined,{path:"./pages/jd_live/components/common/player/progress-bar.wxss"});
}$gwx83_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
}$gwx83_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_13 || [];
function gz$gwx83_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'explain-popcard'])
Z([3,'gotoProduct'])
Z([3,'explain-popcard_body'])
Z([[2,'&&'],[[6],[[7],[3,'popupSkuCardV1']],[3,'decorationInfo']],[[2,'>'],[[7],[3,'coupStatus']],[[2,'-'],[1,1]]]])
Z([a,[3,'explain-popcard_body__decoration  explain-popcard_body__decoration_'],[[7],[3,'coupStatus']]])
Z([a,[3,'decoration-icon decoration-icon-'],z[4][2]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showCount']],[[2,'=='],[[6],[[6],[[7],[3,'popupSkuCardV1']],[3,'decorationInfo']],[3,'decorationInfoType']],[1,1]]],[[2,'||'],[[2,'=='],[[7],[3,'coupStatus']],[1,1]],[[2,'=='],[[7],[3,'coupStatus']],[1,2]]]])
Z([3,'decoration-remainTime'])
Z([a,[3,'\n            '],[[12],[[6],[[7],[3,'format']],[3,'formatSecond']],[[5],[[7],[3,'countdown']]]],[3,'\n        ']])
Z([3,'explain-popcard_body__skupic'])
Z([3,'skupic-image'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'popupSkuCardV1']],[3,'skuImg']])
Z([[6],[[7],[3,'popupSkuCardV1']],[3,'imgTag']])
Z([3,'skupic-sort'])
Z([3,'skupic-sort-index'])
Z([a,[[6],[[6],[[7],[3,'popupSkuCardV1']],[3,'imgTag']],[3,'sort']]])
Z([[6],[[6],[[7],[3,'popupSkuCardV1']],[3,'imgTag']],[3,'tagContent']])
Z([3,'skupic-sort-seen'])
Z([a,[[6],[[6],[[7],[3,'popupSkuCardV1']],[3,'imgTag']],[3,'tagContent']]])
Z([[2,'=='],[[6],[[7],[3,'popupSkuCardV1']],[3,'explainStatus']],[1,3]])
Z([3,'skupic-sort-icon'])
Z([[2,'&&'],[[6],[[7],[3,'popupSkuCardV1']],[3,'businessTag']],[[6],[[6],[[7],[3,'popupSkuCardV1']],[3,'businessTag']],[3,'businessUrl']]])
Z([3,'skupic_businessTag'])
Z([[6],[[6],[[7],[3,'popupSkuCardV1']],[3,'businessTag']],[3,'businessUrl']])
Z([3,'explain-popcard_body__content'])
Z([3,'content-title'])
Z([[2,'?:'],[[2,'&&'],[[6],[[7],[3,'popupSkuCardV1']],[3,'benefitTag']],[[2,'=='],[[6],[[6],[[7],[3,'popupSkuCardV1']],[3,'benefitTag']],[3,'benefitTagType']],[1,2]]],[1,'height: 14px;'],[1,'']])
Z([a,[[6],[[7],[3,'popupSkuCardV1']],[3,'title']]])
Z([[2,'&&'],[[6],[[7],[3,'popupSkuCardV1']],[3,'benefitTag']],[[2,'=='],[[6],[[6],[[7],[3,'popupSkuCardV1']],[3,'benefitTag']],[3,'benefitTagType']],[1,2]]])
Z([a,[3,'exclusive-coupon_received_'],[[6],[[6],[[7],[3,'popupSkuCardV1']],[3,'benefitTag']],[3,'benefitTagType']],[3,' exclusive-coupon_received_'],[[6],[[6],[[7],[3,'popupSkuCardV1']],[3,'benefitTag']],[3,'benefitTagType']],[3,'_'],z[4][2]])
Z([3,'exclusive-coupon_icon'])
Z([3,'exclusive-coupon_content'])
Z([a,[[6],[[6],[[7],[3,'popupSkuCardV1']],[3,'benefitTag']],[3,'couponContent']]])
Z([3,'explain-popcard_body__price'])
Z([3,'content-price-area'])
Z([[12],[[6],[[7],[3,'format']],[3,'isPrice']],[[5],[[6],[[7],[3,'popupSkuCardV1']],[3,'price']]]])
Z([3,'content-price-s'])
Z([3,'￥'])
Z([a,[3,'font-size: '],[[6],[[7],[3,'priceStyle']],[3,'size']],[3,'px']])
Z([a,[[12],[[6],[[7],[3,'format']],[3,'getInteger']],[[5],[[6],[[7],[3,'popupSkuCardV1']],[3,'price']]]]])
Z([[2,'!=='],[[12],[[6],[[7],[3,'format']],[3,'getDecimal']],[[5],[[6],[[7],[3,'popupSkuCardV1']],[3,'price']]]],[1,'00']])
Z(z[37])
Z([a,[3,'.'],[[12],[[6],[[7],[3,'format']],[3,'getDecimal']],[[5],[[6],[[7],[3,'popupSkuCardV1']],[3,'price']]]]])
Z(z[37])
Z(z[38])
Z([3,'content-price-txt'])
Z([a,z[39][1],z[39][2],z[39][3]])
Z([a,[[12],[[6],[[7],[3,'format']],[3,'getNumber']],[[5],[[6],[[7],[3,'popupSkuCardV1']],[3,'price']]]]])
Z([[2,'||'],[[2,'=='],[[7],[3,'coupStatus']],[[2,'-'],[1,1]]],[[2,'=='],[[7],[3,'coupStatus']],[1,2]]])
Z([3,'priceTag'])
Z([3,'tempCanvas'])
Z([3,'width: 0; height: 0;'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_13=true;
var x=['./pages/jd_live/components/common/popcard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_13_1()
var c8H=_n('view')
_rz(z,c8H,'class',0,e,s,gg)
var h9H=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var o0H=_v()
_(h9H,o0H)
if(_oz(z,3,e,s,gg)){o0H.wxVkey=1
var cAI=_n('view')
_rz(z,cAI,'class',4,e,s,gg)
var lCI=_n('view')
_rz(z,lCI,'class',5,e,s,gg)
_(cAI,lCI)
var oBI=_v()
_(cAI,oBI)
if(_oz(z,6,e,s,gg)){oBI.wxVkey=1
var aDI=_n('view')
_rz(z,aDI,'class',7,e,s,gg)
var tEI=_oz(z,8,e,s,gg)
_(aDI,tEI)
_(oBI,aDI)
}
oBI.wxXCkey=1
_(o0H,cAI)
}
var eFI=_n('view')
_rz(z,eFI,'class',9,e,s,gg)
var xII=_mz(z,'image',['lazyLoad',-1,'class',10,'mode',1,'src',2],[],e,s,gg)
_(eFI,xII)
var bGI=_v()
_(eFI,bGI)
if(_oz(z,13,e,s,gg)){bGI.wxVkey=1
var oJI=_n('view')
_rz(z,oJI,'class',14,e,s,gg)
var hMI=_n('view')
_rz(z,hMI,'class',15,e,s,gg)
var oNI=_oz(z,16,e,s,gg)
_(hMI,oNI)
_(oJI,hMI)
var fKI=_v()
_(oJI,fKI)
if(_oz(z,17,e,s,gg)){fKI.wxVkey=1
var cOI=_n('view')
_rz(z,cOI,'class',18,e,s,gg)
var oPI=_oz(z,19,e,s,gg)
_(cOI,oPI)
_(fKI,cOI)
}
var cLI=_v()
_(oJI,cLI)
if(_oz(z,20,e,s,gg)){cLI.wxVkey=1
var lQI=_n('view')
_rz(z,lQI,'class',21,e,s,gg)
_(cLI,lQI)
}
fKI.wxXCkey=1
cLI.wxXCkey=1
_(bGI,oJI)
}
var oHI=_v()
_(eFI,oHI)
if(_oz(z,22,e,s,gg)){oHI.wxVkey=1
var aRI=_mz(z,'image',['class',23,'src',1],[],e,s,gg)
_(oHI,aRI)
}
bGI.wxXCkey=1
oHI.wxXCkey=1
_(h9H,eFI)
var tSI=_n('view')
_rz(z,tSI,'class',25,e,s,gg)
var bUI=_mz(z,'view',['class',26,'style',1],[],e,s,gg)
var oVI=_oz(z,28,e,s,gg)
_(bUI,oVI)
_(tSI,bUI)
var eTI=_v()
_(tSI,eTI)
if(_oz(z,29,e,s,gg)){eTI.wxVkey=1
var xWI=_n('view')
_rz(z,xWI,'class',30,e,s,gg)
var oXI=_n('view')
_rz(z,oXI,'class',31,e,s,gg)
_(xWI,oXI)
var fYI=_n('view')
_rz(z,fYI,'class',32,e,s,gg)
var cZI=_oz(z,33,e,s,gg)
_(fYI,cZI)
_(xWI,fYI)
_(eTI,xWI)
}
eTI.wxXCkey=1
_(h9H,tSI)
var h1I=_n('view')
_rz(z,h1I,'class',34,e,s,gg)
var c3I=_n('view')
_rz(z,c3I,'class',35,e,s,gg)
var o4I=_v()
_(c3I,o4I)
if(_oz(z,36,e,s,gg)){o4I.wxVkey=1
var a6I=_n('text')
_rz(z,a6I,'class',37,e,s,gg)
var t7I=_oz(z,38,e,s,gg)
_(a6I,t7I)
_(o4I,a6I)
var e8I=_n('text')
_rz(z,e8I,'style',39,e,s,gg)
var b9I=_oz(z,40,e,s,gg)
_(e8I,b9I)
_(o4I,e8I)
var l5I=_v()
_(o4I,l5I)
if(_oz(z,41,e,s,gg)){l5I.wxVkey=1
var o0I=_n('text')
_rz(z,o0I,'class',42,e,s,gg)
var xAJ=_oz(z,43,e,s,gg)
_(o0I,xAJ)
_(l5I,o0I)
}
l5I.wxXCkey=1
}
else{o4I.wxVkey=2
var oBJ=_n('text')
_rz(z,oBJ,'class',44,e,s,gg)
var fCJ=_oz(z,45,e,s,gg)
_(oBJ,fCJ)
_(o4I,oBJ)
var cDJ=_mz(z,'text',['class',46,'style',1],[],e,s,gg)
var hEJ=_oz(z,48,e,s,gg)
_(cDJ,hEJ)
_(o4I,cDJ)
}
o4I.wxXCkey=1
_(h1I,c3I)
var o2I=_v()
_(h1I,o2I)
if(_oz(z,49,e,s,gg)){o2I.wxVkey=1
var oFJ=_n('view')
_rz(z,oFJ,'class',50,e,s,gg)
_(o2I,oFJ)
}
o2I.wxXCkey=1
_(h9H,h1I)
o0H.wxXCkey=1
_(c8H,h9H)
_(r,c8H)
var cGJ=_mz(z,'canvas',['canvasId',51,'style',1],[],e,s,gg)
_(r,cGJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/popcard/index.wxml'] = [$gwx83_XC_13, './pages/jd_live/components/common/popcard/index.wxml'];else __wxAppCode__['pages/jd_live/components/common/popcard/index.wxml'] = $gwx83_XC_13( './pages/jd_live/components/common/popcard/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/common/popcard/index.wxss'] = setCssToHead([".",[1],"explain-popcard{position:absolute;top:-4px;-webkit-transform:translate(-100%,-100%);transform:translate(-100%,-100%);width:108px;border-radius:10px;background-color:#fff;z-index:1}\n.",[1],"explain-popcard_body{-webkit-flex-direction:column;flex-direction:column;padding-bottom:4px;-webkit-justify-content:center;justify-content:center;position:relative}\n.",[1],"explain-popcard_body,.",[1],"explain-popcard_body__decoration{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center}\n.",[1],"explain-popcard_body__decoration{position:absolute;-webkit-flex-wrap:nowrap;flex-wrap:nowrap;top:-28px;left:0;width:108px;height:24px;border-radius:20px 0 0 20px;background:linear-gradient(90deg,rgba(253,132,20,.9) 65.69%,rgba(251,192,124,.5) 88.28%,hsla(0,0%,100%,0) 99.37%);color:#fff}\n.",[1],"explain-popcard_body__decoration .",[1],"decoration-icon{-webkit-flex-shrink:0;flex-shrink:0;width:61px;height:24px;background:0 0/72px 96px no-repeat url(https://img14.360buyimg.com/imagetools/jfs/t1/234292/10/8027/8114/657951edF8d8e4b0e/0d5ae5f824b6009a.png)}\n.",[1],"explain-popcard_body__decoration .",[1],"decoration-icon-2{background-position:0 -24px}\n.",[1],"explain-popcard_body__decoration .",[1],"decoration-icon-3{background-position:0 -48px}\n.",[1],"explain-popcard_body__decoration .",[1],"decoration-icon-4{width:72px;height:24px;background-position:0 -72px}\n.",[1],"explain-popcard_body__decoration .",[1],"decoration-remainTime{margin-left:2px;line-height:24px;font-size:11px;font-family:JDZH-Regular;font-weight:400}\n.",[1],"explain-popcard_body__decoration_3,.",[1],"explain-popcard_body__decoration_4{background:linear-gradient(90deg,hsla(0,0%,66.7%,.9) 68.22%,hsla(0,0%,85.1%,.5) 88.28%,hsla(0,0%,100%,0) 99.37%)}\n.",[1],"explain-popcard_body__skupic{box-sizing:border-box;position:relative;width:108px;height:108px;padding:2px;-webkit-flex:0 0 auto;flex:0 0 auto;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;border-radius:10px 10px 0 0;overflow:hidden}\n.",[1],"explain-popcard_body__skupic .",[1],"skupic-image{width:100%;height:100%;border-radius:10px 10px 0 0;overflow:hidden}\n.",[1],"explain-popcard_body__skupic .",[1],"skupic-sort{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;position:absolute;top:2px;left:2px;padding:2px 4px;height:14px;line-height:14px;font-size:10px;border-radius:10px 0 4px 0;background-color:rgba(0,0,0,.5);color:#fff}\n.",[1],"explain-popcard_body__skupic .",[1],"skupic-sort-index{font-family:JDZH-Regular;font-size:9px}\n.",[1],"explain-popcard_body__skupic .",[1],"skupic-sort-seen:before{content:\x22\\200b\x22;display:inline-block;width:1px;height:6px;margin-left:2px;margin-right:2px;background-color:#fff;-webkit-transform:scaleX(.5) translateY(-25%);transform:scaleX(.5) translateY(-25%);vertical-align:middle}\n.",[1],"explain-popcard_body__skupic .",[1],"skupic-sort-icon{position:relative;display:inline-block;margin-left:2px;width:8px;height:8px;background:url(https://privatedomain.storage.jd.com/prod/miniprogram/anim/livingCard_45bf81e0.png) no-repeat;background-size:100% 100%}\n.",[1],"explain-popcard_body__skupic .",[1],"skupic_businessTag{position:absolute;bottom:0;left:2px;width:45px;height:14px}\n.",[1],"explain-popcard_body__content{box-sizing:border-box;width:100%;padding:4px 0;-webkit-flex:1;flex:1;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"explain-popcard_body__content .",[1],"content-title{box-sizing:border-box;width:100%;overflow:hidden;padding:0 3px;font-size:10px;color:#222;height:28px;line-height:14px;word-break:break-all;text-overflow:clip}\n.",[1],"exclusive-coupon_received_1,.",[1],"exclusive-coupon_received_2{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;padding-left:3px;height:14px;margin-top:2px;font-size:10px;color:#fa2c19}\n.",[1],"exclusive-coupon_received_1 .",[1],"exclusive-coupon_icon,.",[1],"exclusive-coupon_received_2 .",[1],"exclusive-coupon_icon{-webkit-flex-shrink:0;flex-shrink:0;border-radius:2px 0 0 2px;overflow:hidden;width:39px;height:14px;background:0 0/39px 70px no-repeat url(https://img12.360buyimg.com/imagetools/jfs/t1/231957/4/8090/11153/65796f10F6c08275a/dca5d279678f253c.png);z-index:1}\n.",[1],"exclusive-coupon_received_1 .",[1],"exclusive-coupon_content,.",[1],"exclusive-coupon_received_2 .",[1],"exclusive-coupon_content{max-width:71px;overflow:hidden;text-overflow:ellipsis;box-sizing:border-box;white-space:nowrap;height:14px;line-height:13px;font-size:10px;margin-left:-5px;padding:0 2px 0 5px;border-radius:2px;border:.33px solid rgba(250,44,25,.2);border-left-color:transparent}\n.",[1],"exclusive-coupon_received_2_3,.",[1],"exclusive-coupon_received_2_4{color:#8c8c8c}\n.",[1],"exclusive-coupon_received_2_3 .",[1],"exclusive-coupon_icon,.",[1],"exclusive-coupon_received_2_4 .",[1],"exclusive-coupon_icon{background-position:0 -14px}\n.",[1],"exclusive-coupon_received_2_3 .",[1],"exclusive-coupon_content,.",[1],"exclusive-coupon_received_2_4 .",[1],"exclusive-coupon_content{border:.33px solid #dedede;border-left-color:transparent}\n.",[1],"exclusive-coupon_received_2_4 .",[1],"exclusive-coupon_icon{background-position:0 -28px}\n.",[1],"exclusive-coupon_received_1 .",[1],"exclusive-coupon_icon{background-position:0 -42px}\n.",[1],"exclusive-coupon_received_1_3,.",[1],"exclusive-coupon_received_1_4{color:#8c8c8c}\n.",[1],"exclusive-coupon_received_1_3 .",[1],"exclusive-coupon_icon,.",[1],"exclusive-coupon_received_1_4 .",[1],"exclusive-coupon_icon{background-position:0 -56px}\n.",[1],"exclusive-coupon_received_1_3 .",[1],"exclusive-coupon_content,.",[1],"exclusive-coupon_received_1_4 .",[1],"exclusive-coupon_content{border:.33px solid #dedede;border-left-color:transparent}\n.",[1],"explain-popcard_body__price{position:relative;box-sizing:border-box;width:100px;height:24px;font-size:14px;color:#fff;font-family:JDZH-Regular;padding:5px 0 5px 5px;border-radius:6px;background-color:#fa2c19;vertical-align:middle}\n.",[1],"explain-popcard_body__price .",[1],"content-price-area{display:inline-block;height:24px;font-size:14px;line-height:1;vertical-align:middle;width:67px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}\n.",[1],"explain-popcard_body__price .",[1],"content-price-s{font-size:8px}\n.",[1],"explain-popcard_body__price .",[1],"content-price-txt{font-size:12px}\n.",[1],"explain-popcard_body__price .",[1],"priceTag{position:absolute;top:0;right:0;width:28px;height:24px;background:url(https://img10.360buyimg.com/imagetools/jfs/t1/210212/31/39952/3202/656f07d8Fad97ff8b/6a1e54f754ff5688.png) no-repeat;background-size:100% 100%}\n",],undefined,{path:"./pages/jd_live/components/common/popcard/index.wxss"});
}$gwx83_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_14 || [];
function gz$gwx83_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search'])
Z([3,'icon-small'])
Z([3,'12'])
Z(z[0])
Z([3,'onConfirm'])
Z([3,'onInput'])
Z([3,'onKeyboardHeightChange'])
Z([3,'search-input'])
Z(z[0])
Z([3,'试试搜索你喜欢的直播'])
Z([3,'color: #9e9e9e;font-size: 12px;'])
Z([3,'text'])
Z([[7],[3,'value']])
Z(z[12])
Z([3,'onClear'])
Z([3,'search-clear'])
Z([3,'icon-clear'])
Z([3,'aspectFit'])
Z([3,'https://privatedomain.storage.jd.com/prod/miniprogram/assets/clear_67e00afa.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_14=true;
var x=['./pages/jd_live/components/common/search/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_14_1()
var lIJ=_n('view')
_rz(z,lIJ,'class',0,e,s,gg)
var tKJ=_mz(z,'icon',['class',1,'size',1,'type',2],[],e,s,gg)
_(lIJ,tKJ)
var eLJ=_mz(z,'input',['focus',-1,'bind:confirm',4,'bind:input',1,'bind:keyboardheightchange',2,'class',3,'confirmType',4,'placeholder',5,'placeholderStyle',6,'type',7,'value',8],[],e,s,gg)
_(lIJ,eLJ)
var aJJ=_v()
_(lIJ,aJJ)
if(_oz(z,13,e,s,gg)){aJJ.wxVkey=1
var bMJ=_mz(z,'view',['catchtap',14,'class',1],[],e,s,gg)
var oNJ=_mz(z,'image',['class',16,'mode',1,'src',2],[],e,s,gg)
_(bMJ,oNJ)
_(aJJ,bMJ)
}
aJJ.wxXCkey=1
_(r,lIJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/search/index.wxml'] = [$gwx83_XC_14, './pages/jd_live/components/common/search/index.wxml'];else __wxAppCode__['pages/jd_live/components/common/search/index.wxml'] = $gwx83_XC_14( './pages/jd_live/components/common/search/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/common/search/index.wxss'] = setCssToHead([".",[1],"search{position:relative;height:32px;background-color:#f1f1f1;border-radius:16px;padding:4px 12px;box-sizing:border-box;width:100%}\n.",[1],"icon-small{position:absolute;vertical-align:top;margin:7px 6px 0 0}\n.",[1],"search-input{display:inline-block;line-height:24px;height:24px;margin-left:18px;margin-right:18px;font-size:14px}\n.",[1],"search-clear{position:absolute;top:50%;right:12px;-webkit-transform:translateY(-50%);transform:translateY(-50%);width:15px;height:15px;text-align:center}\n.",[1],"icon-clear{vertical-align:top;height:15px;width:15px}\n",],undefined,{path:"./pages/jd_live/components/common/search/index.wxss"});
}$gwx83_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_15 || [];
function gz$gwx83_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[1,'product-item-right']],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'product']],[3,'sort']],[1,1]],[1,'no-border']]],[[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'blockInfo']],[3,'name']]]],[1,'disabled']]]])
Z([3,'product-item-name'])
Z([[6],[[7],[3,'product']],[3,'isOfficial']])
Z([3,'product-type'])
Z([3,'自营'])
Z([3,'product-title'])
Z([a,[[6],[[7],[3,'product']],[3,'title']]])
Z([3,'exclusive-price-notice'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'product']],[3,'promotionStatus']],[1,0]],[[7],[3,'fixedNotice']]])
Z([3,'exclusive-price-text'])
Z([3,'exclusive-coupon-text-left'])
Z([3,'预告'])
Z([3,'exclusive-coupon-text-right'])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'product']],[3,'promotionStart']]],[[7],[3,'fixedNotice']]])
Z([3,'即将'])
Z([[7],[3,'showNoticeCountdown']])
Z([a,[[12],[[6],[[7],[3,'format']],[3,'formatSecond']],[[5],[[7],[3,'noticeCountdown']]]],[3,' ']])
Z([a,[[12],[[6],[[7],[3,'format']],[3,'formatDateByTpl']],[[5],[[5],[[6],[[7],[3,'product']],[3,'promotionStart']]],[1,'MM-DD HH:mm']]],z[16][2]])
Z([3,'开抢'])
Z([[6],[[7],[3,'product']],[3,'promotionStock']])
Z([3,'stock-number'])
Z([3,'stock-number-icon'])
Z([3,'stock-number-text'])
Z([a,[[6],[[7],[3,'product']],[3,'promotionStock']]])
Z([3,'product-bottom_higher'])
Z([[7],[3,'product']])
Z(z[8])
Z([3,'noop'])
Z([3,'action-btn action-btn_before'])
Z([3,'\n      即将开抢\n    '])
Z([[2,'!'],[[12],[[6],[[7],[3,'format']],[3,'isPrice']],[[5],[[6],[[6],[[7],[3,'product']],[3,'promotionPrice']],[3,'text']]]]])
Z(z[27])
Z([3,'action-btn action-btn_disabled'])
Z([3,'立即抢'])
Z([[2,'==='],[[6],[[7],[3,'product']],[3,'promotionStatus']],[1,1]])
Z([3,'triggerTrade'])
Z([3,'action-btn action-btn_ing'])
Z([3,'btn-top'])
Z(z[33])
Z([[7],[3,'showCountdown']])
Z([3,'btn-bottom'])
Z([a,z[16][2],[[12],[[6],[[7],[3,'format']],[3,'formatSecond']],[[5],[[7],[3,'countdown']]]],z[16][2]])
Z([[2,'==='],[[6],[[7],[3,'product']],[3,'promotionStatus']],[1,2]])
Z(z[27])
Z(z[32])
Z([3,'抢购结束'])
Z(z[27])
Z(z[32])
Z([3,'已抢光'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_15=true;
var x=['./pages/jd_live/components/common/snapup-product/content/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_15_1()
var oPJ=_n('view')
_rz(z,oPJ,'class',0,e,s,gg)
var fQJ=_n('view')
_rz(z,fQJ,'class',1,e,s,gg)
var cRJ=_v()
_(fQJ,cRJ)
if(_oz(z,2,e,s,gg)){cRJ.wxVkey=1
var hSJ=_n('view')
_rz(z,hSJ,'class',3,e,s,gg)
var oTJ=_oz(z,4,e,s,gg)
_(hSJ,oTJ)
_(cRJ,hSJ)
}
var cUJ=_n('text')
_rz(z,cUJ,'class',5,e,s,gg)
var oVJ=_oz(z,6,e,s,gg)
_(cUJ,oVJ)
_(fQJ,cUJ)
cRJ.wxXCkey=1
_(oPJ,fQJ)
var lWJ=_n('view')
_rz(z,lWJ,'class',7,e,s,gg)
var aXJ=_v()
_(lWJ,aXJ)
if(_oz(z,8,e,s,gg)){aXJ.wxVkey=1
var eZJ=_n('view')
_rz(z,eZJ,'class',9,e,s,gg)
var b1J=_n('view')
_rz(z,b1J,'class',10,e,s,gg)
var o2J=_oz(z,11,e,s,gg)
_(b1J,o2J)
_(eZJ,b1J)
var x3J=_n('text')
_rz(z,x3J,'class',12,e,s,gg)
var o4J=_v()
_(x3J,o4J)
if(_oz(z,13,e,s,gg)){o4J.wxVkey=1
var f5J=_oz(z,14,e,s,gg)
_(o4J,f5J)
}
else if(_oz(z,15,e,s,gg)){o4J.wxVkey=2
var c6J=_oz(z,16,e,s,gg)
_(o4J,c6J)
}
else{o4J.wxVkey=3
var h7J=_oz(z,17,e,s,gg)
_(o4J,h7J)
}
var o8J=_oz(z,18,e,s,gg)
_(x3J,o8J)
o4J.wxXCkey=1
_(eZJ,x3J)
_(aXJ,eZJ)
}
var tYJ=_v()
_(lWJ,tYJ)
if(_oz(z,19,e,s,gg)){tYJ.wxVkey=1
var c9J=_n('view')
_rz(z,c9J,'class',20,e,s,gg)
var o0J=_n('view')
_rz(z,o0J,'class',21,e,s,gg)
_(c9J,o0J)
var lAK=_n('text')
_rz(z,lAK,'class',22,e,s,gg)
var aBK=_oz(z,23,e,s,gg)
_(lAK,aBK)
_(c9J,lAK)
_(tYJ,c9J)
}
aXJ.wxXCkey=1
tYJ.wxXCkey=1
_(oPJ,lWJ)
var tCK=_n('view')
_rz(z,tCK,'class',24,e,s,gg)
var bEK=_n('price')
_rz(z,bEK,'product',25,e,s,gg)
_(tCK,bEK)
var eDK=_v()
_(tCK,eDK)
if(_oz(z,26,e,s,gg)){eDK.wxVkey=1
var oFK=_mz(z,'view',['catch:tap',27,'class',1],[],e,s,gg)
var xGK=_oz(z,29,e,s,gg)
_(oFK,xGK)
_(eDK,oFK)
}
else if(_oz(z,30,e,s,gg)){eDK.wxVkey=2
var oHK=_mz(z,'view',['catchtap',31,'class',1],[],e,s,gg)
var fIK=_oz(z,33,e,s,gg)
_(oHK,fIK)
_(eDK,oHK)
}
else if(_oz(z,34,e,s,gg)){eDK.wxVkey=3
var cJK=_mz(z,'view',['catch:tap',35,'class',1],[],e,s,gg)
var oLK=_n('view')
_rz(z,oLK,'class',37,e,s,gg)
var cMK=_oz(z,38,e,s,gg)
_(oLK,cMK)
_(cJK,oLK)
var hKK=_v()
_(cJK,hKK)
if(_oz(z,39,e,s,gg)){hKK.wxVkey=1
var oNK=_n('view')
_rz(z,oNK,'class',40,e,s,gg)
var lOK=_oz(z,41,e,s,gg)
_(oNK,lOK)
_(hKK,oNK)
}
hKK.wxXCkey=1
_(eDK,cJK)
}
else if(_oz(z,42,e,s,gg)){eDK.wxVkey=4
var aPK=_mz(z,'view',['catchtap',43,'class',1],[],e,s,gg)
var tQK=_oz(z,45,e,s,gg)
_(aPK,tQK)
_(eDK,aPK)
}
else{eDK.wxVkey=5
var eRK=_mz(z,'view',['catchtap',46,'class',1],[],e,s,gg)
var bSK=_oz(z,48,e,s,gg)
_(eRK,bSK)
_(eDK,eRK)
}
eDK.wxXCkey=1
_(oPJ,tCK)
_(r,oPJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/snapup-product/content/index.wxml'] = [$gwx83_XC_15, './pages/jd_live/components/common/snapup-product/content/index.wxml'];else __wxAppCode__['pages/jd_live/components/common/snapup-product/content/index.wxml'] = $gwx83_XC_15( './pages/jd_live/components/common/snapup-product/content/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/common/snapup-product/content/index.wxss'] = setCssToHead([".",[1],"product-item-right{position:relative;display:-webkit-flex;display:flex;-webkit-flex:auto;flex:auto;-webkit-flex-flow:column;flex-flow:column;min-height:100%;border-bottom:.5px solid #e5e5e5}\n.",[1],"no-border{border-bottom:none}\n.",[1],"product-item-right .",[1],"product-type{display:inline-block;padding:0 4px;margin-right:6px;font-size:12px;color:#fff;text-align:center;background:#fb001a;border-radius:6px}\n.",[1],"product-item-right .",[1],"product-title,.",[1],"product-item-right .",[1],"product-type{line-height:16px;vertical-align:middle}\n.",[1],"product-item-right .",[1],"product-item-name{display:-webkit-box;overflow:hidden;font-size:14px;color:#222;word-break:break-all;-webkit-line-clamp:2;-webkit-box-orient:vertical;line-height:21px;height:42px}\n.",[1],"product-item-right .",[1],"product-item-name-active{-webkit-line-clamp:1;height:21px!important}\n.",[1],"product-item-right .",[1],"product-item-benefit{display:-webkit-box;margin-top:2px;overflow:hidden;font-size:13px;color:red;word-break:break-all;-webkit-line-clamp:1;-webkit-box-orient:vertical;line-height:22px}\n.",[1],"exclusive-price-notice{height:16px;margin-top:7px}\n.",[1],"exclusive-coupon-text-left,.",[1],"exclusive-price-text{display:inline-block;vertical-align:top}\n.",[1],"exclusive-coupon-text-left{width:26px;height:16px;line-height:16px;text-align:center;background:linear-gradient(180deg,#5beff0,#1bcbcc);font-size:10px;color:#fff;border-radius:5px 0 0 5px}\n.",[1],"exclusive-coupon-text-right{display:inline-block;vertical-align:top;margin-right:5px;padding:0 5px;height:14px;line-height:14px;font-size:11px;color:#1bcbcc;border:1px solid #1bcbcc;border-left:none;border-radius:0 5px 5px 0}\n.",[1],"stock-number{padding:2px 4px;background:rgba(255,58,58,.1);border-radius:5px}\n.",[1],"stock-number,.",[1],"stock-number-icon{display:inline-block;vertical-align:top;height:12px}\n.",[1],"stock-number-icon{width:12px;background:url(https://img10.360buyimg.com/imagetools/jfs/t1/157983/3/13504/2048/605455e8E43ea753a/851407e373af6900.png) no-repeat 50%/contain}\n.",[1],"stock-number-text{display:inline-block;vertical-align:top;padding-left:2px;height:12px;line-height:12px;text-align:center;font-size:10px;color:#ff3a3a}\n.",[1],"product-item-right .",[1],"card-progress .",[1],"progress{position:relative;display:block;height:16px;font-size:10px;line-height:16px;color:#fff;background:#ff2121;border-radius:5px}\n.",[1],"product-item-right .",[1],"card-progress .",[1],"progress .",[1],"progress-bar{position:absolute;width:120px;height:16px;padding-left:6px;font-weight:700;line-height:16px;text-align:left}\n.",[1],"product-item-right .",[1],"product-bottom{margin-top:35px;width:100%;z-index:99999}\n.",[1],"product-item-right .",[1],"product-bottom_higher{margin-top:22px;width:100%;z-index:99999}\n.",[1],"product-item-right .",[1],"action-btn{float:right;width:76px;height:32px;text-align:center;line-height:32px;background:linear-gradient(180deg,#ff6047,#f70024);border-radius:16px;font-size:13px;color:#fff}\n.",[1],"product-item-right .",[1],"action-btn_before{background:#baefef}\n.",[1],"product-item-right .",[1],"action-btn_ing{line-height:1.5;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"product-item-right .",[1],"action-btn_ing .",[1],"btn-bottom{font-size:11px;line-height:1.2}\n.",[1],"product-item-right .",[1],"action-btn_disabled{background:#f2f2f2;font-size:13px;color:#b2b2b2}\n.",[1],"product-item-right .",[1],"action-btn .",[1],"product-item-right .",[1],"product-item-btn .",[1],"image{width:27px}\n.",[1],"product-historyLowest{margin-bottom:",[0,8],"}\n.",[1],"product-historyLowest .",[1],"product-historyLowest-text{display:inline-block;padding:1.5px 2px;height:10px;line-height:10px;font-size:10px;color:#ff3a3a;background:rgba(255,58,58,.1);border-radius:",[0,4],"}\n.",[1],"block-sku-tips{margin-bottom:12px}\n.",[1],"block-sku-tips-text{display:inline-block;padding:3.5px 6px;background-color:#fffde9;border-radius:9px;line-height:10px;font-size:10px;color:#ff8c3e}\n.",[1],"block-sku-tips-text:before{display:block;float:left;content:\x22\x22;margin-right:2px;width:10px;height:10px;background:url(https://img13.360buyimg.com/imagetools/jfs/t1/169454/23/4656/1375/60126590Ecf00d074/26cdb7c01d8f50c0.png) 50%/contain no-repeat}\n",],undefined,{path:"./pages/jd_live/components/common/snapup-product/content/index.wxss"});
}$gwx83_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_16 || [];
function gz$gwx83_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'product-item-price-container'])
Z([3,'product-item-price'])
Z([3,'product-item-normal'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'product']],[3,'promotionPrice']],[3,'isStrikeThru']],[1,'product-item-underline']])
Z([a,[3,'color: '],[[6],[[6],[[7],[3,'product']],[3,'promotionPrice']],[3,'textColor']]])
Z([[12],[[6],[[7],[3,'format']],[3,'isPrice']],[[5],[[6],[[6],[[7],[3,'product']],[3,'promotionPrice']],[3,'text']]]])
Z([3,'product-price-unit'])
Z([3,'￥'])
Z([a,[[12],[[6],[[7],[3,'format']],[3,'getInteger']],[[5],[[6],[[6],[[7],[3,'product']],[3,'promotionPrice']],[3,'text']]]]])
Z([[2,'!=='],[[12],[[6],[[7],[3,'format']],[3,'getDecimal']],[[5],[[6],[[6],[[7],[3,'product']],[3,'promotionPrice']],[3,'text']]]],[1,'00']])
Z([3,'product-price-decimal'])
Z([a,[3,'.'],[[12],[[6],[[7],[3,'format']],[3,'getDecimal']],[[5],[[6],[[6],[[7],[3,'product']],[3,'promotionPrice']],[3,'text']]]]])
Z([a,[[6],[[6],[[7],[3,'product']],[3,'promotionPrice']],[3,'text']]])
Z([[2,'&&'],[[12],[[6],[[7],[3,'format']],[3,'isPrice']],[[5],[[6],[[6],[[7],[3,'product']],[3,'promotionPrice']],[3,'text']]]],[[6],[[6],[[7],[3,'product']],[3,'promotionPriceTag']],[3,'text']]])
Z([3,'priceContainer'])
Z([3,'priceTag'])
Z([a,z[4][1],[[6],[[6],[[7],[3,'product']],[3,'promotionPriceTag']],[3,'textColor']],[3,';']])
Z([a,[3,'\n          '],[[2,'||'],[[6],[[6],[[7],[3,'product']],[3,'promotionPriceTag']],[3,'text']],[1,'']],[3,'\n        ']])
Z(z[2])
Z([[6],[[6],[[7],[3,'product']],[3,'marketPrice']],[3,'text']])
Z([a,[[2,'?:'],[[6],[[6],[[7],[3,'product']],[3,'marketPrice']],[3,'isStrikeThru']],[1,'product-item-underline'],[1,null]],[3,' product-item-second']])
Z([a,z[4][1],[[6],[[6],[[7],[3,'product']],[3,'marketPrice']],[3,'textColor']]])
Z(z[6])
Z(z[7])
Z([a,[[12],[[6],[[7],[3,'format']],[3,'getInteger']],[[5],[[6],[[6],[[7],[3,'product']],[3,'marketPrice']],[3,'text']]]]])
Z(z[9])
Z([a,z[11][1],[[12],[[6],[[7],[3,'format']],[3,'getDecimal']],[[5],[[6],[[6],[[7],[3,'product']],[3,'marketPrice']],[3,'text']]]]])
Z([[6],[[6],[[7],[3,'product']],[3,'marketPriceTag']],[3,'tagImg']])
Z([3,'priceContainer second'])
Z(z[15])
Z([a,[3,'background: url('],z[27],[3,') top/contain no-repeat; color: '],[[6],[[6],[[7],[3,'product']],[3,'marketPriceTag']],[3,'textColor']],z[16][3]])
Z([a,z[17][1],[[2,'||'],[[6],[[6],[[7],[3,'product']],[3,'marketPriceTag']],[3,'text']],[1,'']],z[17][3]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_16=true;
var x=['./pages/jd_live/components/common/snapup-product/content/price/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_16_1()
var xUK=_n('view')
_rz(z,xUK,'class',0,e,s,gg)
var oVK=_n('view')
_rz(z,oVK,'class',1,e,s,gg)
var fWK=_n('view')
_rz(z,fWK,'class',2,e,s,gg)
var hYK=_mz(z,'span',['class',3,'style',1],[],e,s,gg)
var oZK=_v()
_(hYK,oZK)
if(_oz(z,5,e,s,gg)){oZK.wxVkey=1
var o2K=_n('text')
_rz(z,o2K,'class',6,e,s,gg)
var l3K=_oz(z,7,e,s,gg)
_(o2K,l3K)
_(oZK,o2K)
var a4K=_n('text')
var t5K=_oz(z,8,e,s,gg)
_(a4K,t5K)
_(oZK,a4K)
var c1K=_v()
_(oZK,c1K)
if(_oz(z,9,e,s,gg)){c1K.wxVkey=1
var e6K=_n('text')
_rz(z,e6K,'class',10,e,s,gg)
var b7K=_oz(z,11,e,s,gg)
_(e6K,b7K)
_(c1K,e6K)
}
c1K.wxXCkey=1
}
else{oZK.wxVkey=2
var o8K=_n('text')
var x9K=_oz(z,12,e,s,gg)
_(o8K,x9K)
_(oZK,o8K)
}
oZK.wxXCkey=1
_(fWK,hYK)
var cXK=_v()
_(fWK,cXK)
if(_oz(z,13,e,s,gg)){cXK.wxVkey=1
var o0K=_n('view')
_rz(z,o0K,'class',14,e,s,gg)
var fAL=_mz(z,'view',['class',15,'style',1],[],e,s,gg)
var cBL=_oz(z,17,e,s,gg)
_(fAL,cBL)
_(o0K,fAL)
_(cXK,o0K)
}
cXK.wxXCkey=1
_(oVK,fWK)
var hCL=_n('view')
_rz(z,hCL,'class',18,e,s,gg)
var oDL=_v()
_(hCL,oDL)
if(_oz(z,19,e,s,gg)){oDL.wxVkey=1
var oFL=_mz(z,'span',['class',20,'style',1],[],e,s,gg)
var aHL=_n('text')
_rz(z,aHL,'class',22,e,s,gg)
var tIL=_oz(z,23,e,s,gg)
_(aHL,tIL)
_(oFL,aHL)
var eJL=_n('text')
var bKL=_oz(z,24,e,s,gg)
_(eJL,bKL)
_(oFL,eJL)
var lGL=_v()
_(oFL,lGL)
if(_oz(z,25,e,s,gg)){lGL.wxVkey=1
var oLL=_n('text')
var xML=_oz(z,26,e,s,gg)
_(oLL,xML)
_(lGL,oLL)
}
lGL.wxXCkey=1
_(oDL,oFL)
}
var cEL=_v()
_(hCL,cEL)
if(_oz(z,27,e,s,gg)){cEL.wxVkey=1
var oNL=_n('view')
_rz(z,oNL,'class',28,e,s,gg)
var fOL=_mz(z,'view',['class',29,'style',1],[],e,s,gg)
var cPL=_oz(z,31,e,s,gg)
_(fOL,cPL)
_(oNL,fOL)
_(cEL,oNL)
}
oDL.wxXCkey=1
cEL.wxXCkey=1
_(oVK,hCL)
_(xUK,oVK)
_(r,xUK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/snapup-product/content/price/index.wxml'] = [$gwx83_XC_16, './pages/jd_live/components/common/snapup-product/content/price/index.wxml'];else __wxAppCode__['pages/jd_live/components/common/snapup-product/content/price/index.wxml'] = $gwx83_XC_16( './pages/jd_live/components/common/snapup-product/content/price/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/common/snapup-product/content/price/index.wxss'] = setCssToHead([".",[1],"product-item-price-container{float:left;width:60%;min-height:32px}\n.",[1],"product-item-price-container .",[1],"product-item-price{position:relative;display:-webkit-flex;display:flex;margin-bottom:4px;min-height:32px;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:flex-end;justify-content:flex-end;font-family:JDZH-Regular,Helvetica,Arial,sans-serif}\n.",[1],"product-item-normal{display:block;font-size:18px;line-height:18px}\n.",[1],"product-price-decimal,.",[1],"product-price-suffix,.",[1],"product-price-unit{display:inline;font-size:12px}\n.",[1],"product-price-suffix{margin-left:2px}\n.",[1],"product-item-normal.",[1],"emptyPrice{position:absolute;bottom:4px}\n.",[1],"product-item-normal .",[1],"product-item-second{font-size:13px}\n.",[1],"product-item-normal .",[1],"product-item-underline{font-size:13px;text-decoration:line-through}\n.",[1],"product-item-normal .",[1],"priceContainer{position:relative;display:inline-block;margin-top:-4px;margin-left:5px;font-size:10px;vertical-align:middle}\n.",[1],"product-item-normal .",[1],"priceTag{margin-top:4px;min-width:30px;height:13px;padding:0 5px 0 3px;font-size:12px;font-weight:700;line-height:16px;color:#fff;text-align:center;white-space:nowrap;background-size:100% 100%}\n.",[1],"product-item-normal .",[1],"product-plus{display:inline-block;width:38px;height:16px;margin-top:-4px;font-size:10px;line-height:16px;color:#f8eb7e;text-align:center;vertical-align:middle;background:url(~@assets/plus.png-do-not-use-local-path-./pages/jd_live/components/common/snapup-product/content/price/index.wxss\x261\x261325) no-repeat;background-size:100%}\n",],undefined,{path:"./pages/jd_live/components/common/snapup-product/content/price/index.wxss"});
}$gwx83_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_17 || [];
function gz$gwx83_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'debounceDetail'])
Z([a,[3,'product-item '],[[2,'?:'],[[7],[3,'whiteBg']],[1,'white-bg'],[1,'']]])
Z([3,'product-item-left'])
Z([3,'product-item-img'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'product']],[3,'img']])
Z([3,'236'])
Z([a,[3,'product-item-num '],[[2,'&&'],[[6],[[7],[3,'product']],[3,'top']],[1,'product-item-top']]])
Z([a,[3,'\n      '],[[2,'?:'],[[6],[[7],[3,'product']],[3,'top']],[1,'top'],[[6],[[7],[3,'product']],[3,'sort']]],[3,'\n    ']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'product']],[3,'promotionStatus']],[1,2]],[[2,'==='],[[6],[[7],[3,'product']],[3,'promotionStatus']],[1,4]]])
Z([3,'close-status'])
Z([[2,'==='],[[6],[[7],[3,'product']],[3,'promotionStatus']],[1,2]])
Z([3,'close-status-text_over'])
Z([3,'抢购'])
Z(z[12])
Z([3,'结束'])
Z([3,'close-status-text'])
Z([3,'已抢光'])
Z([3,'debounceTrade'])
Z([3,'updateStatus'])
Z([[7],[3,'fixedNotice']])
Z([[7],[3,'live']])
Z([[7],[3,'product']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_17=true;
var x=['./pages/jd_live/components/common/snapup-product/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_17_1()
var oRL=_mz(z,'view',['catchtap',0,'class',1],[],e,s,gg)
var cSL=_n('view')
_rz(z,cSL,'class',2,e,s,gg)
var lUL=_mz(z,'jd-image',['lazyLoad',-1,'class',3,'mode',1,'src',2,'width',3],[],e,s,gg)
_(cSL,lUL)
var aVL=_n('view')
_rz(z,aVL,'class',7,e,s,gg)
var tWL=_oz(z,8,e,s,gg)
_(aVL,tWL)
_(cSL,aVL)
var oTL=_v()
_(cSL,oTL)
if(_oz(z,9,e,s,gg)){oTL.wxVkey=1
var eXL=_n('view')
_rz(z,eXL,'class',10,e,s,gg)
var bYL=_v()
_(eXL,bYL)
if(_oz(z,11,e,s,gg)){bYL.wxVkey=1
var oZL=_n('view')
_rz(z,oZL,'class',12,e,s,gg)
var x1L=_oz(z,13,e,s,gg)
_(oZL,x1L)
_(bYL,oZL)
var o2L=_n('view')
_rz(z,o2L,'class',14,e,s,gg)
var f3L=_oz(z,15,e,s,gg)
_(o2L,f3L)
_(bYL,o2L)
}
else{bYL.wxVkey=2
var c4L=_n('view')
_rz(z,c4L,'class',16,e,s,gg)
var h5L=_oz(z,17,e,s,gg)
_(c4L,h5L)
_(bYL,c4L)
}
bYL.wxXCkey=1
_(oTL,eXL)
}
oTL.wxXCkey=1
_(oRL,cSL)
var o6L=_mz(z,'content',['bind:gotrade',18,'bindchangestatus',1,'fixedNotice',2,'live',3,'product',4],[],e,s,gg)
_(oRL,o6L)
_(r,oRL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/snapup-product/index.wxml'] = [$gwx83_XC_17, './pages/jd_live/components/common/snapup-product/index.wxml'];else __wxAppCode__['pages/jd_live/components/common/snapup-product/index.wxml'] = $gwx83_XC_17( './pages/jd_live/components/common/snapup-product/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/common/snapup-product/index.wxss'] = setCssToHead([".",[1],"product-item{position:relative;display:-webkit-flex;display:flex;min-height:112px;padding:8px 15px 0;font-size:12px}\n.",[1],"product-item.",[1],"white-bg{background-color:#fff}\n.",[1],"product-item:last-child .",[1],"product-item-right{border-bottom:none}\n.",[1],"product-item-left{position:relative;-webkit-flex:0 0 110px;flex:0 0 110px;margin-right:10px}\n.",[1],"product-item-left .",[1],"product-item-img{width:118px;height:118px;border-radius:10px}\n.",[1],"product-item-left .",[1],"product-item-num{width:19px;height:16px;font-family:JDZH-Regular,Helvetica,Arial,sans-serif;line-height:16px;background:rgba(0,0,0,.4)}\n.",[1],"product-item-left .",[1],"product-item-num,.",[1],"product-item-left .",[1],"product-item-top{position:absolute;top:0;left:0;font-size:10px;color:#fff;text-align:center;border-top-left-radius:8px;border-bottom-right-radius:8px}\n.",[1],"product-item-left .",[1],"product-item-top{width:27px;height:15px;line-height:15px;background-image:linear-gradient(135deg,#ff5f8c,#ff2121)}\n.",[1],"product-item-left .",[1],"product-item-bottom{position:absolute;bottom:0;left:0;display:-webkit-box;width:110px;height:20px;font-size:11px;line-height:20px;color:#fff;text-align:center;word-break:break-all;background-image:linear-gradient(135deg,#ff5f8c,#ff2121);border-radius:0 0 8px 8px;-webkit-line-clamp:1;-webkit-box-orient:vertical}\n.",[1],"close-status{position:absolute;margin:auto;left:0;top:0;right:0;bottom:0;width:75px;height:75px;text-align:center;background:rgba(0,0,0,.3);border-radius:50%;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"close-status-text,.",[1],"close-status-text_over{position:relative;font-size:16px;color:#fff}\n.",[1],"product-item-left .",[1],"product-item-explain{box-sizing:border-box;position:absolute;top:81.5px;left:50%;-webkit-transform:translateX(-50%);transform:translateX(-50%);color:#fff;background:rgba(0,0,0,.5);border-radius:28px;padding:4px 12px;white-space:nowrap}\n.",[1],"product-item-left .",[1],"product-item-explain.",[1],"disabled{opacity:.5}\n.",[1],"product-item-explain .",[1],"explain-icon{display:inline-block;height:10px;width:10px;background-size:100%;margin-right:4px}\n.",[1],"explain-icon.",[1],"type-1{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAACXBIWXMAAAsTAAALEwEAmpwYAAADj0lEQVQ4y3WR70+VZRjHr/PI+cU4OVjLKdgmNqPSULTVVrRFoc2yhMjsFKQvjLVYm+/9C3gjeE5m2ewHTk8SzMBqYcPG6hj+IjzhBq021ot4pcPD6RXe377XdT+Qa+vZPruv+7q+3+99P88j+OV1cdffFCgTewNM7RP80ZXA9NtpkiOzbqZzEcTNaG29NH5/N2Fa9dBrGcwSN7FXMJmO4NYhNtJCURtu7J8mwBS5YRRDlvZwqlHt5BtiXmZolhaCv94TXHlVb9lNEJJ3hfZO/Nr+KAodVQZr7fE2+bt03bj8iuDPg5YluNQa4Eqb4Npr3QS4tmeRJ3Vhgq9Q6BCGcCXX28OavckOfdUu1XoPvVeZcbk1YGCL0sZgcF3kaTspFFzcrUFlmHqL33V/xMO60FFGo5iGWqeeSy3wGS38huMvJZB/cZrA5Xd14eeXVRjVD2wmpbD001hf3SNOZ6pRrXrMy4yLuxLixp5PY2wH3NiOPH7YLph5R9xPOwXjreJo/u9jgZzhxxcEvx3g2iz0553P4A8ZbcoRuNGmTow+I7jwbJmdPL5b/u/RmWlUqx7vBS405QQjT80SYKSx3p1/WvDtEwHO1gsGN3nONfwbxHq5rxrVfk/P+cZ6zXAjjbOCbx5fJEX33ZMr8fVjgq82C/ofDDDwSIQIvnyYARs9WmtPZ6oZopYe8zJDswRDDSDzGG5Y7YYbkji3tdyMZzd7o9ZfPODxgRE/e4hh28oxvDVJVlvG0Bbo9eEGNzneoBQyR3poimMgDOjfIDizwdcDdljcNF5rPje4UTOgrwfiyN+kiDO2V3rQX8eguoC1eLSuEz9b1hVDr2Yw8HQtcKr2Nk6tq8bRlRHk1j9nvdO1c6yTXGWZ3HoJe3OmUe3JdRH6qy2DPUHfWqCvZh6frSnHyfsFx++Ncl8kJde3NkVUczfaK5nm46qoedSrGX01DPxkFcg8TtxXyVX3upbIAk6sqiAS9peosJnXVNrce+c1izeqArnFU2Luo0qeVhPlvkhK7nhViqjGcJ6UzkzzeXXUPJ9WxyyDWYIPUgvkDtmOo0ndNxOQORy7J4ljKe15tNaezkxT0YwPK8S8PmNBkE1kkYnDZeJ3uN6EX4FMotcdiQmOxAJkedD7Sautl030hhpqEzfdkodZgt4ghp4VWRwOigTucLBg+8yKOLJxhkQjFIqFWs3ATBBXjWnpMa96mPUPaVJ0U4OwXbEAAAAASUVORK5CYII\x3d)}\n.",[1],"explain-icon.",[1],"type-2{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAACXBIWXMAAAsTAAALEwEAmpwYAAAD0ElEQVQ4y4WV309UVxDH5+5dgjZnuy2kuLWuBkSEVKTSptiWoqAiVQSh7YrRmGqa0oc+tP+A/gF9KC020mhkW5AFpOVXRbsKC4qrrgWqRk1JmzTxySdLwoUH4/n2e+7dB5Passknc+7MnO+ZmXtzVjD7seD3VwWzzXEyhdlPSnD3Iz5/Krh1wAauCKb3C2bInf2y5A/3DhuCZBH3joA8wd3Dx/DXZxkUFExFbEx9aGF6n1kLfv3g/wW12XTrQAC3D/6tbx98TLtIQGbor6AYq2sSpBpsTO4U3NwruF4nuFb3HxVORwyKFSzo6X1zeqapjOtzBB6Rr/BbU4CCgsldPlzdbeHaHkGyls/vPUPQJKYaFHGQalxAvNx2W7v5fjN9j3SqEfT/oVMNdXpyFyuj0OVqPxKVgokdgvFttNufEjQnJWuVTtY6ZJ6tBDFZYwRFX68Ps5oexpEmiuSeECaqBfEKS49u9enEdsEohS9VpAUv7zQo4qRRGGfCjb0Z7qySbO9KTYT+BwTkISs8pC9uEYyxyni5HxfeElwsF/zytnjOsUqFsSrHw6zpG93K4df7KOijoGktC4mqNsbAPFI5SPIpyG7qRVNMU5gnvGtQDDhplJtk/Fd3M7mRHdTYSGwTnagyrVUzdp85IPM6/s7n6AgLRt4UXNhMwZEygyJOGpX2eeMYo4gRm9hhsSIb45xZfItp8yjOlwHnN4O5cQwUWhgqoeDQJoPCcKnjMlSqiLj0rCWFonvXk3UWegts3VvAw0r9emjTUeaAe4Hh10eALznrSgr2bzAo/FTseJg1fYauNYLvV4ruyrXRR+HudcZfjf7i+wS6f8O8Htj4BS5xPD+/YQqzBGfXk0JF66RRrq+vSPDDKz4K+tCVa56z6G8j8CgcpC+fwoJYSPTga263rCLPoBDLc1zMujtfEH05Ax2rKLqS8dwIYw8IdCzvIeOHYFo3h/YX+/VwqeiBEgFFucFsWqV0R9jh25pnRUF0c3anc4TPYYr20IKWhKPoXB1CbK030x+LfIjx8DO57ui8D7t9hUGhPeTo9hUL6Cuw0faC8TWTRwSM/cmK69AZFt25mi3m+Tlvb1ym0rNFT902J7MEJ7MU7QLtHG0Z7TkCl1PZLSRAQaGgD2fWWJytuLDSf18OJwKGAJkjj8kiAZnBd8EKfSpbKCg6GrL5IoyoNyZ+zM++vlozBd9kBnVrpsM1yBMcX34Mx5/LQNvzrD7b1qdfsuB2QvH20BI39gklOELbYid1i30HX/s3onWZ4NvlQkEb2YxFcziaFymYs+Q/wD+sKPVtJJ6/CgAAAABJRU5ErkJggg\x3d\x3d)}\n",],undefined,{path:"./pages/jd_live/components/common/snapup-product/index.wxss"});
}$gwx83_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_18 || [];
function gz$gwx83_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'close-page'])
Z([[7],[3,'live']])
Z([[7],[3,'pullFlow']])
Z([3,'^bg-drop'])
Z([3,'empty-content'])
Z([3,'empty-icon'])
Z([3,'empty-text'])
Z([3,'直播已结束，快去看看其他直播吧~'])
Z([3,'goBack'])
Z([3,'empty-btn'])
Z([3,'返回'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_18=true;
var x=['./pages/jd_live/components/liveRoom/closed/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_18_1()
var o8L=_n('view')
_rz(z,o8L,'class',0,e,s,gg)
var l9L=_mz(z,'status-bar',['live',1,'pullFlow',1],[],e,s,gg)
_(o8L,l9L)
var a0L=_n('view')
_rz(z,a0L,'class',3,e,s,gg)
_(o8L,a0L)
var tAM=_n('view')
_rz(z,tAM,'class',4,e,s,gg)
var eBM=_n('view')
_rz(z,eBM,'class',5,e,s,gg)
_(tAM,eBM)
var bCM=_n('view')
_rz(z,bCM,'class',6,e,s,gg)
var oDM=_oz(z,7,e,s,gg)
_(bCM,oDM)
_(tAM,bCM)
var xEM=_mz(z,'button',['catch:tap',8,'class',1],[],e,s,gg)
var oFM=_oz(z,10,e,s,gg)
_(xEM,oFM)
_(tAM,xEM)
_(o8L,tAM)
_(r,o8L)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/closed/index.wxml'] = [$gwx83_XC_18, './pages/jd_live/components/liveRoom/closed/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/closed/index.wxml'] = $gwx83_XC_18( './pages/jd_live/components/liveRoom/closed/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/liveRoom/closed/index.wxss'] = setCssToHead([".",[1],"close-page{position:relative;height:100vh;width:100vw}\n.",[1],"empty-content{position:absolute;top:30vh;width:100%;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center}\n.",[1],"empty-content .",[1],"empty-icon{width:120px;height:120px;background:50%/contain no-repeat url(https://img13.360buyimg.com/imagetools/jfs/t1/234193/30/7144/11318/6579bc8eFb7d1a933/77b231ab5b03798c.png)}\n.",[1],"empty-content .",[1],"empty-text{color:#8c8c8c;font-size:12px;font-style:normal;font-weight:400}\n.",[1],"empty-content .",[1],"empty-btn{display:-webkit-flex;display:flex;margin-top:16px;padding:6px 8px;min-width:60px;height:auto;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;gap:4px;border-radius:24px;border:.5px solid #ccc;font-size:12px;line-height:14px;font-style:normal;font-weight:400;color:#ccc}\n",],undefined,{path:"./pages/jd_live/components/liveRoom/closed/index.wxss"});
}$gwx83_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_19 || [];
function gz$gwx83_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'height: 100vh'])
Z([[7],[3,'live']])
Z([[7],[3,'pullFlow']])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'pullFlow']],[3,'screen']],[1,0]],[1,'fill'],[1,'contain']])
Z([3,'video'])
Z([[6],[[7],[3,'pullFlow']],[3,'blurredImg']])
Z([[7],[3,'safeArea']])
Z([[7],[3,'showMini']])
Z([[7],[3,'videoUrl']])
Z([3,'left'])
Z(z[9])
Z([[6],[[7],[3,'product']],[3,'sku']])
Z(z[1])
Z([[7],[3,'product']])
Z([3,'goBack'])
Z([3,'back-to-live'])
Z([a,[3,'回到'],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'pullFlow']],[3,'status']],[1,3]],[1,'回放'],[1,'直播']]])
Z([3,'right'])
Z(z[17])
Z([3,'^bg-drop'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_19=true;
var x=['./pages/jd_live/components/liveRoom/explain/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_19_1()
var cHM=_n('view')
_rz(z,cHM,'style',0,e,s,gg)
var hIM=_mz(z,'status-bar',['live',1,'pullFlow',1],[],e,s,gg)
_(cHM,hIM)
var oJM=_mz(z,'player',['autoPlay',-1,'fillMode',3,'mode',1,'poster',2,'safeArea',3,'showMini',4,'src',5],[],e,s,gg)
var cKM=_mz(z,'view',['class',9,'slot',1],[],e,s,gg)
var oLM=_v()
_(cKM,oLM)
if(_oz(z,11,e,s,gg)){oLM.wxVkey=1
var lMM=_mz(z,'pop-card',['live',12,'popCard',1],[],e,s,gg)
_(oLM,lMM)
}
var aNM=_mz(z,'button',['catchtap',14,'class',1],[],e,s,gg)
var tOM=_oz(z,16,e,s,gg)
_(aNM,tOM)
_(cKM,aNM)
oLM.wxXCkey=1
oLM.wxXCkey=3
_(oJM,cKM)
var ePM=_mz(z,'view',['class',17,'slot',1],[],e,s,gg)
var bQM=_n('share')
_(ePM,bQM)
_(oJM,ePM)
_(cHM,oJM)
var oRM=_n('view')
_rz(z,oRM,'class',19,e,s,gg)
_(cHM,oRM)
_(r,cHM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/explain/index.wxml'] = [$gwx83_XC_19, './pages/jd_live/components/liveRoom/explain/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/explain/index.wxml'] = $gwx83_XC_19( './pages/jd_live/components/liveRoom/explain/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/liveRoom/explain/index.wxss'] = setCssToHead([".",[1],"back-to-live{width:74px;height:30px;background:linear-gradient(90deg,#fa4454,#eb1d5a);border-radius:15px;box-shadow:0 1px 5px 0 rgba(0,0,0,.22);font-size:12px;padding-left:12px;padding-right:12px;color:#fff;margin-right:4px}\n.",[1],"video-process-bar{margin:0 12px;bottom:12px;padding-bottom:env(safe-area-inset-bottom)}\n.",[1],"left{position:relative}\n",],undefined,{path:"./pages/jd_live/components/liveRoom/explain/index.wxss"});
}$gwx83_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_20 || [];
function gz$gwx83_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'historyList']],[3,'length']],[1,0]])
Z([[7],[3,'poster']])
Z([[2,'!'],[[7],[3,'notMobile']]])
Z([3,'changePage'])
Z([3,'swiper'])
Z([3,'500'])
Z([3,'easeOutCubic'])
Z([3,'true'])
Z([3,'liveRoomKey'])
Z([[7],[3,'historyList']])
Z([3,'*this'])
Z([[2,'&&'],[[2,'<'],[[2,'-'],[[7],[3,'current']],[[7],[3,'index']]],[1,2]],[[2,'<'],[[2,'-'],[[7],[3,'index']],[[7],[3,'current']]],[1,2]]])
Z([[9],[[9],[[9],[[8],'pullFlow',[[6],[[7],[3,'lives']],[[7],[3,'liveRoomKey']]]],[[8],'liveRoomKey',[[7],[3,'liveRoomKey']]]],[[8],'show',[[2,'==='],[[7],[3,'current']],[[7],[3,'index']]]]],[[8],'errMsg',[[7],[3,'errMsg']]]])
Z([3,'LiveRoom'])
Z([3,'live-room-bg'])
Z([3,'https://privatedomain.storage.jd.com/prod/miniprogram/assets/bg_27ecd880.png'])
Z(z[4])
Z([[6],[[7],[3,'historyList']],[[7],[3,'current']]])
Z([[9],[[9],[[9],[[8],'pullFlow',[[6],[[7],[3,'lives']],[[6],[[7],[3,'historyList']],[[7],[3,'current']]]]],[[8],'liveRoomKey',[[6],[[7],[3,'historyList']],[[7],[3,'current']]]]],[[8],'show',[1,true]]],[[8],'errMsg',[[7],[3,'errMsg']]]])
Z(z[13])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_20=true;
var x=['./pages/jd_live/components/liveRoom/index.wxml','liveRoomTpl.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_20_1()
var oTM=e_[x[0]].i
_ai(oTM,x[1],e_,x[0],1,1)
var cVM=_mz(z,'loading',['hide',0,'poster',1],[],e,s,gg)
_(r,cVM)
var fUM=_v()
_(r,fUM)
if(_oz(z,2,e,s,gg)){fUM.wxVkey=1
var hWM=_mz(z,'swiper',['bindanimationfinish',3,'class',1,'duration',2,'easingFunction',3,'vertical',4],[],e,s,gg)
var oXM=_v()
_(hWM,oXM)
var cYM=function(l1M,oZM,a2M,gg){
var e4M=_n('swiper-item')
var b5M=_v()
_(e4M,b5M)
if(_oz(z,11,l1M,oZM,gg)){b5M.wxVkey=1
var o6M=_v()
_(b5M,o6M)
var x7M=_oz(z,13,l1M,oZM,gg)
var o8M=_gd(x[0],x7M,e_,d_)
if(o8M){
var f9M=_1z(z,12,l1M,oZM,gg) || {}
var cur_globalf=gg.f
o6M.wxXCkey=3
o8M(f9M,f9M,o6M,gg)
gg.f=cur_globalf
}
else _w(x7M,x[0],18,20)
}
else{b5M.wxVkey=2
var c0M=_mz(z,'image',['class',14,'src',1],[],l1M,oZM,gg)
_(b5M,c0M)
}
b5M.wxXCkey=1
_(a2M,e4M)
return a2M
}
oXM.wxXCkey=2
_2z(z,9,cYM,e,s,gg,oXM,'liveRoomKey','index','*this')
_(fUM,hWM)
}
else{fUM.wxVkey=2
var hAN=_n('view')
_rz(z,hAN,'class',16,e,s,gg)
var oBN=_v()
_(hAN,oBN)
if(_oz(z,17,e,s,gg)){oBN.wxVkey=1
var cCN=_v()
_(oBN,cCN)
var oDN=_oz(z,19,e,s,gg)
var lEN=_gd(x[0],oDN,e_,d_)
if(lEN){
var aFN=_1z(z,18,e,s,gg) || {}
var cur_globalf=gg.f
cCN.wxXCkey=3
lEN(aFN,aFN,cCN,gg)
gg.f=cur_globalf
}
else _w(oDN,x[0],34,16)
}
oBN.wxXCkey=1
_(fUM,hAN)
}
fUM.wxXCkey=1
oTM.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/index.wxml'] = [$gwx83_XC_20, './pages/jd_live/components/liveRoom/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/index.wxml'] = $gwx83_XC_20( './pages/jd_live/components/liveRoom/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/liveRoom/index.wxss'] = setCssToHead([".",[1],"swiper{width:100%;height:100vh;background-color:#211138;background-position:50% 50%;background-size:cover}\n.",[1],"live-bg,.",[1],"live-room-bg{position:absolute;top:0;right:0;bottom:0;left:0;width:auto;height:auto}\n.",[1],"bg-drop{position:fixed;top:0;right:0;bottom:0;left:0}\n.",[1],"bg-drop:before{top:0;height:140px;opacity:.25;background:linear-gradient(180deg,#000,transparent)}\n.",[1],"bg-drop:after,.",[1],"bg-drop:before{position:absolute;content:\x22\\200b\x22;display:block;width:100%}\n.",[1],"bg-drop:after{bottom:0;height:calc(env(safe-area-inset-bottom) + 206px);opacity:.3;background:linear-gradient(0deg,#000,transparent)}\n.",[1],"bg-drop.",[1],"clear:before{height:50px}\n.",[1],"bg-drop.",[1],"clear:after{display:none}\n.",[1],"hide-live{position:relative;right:100%}\n.",[1],"show-live{height:100vh;width:100%}\n.",[1],"f8be360ead1f4a3d9afb5e312b845ebb{position:absolute;width:32px;height:32px;border:1px solid #cdcdcd;opacity:0;left:-100%;top:-100%;z-index:-2147483648}\n",],undefined,{path:"./pages/jd_live/components/liveRoom/index.wxss"});
}$gwx83_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_21 || [];
function gz$gwx83_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[7],[3,'liveBroadcast']]]],[[7],[3,'noticeShow']]])
Z([3,'announcement'])
Z([3,'ann-img'])
Z([3,'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAABGdBTUEAALGPC/xhBQAAAAFzUkdCAK7OHOkAAAAgY0hSTQAAeiYAAICEAAD6AAAAgOgAAHUwAADqYAAAOpgAABdwnLpRPAAAAAZiS0dEAP8A/wD/oL2nkwAAAllJREFUaN7tmD1IHEEUx089gopCkDSKKNwhWKoE5AziV6nYaCXYCIZAbCRgOAkIASUQEhBttFBQMFFUsBADAQsRBbkkpEijIR/NgVVQ1Hh+bf4DTxkmM3t6N3PuJfOHX3FzOzvv7b438976fFZWVlZWVlb/mRzHqQfPQB8IpZPhVWDN+VszwO9lw/1gCJw6avV61fgS8Ekw9giMgDlu7LvijT0BwVQbnQEawRQ4FIxfBQG67g43fs7NrxZCbTtVhpeB5+CHJETOwQBzTphzJW4sKszdMWn0XfAQrIMLieFnYB5UKubLHPhAQzF6i0ETSdlCMfxbkZRRStzSOPeSOVAA2kGhbsPvg2GwqzCaPbFF0HrdbVHmgG6Dp8Em+OqyBW6BHnAvgTXMOID71VH8qvQTDILyJNcx5sBHidF7YBI0gExN6xhzgD81H1A45RoIU1kSB0GYtt1wQruQ0eSK78BO0ufAv+AAH0IhUAGy0ymEZEn8C4yBGl0vxmQSs6bjxGUbXfa0A1w5uwAikgKt3/MOCAsxDrj1AunmQAZ3MrOqMy/O9TmgFrSBLvBYVpy5JDFrZKp0O/FZ6GOLXK59JMkbtjHkX8OBbW6YNTbVuhzoltT670CHeErj94Yi+d+zTuyG50BUZxiNKwzbBxOgGbzgxo/BW6HZYX1EFvUVspYySFVwjP6L6A6lVnqSbtXqpUZpTlgYXwGz3O9vknUKqbEpMJXYxeAp+OISLrnc9a9cHO333aaoWn1NSbcEOsWSm7bilxLj33j6w5bE2aa0/LRoZWVlZWVlJegPX+H3WfFZISIAAABEZVhJZk1NACoAAAAIAAGHaQAEAAAAAQAAABoAAAAAAAOgAQADAAAAAQABAACgAgAEAAAAAQAAAGCgAwAEAAAAAQAAAGAAAAAAqTNfTgAAAABJRU5ErkJggg\x3d\x3d'])
Z([3,'ann-text'])
Z([3,'ann-scroll'])
Z([a,[3,' '],[[7],[3,'liveBroadcast']],[3,' ']])
Z([3,'closeNotice'])
Z([3,'noticeClose'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_21=true;
var x=['./pages/jd_live/components/liveRoom/live/announcement/announcement.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_21_1()
var eHN=_v()
_(r,eHN)
if(_oz(z,0,e,s,gg)){eHN.wxVkey=1
var bIN=_n('view')
_rz(z,bIN,'class',1,e,s,gg)
var oJN=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(bIN,oJN)
var xKN=_n('view')
_rz(z,xKN,'class',4,e,s,gg)
var oLN=_n('text')
_rz(z,oLN,'class',5,e,s,gg)
var fMN=_oz(z,6,e,s,gg)
_(oLN,fMN)
_(xKN,oLN)
_(bIN,xKN)
var cNN=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
_(bIN,cNN)
_(eHN,bIN)
}
eHN.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/live/announcement/announcement.wxml'] = [$gwx83_XC_21, './pages/jd_live/components/liveRoom/live/announcement/announcement.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/live/announcement/announcement.wxml'] = $gwx83_XC_21( './pages/jd_live/components/liveRoom/live/announcement/announcement.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/liveRoom/live/announcement/announcement.wxss'] = setCssToHead([".",[1],"announcement{line-height:28px;height:28px;background:linear-gradient(270deg,transparent,#000);border-radius:50px;opacity:.3;font-size:13px;color:#fff;position:absolute;top:0;z-index:10;padding-left:42px;padding-right:20px;-webkit-animation:noticeInLeft 10s linear forwards;animation:noticeInLeft 10s linear forwards;display:-webkit-flex;display:flex;width:229px}\n.",[1],"ann-img{width:24px;height:24px;position:absolute;left:6px;top:2px}\n.",[1],"ann-text{position:relative;width:100%;height:28px;overflow:hidden}\n.",[1],"ann-scroll{display:inline-block;white-space:nowrap;-webkit-animation:scroll 8s linear infinite normal;animation:scroll 8s linear infinite normal;position:absolute;left:100%}\n@-webkit-keyframes scroll{0%{-webkit-transform:translateX(0);transform:translateX(0)}\nto{-webkit-transform:translateX(calc(-100% - 229px));transform:translateX(calc(-100% - 229px))}\n}@keyframes scroll{0%{-webkit-transform:translateX(0);transform:translateX(0)}\nto{-webkit-transform:translateX(calc(-100% - 229px));transform:translateX(calc(-100% - 229px))}\n}.",[1],"announcement:before{content:\x22\x22;width:36px;height:28px;position:absolute;left:0;top:0;background:linear-gradient(180deg,#ff6047,#f70024);border-radius:28px}\n.",[1],"noticeClose{position:absolute;top:-1px;left:93%;z-index:999;display:inline-block;width:26px;height:26px;background:url(\x22data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAMAAAANIilAAAAAGFBMVEVHcEz///////////////////////////8dS1W+AAAAB3RSTlMA/Ffj/VBJcWqK1AAAAN9JREFUeNrtllEPgyAMhEsR/v/vxRQ2MXMbXCFLs8QH7g28TxGvRaKlpaUbyTfjSLxl6AyOg4xh2njnAljOgaW5wL0tFjDJJYLJdpwgXdnUTjtsc3k+CWBkVFgA91aNRXBrVlkIf9t1FsOfwIBV4DcyYjX4BdGIVeGTliO+KqvDVyB1ti+MS8+MHnEUyvr9LfXMg2XXVfmiW0wb5oefiop48gK7w39CYomnpTAsJWlpBpY29EsDbOMToC272pHDJCQuwAUWrmmZnxhwY+uzZ+8chXjHB10mn9afwdLSjfUA25qQWjDpOdMAAAAASUVORK5CYII\x3d\x22) no-repeat;background-size:contain}\n@-webkit-keyframes noticeInLeft{0%,60%,90%,to{-webkit-animation-timing-function:cubic-bezier(.215,.61,.355,1);animation-timing-function:cubic-bezier(.215,.61,.355,1)}\n0%{opacity:0;-webkit-transform:translate3d(-2000px,0,0);transform:translate3d(-2000px,0,0)}\n10%{opacity:1;-webkit-transform:translateZ(0);transform:translateZ(0)}\n75%{opacity:1;-webkit-transform:translateZ(0);transform:translateZ(0)}\n88%{opacity:1;-webkit-transform:translateZ(0);transform:translateZ(0)}\nto{opacity:1;-webkit-transform:translateZ(0);transform:translateZ(0)}\n}@keyframes noticeInLeft{0%,60%,90%,to{-webkit-animation-timing-function:cubic-bezier(.215,.61,.355,1);animation-timing-function:cubic-bezier(.215,.61,.355,1)}\n0%{opacity:0;-webkit-transform:translate3d(-2000px,0,0);transform:translate3d(-2000px,0,0)}\n10%{opacity:1;-webkit-transform:translateZ(0);transform:translateZ(0)}\n75%{opacity:1;-webkit-transform:translateZ(0);transform:translateZ(0)}\n88%{opacity:1;-webkit-transform:translateZ(0);transform:translateZ(0)}\nto{opacity:1;-webkit-transform:translateZ(0);transform:translateZ(0)}\n}",],undefined,{path:"./pages/jd_live/components/liveRoom/live/announcement/announcement.wxss"});
}$gwx83_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_22 || [];
function gz$gwx83_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'barrage']],[3,'content']])
Z([a,[3,'barrage '],[[6],[[7],[3,'barrage']],[3,'type']]])
Z([3,'nickName'])
Z([a,[[6],[[7],[3,'barrage']],[3,'nickName']]])
Z([3,'content'])
Z([a,[[6],[[7],[3,'barrage']],[3,'content']]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_22=true;
var x=['./pages/jd_live/components/liveRoom/live/barrage/barrage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_22_1()
var oPN=_v()
_(r,oPN)
if(_oz(z,0,e,s,gg)){oPN.wxVkey=1
var cQN=_n('view')
_rz(z,cQN,'class',1,e,s,gg)
var oRN=_n('text')
_rz(z,oRN,'class',2,e,s,gg)
var lSN=_oz(z,3,e,s,gg)
_(oRN,lSN)
_(cQN,oRN)
var aTN=_n('text')
_rz(z,aTN,'class',4,e,s,gg)
var tUN=_oz(z,5,e,s,gg)
_(aTN,tUN)
_(cQN,aTN)
_(oPN,cQN)
}
oPN.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/live/barrage/barrage.wxml'] = [$gwx83_XC_22, './pages/jd_live/components/liveRoom/live/barrage/barrage.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/live/barrage/barrage.wxml'] = $gwx83_XC_22( './pages/jd_live/components/liveRoom/live/barrage/barrage.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/liveRoom/live/barrage/barrage.wxss'] = setCssToHead([".",[1],"barrage{height:28px;max-width:280px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:28px;font-size:13px;color:#fff;background:linear-gradient(137deg,#ffea57,#ff7f00);opacity:0;position:absolute;top:32px;z-index:10;border-radius:14px;text-align:center;padding:0 10px;-webkit-animation:bounceInLeft 2s linear forwards;animation:bounceInLeft 2s linear forwards}\n.",[1],"nickName{padding-right:3px；}\n.",[1],"join_live_broadcast_summary{background:linear-gradient(135deg,#fafe51,#ff8200)}\n.",[1],"viewer_add_product_to_cart,.",[1],"viewer_buy_product_summary{padding-left:50px;background:linear-gradient(135deg,#22db5c,#6bf4c9)}\n.",[1],"viewer_add_product_to_cart:before,.",[1],"viewer_buy_product_summary:before{content:\x22\x22;position:absolute;top:1px;left:8px;width:39px;height:24px;background:url(https://storage.jd.com/privatedomain/prod/miniprogram/assets/danmu_cart.png) 50% no-repeat;background-size:contain}\n.",[1],"viewer_get_coupon{padding-left:50px;background:linear-gradient(135deg,#5af0ff,#6f3adf)}\n.",[1],"viewer_get_coupon:before{content:\x22\x22;position:absolute;top:1px;left:8px;width:39px;height:24px;background:url(https://storage.jd.com/privatedomain/prod/miniprogram/assets/danmu_coupon.png) 50% no-repeat;background-size:contain}\n.",[1],"pay_attention_to_anchor{padding-left:50px;background:linear-gradient(135deg,#fafe51,#ff8200)}\n.",[1],"pay_attention_to_anchor:before{content:\x22\x22;position:absolute;top:1px;left:8px;width:39px;height:24px;background:url(https://storage.jd.com/privatedomain/prod/miniprogram/assets/danmu_follow.png) 50% no-repeat;background-size:contain}\n.",[1],"anchor_lottery_info,.",[1],"viewer_share_live{padding-left:50px;background:linear-gradient(90deg,#ff6047,#f70024)}\n.",[1],"viewer_share_live:before{background:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/danmu_share_ad99645d.png) 50% no-repeat;background-size:contain}\n.",[1],"anchor_lottery_info:before,.",[1],"viewer_share_live:before{content:\x22\x22;position:absolute;top:1px;left:8px;width:39px;height:24px}\n.",[1],"anchor_lottery_info:before{background:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/danmu_lottery.png) 50% no-repeat;background-size:contain}\n@-webkit-keyframes bounceInLeft{0%,60%,90%,to{-webkit-animation-timing-function:cubic-bezier(.215,.61,.355,1);animation-timing-function:cubic-bezier(.215,.61,.355,1)}\n0%{opacity:0;-webkit-transform:translate3d(-1000px,0,0);transform:translate3d(-1000px,0,0)}\n10%{opacity:.8;-webkit-transform:translateZ(0);transform:translateZ(0)}\n75%{opacity:.8;-webkit-transform:translateZ(0);transform:translateZ(0)}\n88%{opacity:.5;-webkit-transform:translateZ(0);transform:translateZ(0)}\nto{opacity:0;-webkit-transform:none;transform:none}\n}@keyframes bounceInLeft{0%,60%,90%,to{-webkit-animation-timing-function:cubic-bezier(.215,.61,.355,1);animation-timing-function:cubic-bezier(.215,.61,.355,1)}\n0%{opacity:0;-webkit-transform:translate3d(-1000px,0,0);transform:translate3d(-1000px,0,0)}\n10%{opacity:.8;-webkit-transform:translateZ(0);transform:translateZ(0)}\n75%{opacity:.8;-webkit-transform:translateZ(0);transform:translateZ(0)}\n88%{opacity:.5;-webkit-transform:translateZ(0);transform:translateZ(0)}\nto{opacity:0;-webkit-transform:none;transform:none}\n}",],undefined,{path:"./pages/jd_live/components/liveRoom/live/barrage/barrage.wxss"});
}$gwx83_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_23 || [];
function gz$gwx83_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'chatArea'])
Z([3,'chat-section'])
Z([3,'scrollEvent'])
Z([3,'view-transition'])
Z([3,'true'])
Z([[2,'+'],[1,'item'],[[7],[3,'globalIndex']]])
Z(z[4])
Z(z[4])
Z([3,'false'])
Z([[7],[3,'chatList']])
Z([3,'index'])
Z([[2,'+'],[1,'item'],[[7],[3,'index']]])
Z([a,[3,'chat-content chat-item guest-item '],[[6],[[7],[3,'item']],[3,'type']],[3,' '],[[6],[[7],[3,'item']],[3,'extraFlag']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,'anchor_send_message']])
Z([3,'author'])
Z([[6],[[6],[[7],[3,'live']],[3,'author']],[3,'avatar']])
Z([3,'32'])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'type']],[1,'notice']])
Z([a,[3,'guest-name '],[[2,'+'],[1,'nameStyle'],[[6],[[7],[3,'item']],[3,'color']]]])
Z([a,[[6],[[7],[3,'item']],[3,'nickName']],[3,'：']])
Z([3,'chat-text'])
Z([a,[[6],[[7],[3,'item']],[3,'content']]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_23=true;
var x=['./pages/jd_live/components/liveRoom/live/chat/chat.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_23_1()
var bWN=_n('view')
_rz(z,bWN,'class',0,e,s,gg)
var oXN=_n('view')
_rz(z,oXN,'class',1,e,s,gg)
var xYN=_mz(z,'scroll-view',['catchtouchmove',-1,'bindtouchstart',2,'class',1,'enhanced',2,'scrollIntoView',3,'scrollWithAnimation',4,'scrollY',5,'showScrollbar',6],[],e,s,gg)
var oZN=_v()
_(xYN,oZN)
var f1N=function(h3N,c2N,o4N,gg){
var o6N=_n('view')
_rz(z,o6N,'id',11,h3N,c2N,gg)
var l7N=_n('view')
_rz(z,l7N,'class',12,h3N,c2N,gg)
var a8N=_v()
_(l7N,a8N)
if(_oz(z,13,h3N,c2N,gg)){a8N.wxVkey=1
var e0N=_mz(z,'jfs-image',['class',14,'src',1,'width',2],[],h3N,c2N,gg)
_(a8N,e0N)
}
var t9N=_v()
_(l7N,t9N)
if(_oz(z,17,h3N,c2N,gg)){t9N.wxVkey=1
var bAO=_n('text')
_rz(z,bAO,'class',18,h3N,c2N,gg)
var oBO=_oz(z,19,h3N,c2N,gg)
_(bAO,oBO)
_(t9N,bAO)
}
var xCO=_n('text')
_rz(z,xCO,'class',20,h3N,c2N,gg)
var oDO=_oz(z,21,h3N,c2N,gg)
_(xCO,oDO)
_(l7N,xCO)
a8N.wxXCkey=1
a8N.wxXCkey=3
t9N.wxXCkey=1
_(o6N,l7N)
_(o4N,o6N)
return o4N
}
oZN.wxXCkey=4
_2z(z,9,f1N,e,s,gg,oZN,'item','index','index')
_(oXN,xYN)
_(bWN,oXN)
_(r,bWN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/live/chat/chat.wxml'] = [$gwx83_XC_23, './pages/jd_live/components/liveRoom/live/chat/chat.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/live/chat/chat.wxml'] = $gwx83_XC_23( './pages/jd_live/components/liveRoom/live/chat/chat.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/liveRoom/live/chat/chat.wxss'] = setCssToHead([".",[1],"chatArea{position:absolute;top:64px;bottom:0}\n.",[1],"chat-section,.",[1],"view-transition{height:100%;font-size:0}\n.",[1],"chat-section ::-webkit-scrollbar{display:none}\n.",[1],"chat-item{background:rgba(0,0,0,.3);margin-bottom:2px;border-radius:10px}\n.",[1],"chat-content{word-break:break-all;font-size:11px;padding:2px 6px;display:inline-block;line-height:1.5}\n.",[1],"guest-item{color:#fff}\n.",[1],"chat-item.",[1],"anchor_send_message .",[1],"author{width:16px;height:16px;border-radius:50%;vertical-align:text-bottom;margin-right:4px}\n.",[1],"chat-item.",[1],"notice{font-weight:500;color:#ffe7a3}\n.",[1],"nameStyle0{color:#ffd38a}\n.",[1],"nameStyle1{color:#fe9b9e}\n.",[1],"nameStyle2{color:#74e8ea}\n.",[1],"extra1,.",[1],"extra2,.",[1],"extra3,.",[1],"extraPlus{position:relative}\n.",[1],"extra1 .",[1],"guest-name,.",[1],"extra2 .",[1],"guest-name,.",[1],"extra3 .",[1],"guest-name,.",[1],"extraPlus .",[1],"guest-name{margin-left:48px}\n.",[1],"extra1:before,.",[1],"extra2:before,.",[1],"extra3:before,.",[1],"extraPlus:before{content:\x22\x22;position:absolute;width:44px;height:14px;left:6px;top:3px;z-index:999}\n.",[1],"extraPlus:before{background:url(\x22data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFgAAAAcCAYAAADlXHhOAAAACXBIWXMAAAsTAAALEwEAmpwYAAAV/ElEQVRo3rWaB1hVZ57GjzAzyUxmNpPZ7CRq1iQaG3ajaDQm1jjGmGhMUWMPsWusYCzRcYwVFY0FFWygiCI2epFy6aBIUSlSVHpVUerlvPt+3zmXYnBnszvL8/yf75x7D+j9nfe8//JdRdF/wvf1VILteiiGfb2UsH29zDIdBylhP/dRbhwfZh52oN+oiIP9bCMP9TdE2lvmR9kPqIm0H4go+/fUqMOD1Kgj7yPmKMPhA8Q6fog4x2GIOzYc14+PwI2TI3Hj1EeIP/U33HQagwTnj5Fw+hMknhmHpLOfMj5DsusE3Dr3OW6dn4jbbl8wvsTtC1/hjvvXSHGfjNRL3yDBaTRi7S0Rd+Q9xB4eKNd/dZj+rlhj7Qcg9fIUNcewUn0QugJca3LCVuXnhFkbcsNtbHMjVo8sj9lklhfxg1J+6yclP3KtWS6Pcww/KPnR65RmPwa7bkqsfV/Ff1c3JdSuu3nYz72UZWsVAdgqbH/fZAbCD7yL8IMi+jH6MyzViEMDIEBHHh6EqCODES2CoGMdPiTooYhtgDxKg+z0NwYBO+mQXQjY9VMJONlVA3zLBNiNgC98TcgC8BSkEXL8ieH/b5Ab4BJs3NFBSPecCQLFg9DljBXqA8NKeS4j3BqEDAJNyotYY3XDYbGSH7VWyYtaa34/1EYpjt1IyOs1uKF7LJSoPd2Vtd/9Xgmx62ZOwErY/l4Whn09IwgaWvSuJ+za8P19jQw1fP+7avgBCZqQLdVIAZoRTbAxVK+AHcPjuGNDEXeckE+MxHVCjifkm85UslTxWAIeh0QqOMl1PJLPCRUT8PkvkGxSMAGnXJzMmCJVnMrjG458Sg4P+JdBlmrV/04Mb574+5m+31GxhBuyTNXgrgABq4TLsDYScC0B1xOwgIy8yDURBGyRJyBHrjUPcvtcKbm+SSmI+VFR/Hd2UnxsOyrBeywkXINd97GGvT0qQ/f2gGFv9zoeGxmqYW9Plfahxc+9Yfi5L8L2U9EaaERQ4QWha1EUa0clvy+VHEO7iG0C+YaEPJqAx+AmASec0VWs20TyOZOKGwHfcZ+EOxLwFKRfnsbXvpIKa/o4/19VK+Ee6o+bJ0cgO2ABcmgJ94OXErBUrxaagjXI4dYqAauEa2TUETAhr63Mj1o31qTkB+GrCXuNogTu6qyE7OlqHmJnQXvoNpaKRuiebgyL2lA7HtuJ424q4asadBE9GVLZoKIRwuNbLmNRGbsetUl7kO31LcIIPUYqmnFM8+S44wLyaGkVN09/rAE+TS92oYrPNgK+ff6LBotIuSAAaz4sbCLtynR5TVPl/W8gPws38fQY3Lu2RELV4C5rBEy4z1iECbBJwbUEDAIGrYGQ19Ey1plLLw7e3cUseHdXrl0tGJUhu7uAURe8qwuCdndRg3d3VoP3dAHf04I3IJjQQ+y6E2xPGULRpUGzURk2B9UBE1EXb4MbJ4bRm/mfdxgiE1+sgEw/vi79eLRmE2fG6gmPKnYZ3yTZaT58R6pYU3AK4aZc1iLt6gyZIKVftgDs1yQzYQu3aFECqoyg77kuewbwCjzHgwVkVVdwHZVLwOsqaQ0Wwh54bKbEHB2huE5SlKBdnSOCdnUCozbIthOu2XZURQTs6Az/bR0QuPMdAZzvd9bW3QJ0dwTYdsXtMx+iJpqAAyeg0r0PEDwRRf4zYDjQX1pFNKuLGJn0hml+fIIVwXGturhJFSec0VRsAqypd5JMcHcuEuqlqQQ7TUbq5aky0jxmUHVjCen5gBte4/8h7ujgX6he3KAUVioPQlZIsPckXKpXAJbWoCvXIMBa64CtmwKGDlgVCibgWl3FEdlxR5UnqXZUsPBf245WQbbvEGqHusCdAmYHNdC2g+q39S1+0J7IC5tIpXaH35Z24gbwOhGdcY2wQ/Za4GHwONSEjUeVzxAC7oHKsz2gXpuNJMIME8lPhxzLBBgjK4thyPOdjMyr02gXYyTgBFlRaMku8cwYJJ3+G5LFenYs4xOq7FP68hdIE3CvEPTV6QQ9CdcdBspHPO7IoGaQG6sCS0Tts0D0gd6N70nlD+LfmUpbWIgs39m4F7iQkJc2AL4XOJ8xj68tIvgFMoSSc8JsngUMHbCaHyVtoo6AURC7waogZoOiXLfvaxZo2z4pcGd7gm1vDNz+NgK2v63673gLvlveRFFYN6D8CzxJmYNoxwHw2tQa/jvaU7kd4bO1A1LP9ocaNw7VwSNQ7W2Jqot98OR0N9S4jkAZE1TYQUtZxgmriDw6hKXWCDwOngOk/wPloVbSLiRgPvLJTHaiksiJ3oeChJOMEyhIPInCxFMoiHfEPcM/JODUS5OlVeRE7URR8mncZI3dImTCjT/xER5E/oxUj8U87y/hXmelcNdLQF2AvJhtKL97BbmRfyfsxZpFBC1BcdJRPM4JxdOiG3iSH4WytPO8Zh1VvUyD2xywsAg1TwNsFIDp50lHRihmyrWd7UcG7Hib0N6qD9j+puq/rZ3qv/U/4b/9TVxc+xeWSG8DBeOA/AVQCzcj5epEeG9uAy/Gtd0dURk5HPXRw1EbNBjVXv1RebEfnri8i0eOvVF1egLuOIxE6CFLhNu/hyT6b7X/XCDcCvUh7yD3UnvEnfqMgD/WqgnGrfNfovZpCZ73U1majgy/76nmCXicGy1fy/RfSrCWz9gFb+rBvnwipshrStJ9EUkl32Tjk+HznVRrpvcMlGdcke8XJzki238OAVqjsjhRvqbWG2GsfghVrZfndZXFKIjbTiUvJ9jVzwIWFqESrkiA9aKOZoxUCNY2YNub9Nl2tb5b31D9trUVAc+NL8Ple4V+2ZqAJ6A+ZwH/F9uAx46868sQwISX5TkKSBqNuvDBBDyICh5IwAPx5IwlL+uLx/aDUHJkHKIPDkTK8dGoOj8ZVS5DUXHmVdR6K8i60B2xJ8bJ7k50dtKLqeDqx3moqchHmuc8eu1cpHstQIb/SpTd9ZEf9OH9MFYan+HRfYM8vxdsQ9/+/Bkv1gAnuX4trym85Y74Y0OQ5b8A2YGLZGT6zKIy3eX7RYlHeT6dwK/K80fZvgS5Sobw3YeZ2utV5Wn05BVU8PMBZ/nPr02jhaV7zrJVqFqDHxXru6Wt0W9LW9Vn82u4tPZFuK1qBZelCj32FSDnU6j5i6AWbUN9ySH+606oK3RAfdZyqPHDYIwcgprgIajyfh9P3QcR4EAq2BLl+/ugbO9QlB0ah3K7kSjZYoHSfa35/mv065eQ4mrJGzhWVhRNAdc8KZSQZckmkp77V6yNP5flWu3TYtRWljHxTcbDeyHyQ2ddW8lHfiav/7yh02tQsOskeU151jVkeM2QYLMC5iObdpDpMxNl6Y2As3xn4mlhvDzPDV+LewFztBJN1MUhS/n03JaKzovaIBNec8BrRHKTtTITsFFXcKhCO8j33dJGAFa9N72quq/+Lc6vVHBeAF6mwHPTizBmC4tYDLV4B9TSIzCWHoexzAn12atQHz8cdVFDCXgoAX+ApxffJ8BBBDwA5WxCSmz7omhTH+Qt74TCDR1QdqADKlza4qn3K0h0/oCAx8jGI0FWE59QcZ9TvRpgWU2IpuPiJNxy/0o2HTUVBairKpc+bAKcHbSKSp+GDN85SGLpJ0ovUTXEHOzDv6cBfpwTjgzvWYS7QDYTzwIuTnLQFJzpIc+fFt4gyE1MesKTF7LSWMrkRtVGrn+OBwvA65DpN0+lelUdcL5CuDW+W1rDY8PLqlCtBlfBOa5nl/PYuhUq74zmM9YIuL7sJCELwDaovzmKgIcR8DAC/pAKHkLAgwn4PQK2RMlOdnjreyBvpQUKN3ZG2c/v0KPfwGOP1qyJh7Hx+EhWEjedRT3cCFhYhCjTxLDnjijTrsygypzlh6/IjcUdaRFhGuBrq5BOwHe9rQjRCgks/0TSE0ktw2+pBviBge/NJNyFLQIuSjzS4MECrumn+lGW9On82K1U8fd8X4D+JWBRnomyTpSPBKumaYBrCPj1mqvrX6IlKKqEyzi3QoEr4Z6lgs/SJoqihzFLLGWS20LA9gR8QlcwAScIwMMJeDgBDyXgDwj4fTxyIOD9A1C6ox8Kf+yNvBXdULChC0oJ+CkBl1x6i7WwaDy0IVCC81jZeCS50oMfPZAfrr6umlGDemNNwwcW9pEVaI0UtwktAP5WJjB6HxKcPmKC/go5EX/XFRymK1gHHLhY8+D0i42AA+bpzcZiFFzfhUf3AmhHRU0S7C3kx22lB5uS3OpGBbOCEE9Qmsd0DbAGuka5svaFfDcNrACsniNYVx2sAOy8UCSjdkx0s1Bfage1zJErLaLkBD14JS1iBOoiTQoe2qhg1qfl+6ngHX1RuL4nclcIBXehRXRC5bk2yHPryOZjJOJOiM5OAyzmE0LB1Y9zCbaKmd8TpeleTG7eKEm9hLzYA0x8VtJ/Uy9+TcChv1CwCXKm71wCnY37hvXNADdX8KzmCg6YS8DLdVtYJGthMU0riNvB3w/RK4kiAl2v1cImBVO999n1meA2AZyvXLBWQnVLMBKu2gCXIZLcsQUKErcpgJc57WAw1NwfmOiOUsFnUf9gPdSkj2CMGYGaUCrYhxZxiYBdCPg4Fcwmo3RPfxRt7o18667Sg4t3vI7He3+DjKPtEHVstDYEIuB4JjoBOPHsBM2DH+VoDYcLGw42GslsOG6dG0+4U2SrnOr+ZUMVkR28Wo4XM3zm4C7hijXTbz6BfssKY5W85knBdb4+SypXJDrRtQmLeJjlLd8vuL5H1sGVpXdoQRFSyTkGa22qRsj3AudQ0b5ayXfnpLSK3Ig1DQoWN7UJYKMO2CAA2+q2UEtbUAlWFWDP6HF8roKIPf8GBL4C9YoC1U+BMeJV1N38AEaWZ0a/7qgL6IEav36o8hiEp24DUOHUHw8PdUfpto4oWNUOD2a+iruf/AGZn7VCzrcKyjYqSDnSiYBH6fOJ0XJOLKsJCbhAqyLYLt9mKytnERfpw5dEu8xG48p0HbCm4AzfBfTq8ezMJhEe4frOYkPytawshJJrKnJkTXs/dA3uen7D16hy7+kE+j2rkiKoxlpWC6tlN1dTodlTPlWb7W8lE9z9YKHmuQTsrwG+faIBsCjP7vFmNFOv54zadA/pwbYKvXekAOy6QqmnJQi46hnWv6cZYj1BwH47/8q6ZTbUDEYCG4uItqjzJ2h7xg8KqhcpqJitoHyagpLJCstmBbkfK7g/ivYyTEH6YAWp7/N86m9R/PeXUHHq90g+2RdRjiN0wKZEJwCPRw1LMQFZji3dvtBGlnIuMaUJ4K8aFFye6UcLcefqhYqcIDy+78/E5IWcyC20jikovHlYe7yrSlGack6WZCW3T/Mpuaf9Pju57ID5srMrSjis+38lHmb7oPTOaZSlujLxxTWxiHXNLEJYkym5Eaywh8ZG48Ka35kRcJLwXsI1umhgVefFhLxEwamFoqr4HYxZ03nrNqO+YA/Ugt1QczazRf4Yqnsb1B19HVU7X0bFxj/i4eo/omzlSyhZ/mcUr3wVRdZ/RaFNGxRYt0XxT21QceTPtJAXEec4ENEOwxB7bISsJOSMWAdcVZ6NqrJM2dVJwPrOhjZVawT8MCtA67hUtcWur/iWMxU7TQ7QCxMdCLis2fvG2qdsNC4QrLCMJdIWxGyiOPm47Np+2UXeprK3aZ0cSzZhDeL3tKZCwJWQNXvwmJl0z2uumUJrEGElq4alSp1U7xIJWEJ2XqKpOGTfW6jNZMlTup3PzzYC3oH6tG+h3nwX9bG9YTT0RK1/D1Rf7Y7K8xZ44twVjx264iGrhtItb6J4zWt4uPlPKD/4Im45dEHEEX3CdlwDHE/A8XIIz3b5wmS2wlOQ3DC2fAbw5WlIv8LwnM0ybIF8VPNjNrAObYyCmI2ySZAJz2+eVkGwixNVRX7cLuRG/UQ4S5Hl9530XjlJ00eVQsliXJkfs4Xq34/C+L1MZBulLQi4Wpm2WpZqIqkSqKrbgziu09VrxVAU7y2Ksn24ohBwhKgaaA21QrnOiwiY4cTHX4SjlYILa/7MtvVT1GSsYVbYCmROA653BsI6QA3oCKNnR9S6v4Nql/aoOv4mKg+/gcq9r+PRT39B0Y8vI2Nna7bNvRBmPwRyo9TBBHiUtl/nrAHWNkPHE/DEXwK+/A0VPE0OfYTPibY1P4peGCEU1TzEdEtAy2T5JOBm+c/jsZX0YAFWVBNiyC5DKNg0rhRzYAK+H7xEVhNiFUMebVRpI1dhDSJh6k2FqWqo1deIEI8OSq7XSqp3uWKmq9iCgCt1Bdc5a2AFYFXYhNOiVjLhOX6nwG31nxBu3xup5/og//JreOT1H3jq2RqVl9vg6fnW7KT/iuLDr+K+3V9we+sruLHtDUTYdUPQ/n4IPTBADuKjjgyRgOMaAI/RAbNdlpugE1tW8OWpcvh+l+oVKhLdk7ab0HKIxzibySvTby4Bz9c6OZ6b5hFSvc8A1gbuTXczVukzYdPA3Uau6V6zVV29AmqdDreSdbiFUC/DTChXIVhzhljH6oBBe6gVFuHEOKVB1tS8uBVOztcUfWyuvE621KI5YcKEO7vBiza/wcXVL8Dd5o/w2NwOfru7I3hvL4SKfTyxf2c/qAFwg0U4mSxinDYXZj38SwV/IyHf9fpWKlZ0T1oXtbaxXdWPm628VsKlguUcQrbLC/8J4GUt7cnpM4jVKhsWVffepsoVMTbdcwbhzjBP85wuoSouIpYq5gyFgAXkSmcNch0BG500uKrTAoYO2nlJK9pJK1ltiBtyRq+bXZeLdvs3uGDzB3hufgOBu7vg2p5uCLYj4P19tfmwCTA9OKZpkpM7zZ+2CFi0zLdZTYiM3RJI03FT5Tau6yQYCdj/eYC/fz5gQ8POhtzwFDvMVKlpqNNEuTPHpnnMVHhunnJ5kpLqOZXWQLhuy8yUH8dIuOYMAdyC4CJ0JYtEVy8VvUgxsrOTCVC8J5KhqDgEXDG3ECo+t8KMcF+E109t4b+zIwLEzgcBh+zrBcP+d+UOhxjARx9lkjs2tLFdPqXvNBNwov49CWkRF77UyjQ31rXe30m//WdwW1b0OglMQP4VCm62bS+Cic2ojyNlKabPHCKkLehwDT/9u5LhN48qnqV9N0Io97yNmXJygQZZnNv0aaUQoBUjSYI2waZ6Ty+WyVA9s0SrlYVFuOqA3WxekMN4vx3tCfgdBOzqiiCxQSq2+unB4YfEF1UGS8ByI1R+Z2K0DljbABXNRlPAQsWZ7M5aUmdLcP+764RSpYoDf4VFGExfPLGWLbFeLYg1WVQLHhsUJd1rlsIGw/zOpckK/V6eN/sRUAlRQBXHZh5btWP35S+YcR3JsGUYGPmMGgH2jOj62JwI9QrAF2x+S7it4bP9Lfhub0+4nRC4y4KAexJwH7kJKgBHHTbt0Q3XZxF6J9fwPQl9C581sAiRoEQy+zVwW7YKsf5AoIv0gc//UMGaTdQQcD6rEQPVa0uAozJ95pqLZJYTbCMTmvDcVI+pPJ7dwPW/AI3Izv/TBeMTAAAAAElFTkSuQmCC\x22) 50% no-repeat;background-size:contain}\n.",[1],"extra1:before{background:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/chat-extra-1_e3b26053.png) 50% no-repeat;background-size:contain}\n.",[1],"extra2:before{background:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/chat-extra-2_0d176b88.png) 50% no-repeat;background-size:contain}\n.",[1],"extra3:before{background:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/chat-extra-3_ce1f3377.png) 50% no-repeat;background-size:contain}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/jd_live/components/liveRoom/live/chat/chat.wxss:1:116)",{path:"./pages/jd_live/components/liveRoom/live/chat/chat.wxss"});
}$gwx83_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_24 || [];
function gz$gwx83_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'collect-modal'])
Z([3,'head-portrait'])
Z([3,'head-portrait-image'])
Z([3,'aspectFill'])
Z([[6],[[6],[[7],[3,'live']],[3,'author']],[3,'avatar']])
Z([3,'title'])
Z([[2,'==='],[[7],[3,'status']],[1,0]])
Z([3,'送你一张优惠券'])
Z([[2,'==='],[[7],[3,'status']],[1,1]])
Z([3,'领取成功'])
Z([a,[[2,'||'],[[7],[3,'errorMsg']],[1,'领取失败']]])
Z([3,'coupon-info'])
Z([[2,'||'],[[2,'==='],[[7],[3,'status']],[1,1]],[[2,'==='],[[7],[3,'status']],[1,2]]])
Z([a,[3,'coupon-info-status-icon status-icon-'],[[7],[3,'status']]])
Z([3,'coupon-info-price'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'couponData']],[3,'discountType']],[1,3]],[1,'coupon-info-price-text_discount'],[1,'coupon-info-price-text']])
Z([a,[[6],[[7],[3,'couponData']],[3,'couponDiscount']]])
Z([3,'coupon-info-price-limit'])
Z([a,[[7],[3,'limit']]])
Z([3,'coupon-info-shop'])
Z([3,'coupon-info-shop-name'])
Z([a,[[6],[[7],[3,'couponData']],[3,'couponLimit']]])
Z([3,'coupon-info-shop-time'])
Z([a,[[7],[3,'timeSlot']]])
Z(z[7])
Z([3,'collectCoupon'])
Z([3,'action-btn'])
Z([a,[3,'立即领取（'],[[7],[3,'time']],[3,'S）']])
Z([3,'close'])
Z(z[27])
Z([a,[3,'好的（'],z[28][2],z[28][3]])
Z(z[9])
Z([3,'tip'])
Z([3,'可在'])
Z([3,'tip-text'])
Z([3,'【填写订单-优惠券】'])
Z([3,'中查看并使用'])
Z(z[29])
Z([3,'close-btn'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_24=true;
var x=['./pages/jd_live/components/liveRoom/live/collectModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_24_1()
var cFO=_n('view')
_rz(z,cFO,'class',0,e,s,gg)
var hGO=_n('view')
_rz(z,hGO,'class',1,e,s,gg)
var cIO=_n('view')
_rz(z,cIO,'class',2,e,s,gg)
var oJO=_mz(z,'image',['class',3,'mode',1,'src',2],[],e,s,gg)
_(cIO,oJO)
_(hGO,cIO)
var lKO=_n('view')
_rz(z,lKO,'class',6,e,s,gg)
var aLO=_v()
_(lKO,aLO)
if(_oz(z,7,e,s,gg)){aLO.wxVkey=1
var tMO=_n('text')
var eNO=_oz(z,8,e,s,gg)
_(tMO,eNO)
_(aLO,tMO)
}
else if(_oz(z,9,e,s,gg)){aLO.wxVkey=2
var bOO=_n('text')
var oPO=_oz(z,10,e,s,gg)
_(bOO,oPO)
_(aLO,bOO)
}
else{aLO.wxVkey=3
var xQO=_n('text')
var oRO=_oz(z,11,e,s,gg)
_(xQO,oRO)
_(aLO,xQO)
}
aLO.wxXCkey=1
_(hGO,lKO)
var fSO=_n('view')
_rz(z,fSO,'class',12,e,s,gg)
var cTO=_v()
_(fSO,cTO)
if(_oz(z,13,e,s,gg)){cTO.wxVkey=1
var hUO=_n('view')
_rz(z,hUO,'class',14,e,s,gg)
_(cTO,hUO)
}
var oVO=_n('view')
_rz(z,oVO,'class',15,e,s,gg)
var cWO=_n('span')
_rz(z,cWO,'class',16,e,s,gg)
var oXO=_oz(z,17,e,s,gg)
_(cWO,oXO)
_(oVO,cWO)
var lYO=_n('text')
_rz(z,lYO,'class',18,e,s,gg)
var aZO=_oz(z,19,e,s,gg)
_(lYO,aZO)
_(oVO,lYO)
_(fSO,oVO)
var t1O=_n('view')
_rz(z,t1O,'class',20,e,s,gg)
var e2O=_n('text')
_rz(z,e2O,'class',21,e,s,gg)
var b3O=_oz(z,22,e,s,gg)
_(e2O,b3O)
_(t1O,e2O)
var o4O=_n('text')
_rz(z,o4O,'class',23,e,s,gg)
var x5O=_oz(z,24,e,s,gg)
_(o4O,x5O)
_(t1O,o4O)
_(fSO,t1O)
cTO.wxXCkey=1
_(hGO,fSO)
var o6O=_v()
_(hGO,o6O)
if(_oz(z,25,e,s,gg)){o6O.wxVkey=1
var f7O=_mz(z,'view',['bind:tap',26,'class',1],[],e,s,gg)
var c8O=_oz(z,28,e,s,gg)
_(f7O,c8O)
_(o6O,f7O)
}
else{o6O.wxVkey=2
var h9O=_mz(z,'view',['bind:tap',29,'class',1],[],e,s,gg)
var o0O=_oz(z,31,e,s,gg)
_(h9O,o0O)
_(o6O,h9O)
}
o6O.wxXCkey=1
var oHO=_v()
_(hGO,oHO)
if(_oz(z,32,e,s,gg)){oHO.wxVkey=1
var cAP=_n('view')
_rz(z,cAP,'class',33,e,s,gg)
var oBP=_oz(z,34,e,s,gg)
_(cAP,oBP)
var lCP=_n('text')
_rz(z,lCP,'class',35,e,s,gg)
var aDP=_oz(z,36,e,s,gg)
_(lCP,aDP)
_(cAP,lCP)
var tEP=_oz(z,37,e,s,gg)
_(cAP,tEP)
_(oHO,cAP)
}
var eFP=_mz(z,'view',['bind:tap',38,'class',1],[],e,s,gg)
_(hGO,eFP)
oHO.wxXCkey=1
_(cFO,hGO)
_(r,cFO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/live/collectModal/index.wxml'] = [$gwx83_XC_24, './pages/jd_live/components/liveRoom/live/collectModal/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/live/collectModal/index.wxml'] = $gwx83_XC_24( './pages/jd_live/components/liveRoom/live/collectModal/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/liveRoom/live/collectModal/index.wxss'] = setCssToHead([".",[1],"container{position:fixed;left:0;top:0;z-index:1001;width:100vw;height:100vh;background-color:rgba(0,0,0,.5)}\n.",[1],"collect-modal{top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,500],";height:auto;border-radius:",[0,20],"}\n.",[1],"collect-modal,.",[1],"head-portrait{position:absolute;left:50%;background-color:#fff}\n.",[1],"head-portrait{top:",[0,-54],";-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,108],";height:",[0,108],";border-radius:50%;overflow:hidden}\n.",[1],"head-portrait .",[1],"head-portrait-image{position:absolute;top:50%;left:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,100],";height:",[0,100],";border-radius:50%}\n.",[1],"title{width:90%;margin:39.5px auto 0;text-align:center;line-height:18px;font-size:18px;color:#191919}\n.",[1],"coupon-info{position:relative;width:",[0,350],";height:",[0,230],";margin:",[0,48]," auto 0;background:url(https://img10.360buyimg.com/imagetools/jfs/t1/156178/9/7550/60028/600e7ec8E1fc146ae/7eff5ae439f40013.png) no-repeat 50%/cover;box-shadow:0 ",[0,12]," ",[0,32]," ",[0,-2]," rgba(0,0,0,.1)}\n.",[1],"coupon-info .",[1],"coupon-info-price{box-sizing:border-box;width:100%;height:",[0,142],";padding:",[0,24]," 0;text-align:center}\n.",[1],"coupon-info .",[1],"coupon-info-status-icon{position:absolute;top:0;right:0;width:",[0,90],";height:",[0,90],";background:url(-do-not-use-local-path-./pages/jd_live/components/liveRoom/live/collectModal/index.wxss\x261\x261248) 50%/cover no-repeat}\n.",[1],"coupon-info .",[1],"status-icon-1{background-image:url(https://img12.360buyimg.com/imagetools/jfs/t1/151381/5/17020/13352/600fe84cE0f1ff17f/030a54b7a2d63b44.png)}\n.",[1],"coupon-info .",[1],"status-icon-2{background-image:url(https://img13.360buyimg.com/imagetools/jfs/t1/156949/17/7607/14143/600fe84cE21e8be1f/9bc82d32727aee88.png)}\n.",[1],"coupon-info .",[1],"coupon-info-price .",[1],"coupon-info-price-text,.",[1],"coupon-info .",[1],"coupon-info-price .",[1],"coupon-info-price-text_discount{display:block;font-family:JDZH-Regular;line-height:",[0,56],";font-size:",[0,56],";color:#ff3a3a;margin-bottom:",[0,10],"}\n.",[1],"coupon-info .",[1],"coupon-info-price .",[1],"coupon-info-price-text:before{display:inline-block;vertical-align:top;content:\x22￥\x22;font-family:JDZH-Regular;line-height:",[0,46],";font-size:",[0,28],";color:#ff3a3a}\n.",[1],"coupon-info .",[1],"coupon-info-price .",[1],"coupon-info-price-text_discount:before{content:\x22\x22}\n.",[1],"coupon-info .",[1],"coupon-info-price .",[1],"coupon-info-price-text_discount:after{display:line-block;font-family:JDZH-Regular;line-height:",[0,56],";font-size:",[0,56],";color:#ff3a3a;content:\x22折\x22}\n.",[1],"coupon-info .",[1],"coupon-info-price .",[1],"coupon-info-price-limit{display:block;height:",[0,28],";line-height:",[0,28],";font-size:",[0,28],";color:rgba(255,58,58,.4)}\n.",[1],"coupon-info .",[1],"coupon-info-shop{box-sizing:border-box;width:100%;height:",[0,88],";padding:",[0,20]," 0;font-size:",[0,20],";text-align:center;color:#fff}\n.",[1],"coupon-info .",[1],"coupon-info-shop .",[1],"coupon-info-shop-name{display:block;margin-bottom:1px}\n.",[1],"action-btn{width:",[0,400],";height:",[0,76],";margin:",[0,36]," auto;background:linear-gradient(180deg,#ff6047,#f70024);border-radius:",[0,42],";box-shadow:0 ",[0,5]," ",[0,24]," 0 #faa79b;line-height:",[0,76],";font-size:",[0,26],";color:#fff}\n.",[1],"action-btn,.",[1],"tip{text-align:center}\n.",[1],"tip{margin:12px 0 18px;line-height:",[0,22],";font-size:",[0,22],";color:#b2b2b2}\n.",[1],"tip .",[1],"tip-text{margin:0 ",[0,10],";color:#ff3a3a}\n.",[1],"close-btn{position:absolute;left:50%;bottom:",[0,-108],";-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,60],";height:",[0,60],";background:url(https://img11.360buyimg.com/imagetools/jfs/t1/168271/8/3809/3769/600e7ec8E736ecb0f/7ed06b5b453ab922.png) 50%/cover no-repeat}\n",],undefined,{path:"./pages/jd_live/components/liveRoom/live/collectModal/index.wxss"});
}$gwx83_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_25 || [];
function gz$gwx83_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'height: 100vh'])
Z([[7],[3,'showError']])
Z([3,'height: 100vh;width: 100vw;position: relative;'])
Z([3,'aspectRatioChange'])
Z([3,'errorHandler'])
Z([3,'receivefirstidr'])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'pullFlow']],[3,'screen']],[1,0]],[1,'fill'],[1,'contain']])
Z([3,'player'])
Z([3,'live'])
Z([[2,'?:'],[[7],[3,'linkMode']],[1,'contain'],[1,'cover']])
Z([[7],[3,'poster']])
Z([[7],[3,'safeArea']])
Z([[7],[3,'showMini']])
Z([[2,'?:'],[[6],[[7],[3,'pullFlow']],[3,'videoUrl']],[[6],[[7],[3,'pullFlow']],[3,'videoUrl']],[1,'']])
Z([3,'onClearScreen'])
Z([a,[3,'^bg-drop '],[[2,'?:'],[[7],[3,'clearScreen']],[1,'^clear'],[1,'']]])
Z([[7],[3,'clearScreen']])
Z([[7],[3,'live']])
Z([[7],[3,'pullFlow']])
Z([[7],[3,'viewer']])
Z([3,'chat-area'])
Z(z[20])
Z([[7],[3,'chat']])
Z(z[17])
Z(z[22])
Z(z[17])
Z([3,'bottom-bar'])
Z([3,'pop-card'])
Z(z[27])
Z(z[17])
Z([[7],[3,'popCard']])
Z([3,'changeState'])
Z([3,'text-input'])
Z([3,' 聊一聊... '])
Z([3,'share-button'])
Z([3,'shopping-bag'])
Z([3,'onShowBag'])
Z(z[17])
Z([[7],[3,'liveId']])
Z([[2,'||'],[[6],[[7],[3,'live']],[3,'newSkuNum']],[[6],[[7],[3,'live']],[3,'skuNum']]])
Z(z[18])
Z([[7],[3,'show']])
Z([[7],[3,'sku']])
Z([[7],[3,'isShow']])
Z([3,'sendChatContent'])
Z([3,'input-area'])
Z([a,[3,'bottom:'],[[7],[3,'keyboardHeight']],[3,'px;']])
Z([3,'input-area-mask'])
Z([1,false])
Z([3,'reloadState'])
Z(z[44])
Z([3,'type-message'])
Z([3,'send'])
Z([[7],[3,'blurFlag']])
Z([3,'70'])
Z([3,'content'])
Z([3,'聊点什么吧~'])
Z([3,'text'])
Z([3,'send-message'])
Z([3,'submit'])
Z([3,'发送'])
Z(z[1])
Z([[7],[3,'errMsg']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_25=true;
var x=['./pages/jd_live/components/liveRoom/live/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_25_1()
var oHP=_n('view')
_rz(z,oHP,'style',0,e,s,gg)
var oJP=_mz(z,'view',['hidden',1,'style',1],[],e,s,gg)
var fKP=_mz(z,'player',['bind:aspectratiochange',3,'bind:playererror',1,'bind:receivefirstidr',2,'fillMode',3,'id',4,'mode',5,'objectFit',6,'poster',7,'safeArea',8,'showMini',9,'src',10],[],e,s,gg)
_(oJP,fKP)
var cLP=_mz(z,'view',['catchtap',14,'class',1],[],e,s,gg)
_(oJP,cLP)
_(oHP,oJP)
var hMP=_n('view')
_rz(z,hMP,'hidden',16,e,s,gg)
var cOP=_mz(z,'status-bar',['live',17,'pullFlow',1,'viewer',2],[],e,s,gg)
_(hMP,cOP)
var oPP=_mz(z,'view',['class',20,'id',1],[],e,s,gg)
var lQP=_mz(z,'chat',['chat',22,'live',1],[],e,s,gg)
_(oPP,lQP)
var aRP=_n('barrage')
_rz(z,aRP,'chat',24,e,s,gg)
_(oPP,aRP)
var tSP=_n('announcement')
_rz(z,tSP,'live',25,e,s,gg)
_(oPP,tSP)
_(hMP,oPP)
var eTP=_n('view')
_rz(z,eTP,'class',26,e,s,gg)
var bUP=_mz(z,'view',['class',27,'id',1],[],e,s,gg)
var oVP=_mz(z,'pop-card',['live',29,'popupSkuCardV1',1],[],e,s,gg)
_(bUP,oVP)
_(eTP,bUP)
var xWP=_mz(z,'view',['catchtap',31,'class',1],[],e,s,gg)
var oXP=_oz(z,33,e,s,gg)
_(xWP,oXP)
_(eTP,xWP)
var fYP=_n('view')
_rz(z,fYP,'class',34,e,s,gg)
var cZP=_n('share')
_(fYP,cZP)
_(eTP,fYP)
var h1P=_n('view')
_rz(z,h1P,'class',35,e,s,gg)
var o2P=_mz(z,'shopbag',['bind:showBag',36,'live',1,'liveId',2,'num',3,'pullFlow',4,'showComponent',5,'sku',6],[],e,s,gg)
_(h1P,o2P)
_(eTP,h1P)
_(hMP,eTP)
var oNP=_v()
_(hMP,oNP)
if(_oz(z,43,e,s,gg)){oNP.wxVkey=1
var c3P=_n('form')
_rz(z,c3P,'bindsubmit',44,e,s,gg)
var o4P=_mz(z,'view',['class',45,'style',1],[],e,s,gg)
var l5P=_n('view')
_rz(z,l5P,'class',47,e,s,gg)
_(o4P,l5P)
var a6P=_mz(z,'input',['adjustPosition',48,'bindblur',1,'bindconfirm',2,'class',3,'confirmType',4,'focus',5,'maxlength',6,'name',7,'placeholder',8,'type',9],[],e,s,gg)
_(o4P,a6P)
var t7P=_mz(z,'button',['class',58,'formType',1],[],e,s,gg)
var e8P=_oz(z,60,e,s,gg)
_(t7P,e8P)
_(o4P,t7P)
_(c3P,o4P)
_(oNP,c3P)
}
oNP.wxXCkey=1
_(oHP,hMP)
var xIP=_v()
_(oHP,xIP)
if(_oz(z,61,e,s,gg)){xIP.wxVkey=1
var b9P=_n('error')
_rz(z,b9P,'errMsg',62,e,s,gg)
_(xIP,b9P)
}
xIP.wxXCkey=1
xIP.wxXCkey=3
_(r,oHP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/live/index.wxml'] = [$gwx83_XC_25, './pages/jd_live/components/liveRoom/live/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/live/index.wxml'] = $gwx83_XC_25( './pages/jd_live/components/liveRoom/live/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/liveRoom/live/index.wxss'] = setCssToHead([".",[1],"chat-area{position:absolute;height:256px;left:12px;width:calc(100vw - 69px);bottom:52px;bottom:calc(44px + max(constant(safe-area-inset-bottom), 8px));bottom:calc(44px + max(env(safe-area-inset-bottom), 8px));z-index:10}\n.",[1],"bottom-bar{position:absolute;bottom:8px;bottom:max(constant(safe-area-inset-bottom));bottom:max(env(safe-area-inset-bottom),8px);left:0;width:100%;height:36px;background:transparent;z-index:100;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center}\n.",[1],"shopping-bag{margin-right:12px}\n.",[1],"text-input{-webkit-flex:1;flex:1;height:36px;text-align:left;margin-left:12px;padding:0 12px;background:rgba(0,0,0,.25);border-radius:50px;font-size:14px;line-height:36px;color:#fff}\n.",[1],"share-button{width:36px;height:36px;margin:0 8px;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"thumb{margin-right:12px}\n.",[1],"input-area{position:absolute;bottom:0;left:0;width:100%;height:48px;padding-bottom:2px;margin-bottom:-2px;background:#fff;z-index:100;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center}\n.",[1],"input-area-mask{position:fixed;top:0;bottom:0;left:0;right:0}\n.",[1],"type-message{-webkit-flex:1;flex:1;height:33px;padding:0 8px;margin:9px 0 9px 11px;color:#999;background:#fff;border:1px solid hsla(0,0%,60%,.2);border-radius:6px;opacity:1;z-index:100}\n.",[1],"send-message{width:93px;height:33px;margin-right:11px;font-size:14px;color:#fff;background-image:linear-gradient(135deg,#ff5f8c,#ff2121);border:0;border-radius:5px;margin-left:5px}\n.",[1],"pause-tip{position:absolute;top:50%;right:0;left:0;font-size:16px;color:#fff;text-align:center}\n.",[1],"pop-card{position:absolute;opacity:0;-webkit-transform:scale(0);transform:scale(0);bottom:42px;right:12px;width:1px;height:1px}\n",],undefined,{path:"./pages/jd_live/components/liveRoom/live/index.wxss"});
}$gwx83_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_26 || [];
function gz$gwx83_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hiddenTips'])
Z([3,'mask'])
Z([[2,'!'],[[7],[3,'hasData']]])
Z([3,'gotoLiveRoom'])
Z([3,'notice-remind'])
Z(z[2])
Z(z[4])
Z([3,'notice-header'])
Z([3,'notice-time'])
Z([a,[[12],[[6],[[7],[3,'format']],[3,'formatDate']],[[5],[[5],[[6],[[7],[3,'tipsData']],[3,'startTime']]],[1,true]]],[3,' 开播']])
Z(z[0])
Z([3,'notice-close'])
Z([3,'关闭'])
Z([3,'notice-body'])
Z([3,'notice-img'])
Z([3,'jfs-img'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'tipsData']],[3,'imgUrl']])
Z([3,'140'])
Z([3,'notice-content'])
Z([3,'notice-content-titile'])
Z([a,[[6],[[7],[3,'tipsData']],[3,'interestPoint']]])
Z([3,'notice-content-tips'])
Z([a,[[6],[[7],[3,'tipsData']],[3,'title']]])
Z([3,'subscribe'])
Z([[4],[[5],[[5],[1,'remind-btn']],[[2,'?:'],[[7],[3,'remindStatus']],[1,'actived'],[1,'']]]])
Z([a,[[2,'?:'],[[7],[3,'remindStatus']],[1,'已预约'],[1,'开播提醒']]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_26=true;
var x=['./pages/jd_live/components/liveRoom/live/noticeRemind/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_26_1()
var xAQ=_mz(z,'view',['catchtap',0,'class',1,'hidden',1],[],e,s,gg)
_(r,xAQ)
var oBQ=_mz(z,'view',['catchtap',3,'class',1,'hidden',2,'id',3],[],e,s,gg)
var fCQ=_n('view')
_rz(z,fCQ,'class',7,e,s,gg)
var cDQ=_n('view')
_rz(z,cDQ,'class',8,e,s,gg)
var hEQ=_oz(z,9,e,s,gg)
_(cDQ,hEQ)
_(fCQ,cDQ)
var oFQ=_mz(z,'view',['catchtap',10,'class',1],[],e,s,gg)
var cGQ=_oz(z,12,e,s,gg)
_(oFQ,cGQ)
_(fCQ,oFQ)
_(oBQ,fCQ)
var oHQ=_n('view')
_rz(z,oHQ,'class',13,e,s,gg)
var lIQ=_n('view')
_rz(z,lIQ,'class',14,e,s,gg)
var aJQ=_mz(z,'jfs-image',['lazyLoad',-1,'class',15,'mode',1,'src',2,'width',3],[],e,s,gg)
_(lIQ,aJQ)
_(oHQ,lIQ)
var tKQ=_n('view')
_rz(z,tKQ,'class',19,e,s,gg)
var eLQ=_n('view')
_rz(z,eLQ,'class',20,e,s,gg)
var bMQ=_oz(z,21,e,s,gg)
_(eLQ,bMQ)
_(tKQ,eLQ)
var oNQ=_n('view')
_rz(z,oNQ,'class',22,e,s,gg)
var xOQ=_oz(z,23,e,s,gg)
_(oNQ,xOQ)
_(tKQ,oNQ)
_(oHQ,tKQ)
var oPQ=_mz(z,'view',['catchtap',24,'class',1],[],e,s,gg)
var fQQ=_oz(z,26,e,s,gg)
_(oPQ,fQQ)
_(oHQ,oPQ)
_(oBQ,oHQ)
_(r,oBQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/live/noticeRemind/index.wxml'] = [$gwx83_XC_26, './pages/jd_live/components/liveRoom/live/noticeRemind/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/live/noticeRemind/index.wxml'] = $gwx83_XC_26( './pages/jd_live/components/liveRoom/live/noticeRemind/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/liveRoom/live/noticeRemind/index.wxss'] = setCssToHead([".",[1],"mask{position:fixed;top:0;right:0;bottom:0;left:0;z-index:998}\n.",[1],"notice-remind{box-sizing:border-box;position:fixed;top:-120px;left:12px;right:12px;height:118px;background:#fff;border-radius:10px;padding:10px 12px;z-index:9999}\n.",[1],"notice-header{-webkit-align-self:center;align-self:center}\n.",[1],"notice-header,.",[1],"notice-time{display:-webkit-flex;display:flex}\n.",[1],"notice-time{-webkit-flex:1;flex:1;margin-bottom:10px;line-height:1;font-size:12px;color:#8c8c8c;-webkit-align-items:center;align-items:center}\n.",[1],"notice-time:before{content:\x22\\200b\x22;background-image:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/notice-icon_fca156ab.png);background-size:100%;width:26px;height:15px;display:block;-webkit-flex:0 0 auto;flex:0 0 auto;margin-right:4px}\n.",[1],"notice-time .",[1],"time{margin-right:4px}\n.",[1],"notice-close{-webkit-flex:0 0 auto;flex:0 0 auto;line-height:1;font-size:12px;color:#8c8c8c}\n.",[1],"notice-body{display:-webkit-flex;display:flex;border-radius:6px;-webkit-align-items:center;align-items:center;background:linear-gradient(90deg,#f2f2f2,#fff)}\n.",[1],"notice-body,.",[1],"notice-img{overflow:hidden;height:70px}\n.",[1],"notice-img{-webkit-flex:0 0 auto;flex:0 0 auto;width:70px}\n.",[1],"jfs-img{width:100%;height:100%}\n.",[1],"notice-content{-webkit-flex:1;flex:1;margin-left:6px;margin-right:12px;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%}\n.",[1],"notice-content-titile{margin-top:2px;-webkit-flex:1;flex:1;font-size:14px;color:#262626}\n.",[1],"notice-content-tips{margin-bottom:2px;font-size:11px;color:#8c8c8c}\n.",[1],"notice-content-tips,.",[1],"remind-btn{-webkit-flex:0 0 auto;flex:0 0 auto}\n.",[1],"remind-btn{width:72px;height:30px;background:linear-gradient(180deg,#ff7661,#ff3a3a);border-radius:40px;font-size:12px;line-height:30px;text-align:center;color:#fff}\n.",[1],"remind-btn.",[1],"actived{opacity:.3}\n",],undefined,{path:"./pages/jd_live/components/liveRoom/live/noticeRemind/index.wxss"});
}$gwx83_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_27 || [];
function gz$gwx83_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'share-btn'])
Z([3,'share'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_27=true;
var x=['./pages/jd_live/components/liveRoom/live/share/share.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_27_1()
var hSQ=_mz(z,'button',['class',0,'openType',1],[],e,s,gg)
_(r,hSQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/live/share/share.wxml'] = [$gwx83_XC_27, './pages/jd_live/components/liveRoom/live/share/share.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/live/share/share.wxml'] = $gwx83_XC_27( './pages/jd_live/components/liveRoom/live/share/share.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/liveRoom/live/share/share.wxss'] = setCssToHead([".",[1],"share-btn{width:36px;height:36px;background:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/share-btn_ac3c60f3.png) 50% no-repeat;background-size:contain}\n.",[1],"share-btn:after{border:none}\n",],undefined,{path:"./pages/jd_live/components/liveRoom/live/share/share.wxss"});
}$gwx83_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_28 || [];
function gz$gwx83_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bubble'])
Z([[7],[3,'thumbUpAnimation']])
Z([3,'createBubble'])
Z([3,'bubble-img'])
Z([3,'like-btn'])
Z([[2,'!'],[[2,'!'],[[7],[3,'targetNum']]]])
Z([3,'bubble-num'])
Z([a,[[12],[[6],[[7],[3,'format']],[3,'numberWithW']],[[5],[[7],[3,'targetNum']]]]])
Z([3,'canvas-wapper'])
Z([a,[3,'height: '],[[7],[3,'canvasHeight']],[3,'px']])
Z([3,'canvas'])
Z([[2,'!'],[[7],[3,'show']]])
Z([3,'cavs'])
Z([a,[3,'width: 100px; height: '],z[9][2],z[9][3]])
Z([3,'2d'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_28=true;
var x=['./pages/jd_live/components/liveRoom/live/thumbUp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_28_1()
var cUQ=_n('view')
_rz(z,cUQ,'class',0,e,s,gg)
var lWQ=_mz(z,'view',['animation',1,'bindtap',1,'class',2,'id',3],[],e,s,gg)
_(cUQ,lWQ)
var oVQ=_v()
_(cUQ,oVQ)
if(_oz(z,5,e,s,gg)){oVQ.wxVkey=1
var aXQ=_n('view')
_rz(z,aXQ,'class',6,e,s,gg)
var tYQ=_oz(z,7,e,s,gg)
_(aXQ,tYQ)
_(oVQ,aXQ)
}
var eZQ=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var b1Q=_mz(z,'canvas',['class',10,'hidden',1,'id',2,'style',3,'type',4],[],e,s,gg)
_(eZQ,b1Q)
_(cUQ,eZQ)
oVQ.wxXCkey=1
_(r,cUQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/live/thumbUp/index.wxml'] = [$gwx83_XC_28, './pages/jd_live/components/liveRoom/live/thumbUp/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/live/thumbUp/index.wxml'] = $gwx83_XC_28( './pages/jd_live/components/liveRoom/live/thumbUp/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/liveRoom/live/thumbUp/index.wxss'] = setCssToHead([".",[1],"bubble{position:relative}\n.",[1],"bubble,.",[1],"bubble-img{width:38px;height:38px}\n.",[1],"bubble-img{background-image:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/like-btn_eb6b70c3.png);background-repeat:no-repeat;background-size:100%;opacity:1}\n.",[1],"bubble-num{box-sizing:border-box;position:absolute;top:-8px;right:-6px;height:14px;min-width:16px;padding:2px 4px;font-size:10px;line-height:1;color:#ff3a3a;text-align:center;background-color:#fff;border-radius:8px;font-family:JDZH-Bold,Helvetica,Arial,sans-serif}\n.",[1],"canvas-wapper{position:absolute;right:-12px;overflow:hidden;width:82px;bottom:42px}\n.",[1],"canvas{position:absolute;right:-18px}\n",],undefined,{path:"./pages/jd_live/components/liveRoom/live/thumbUp/index.wxss"});
}$gwx83_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_29 || [];
function gz$gwx83_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'content'])
Z([[2,'!'],[[7],[3,'isDone']]])
Z([3,'select-tabs'])
Z([[7],[3,'hasExclusivePrice']])
Z([3,'onSelect'])
Z([a,[3,'tab '],[[2,'?:'],[[2,'==='],[[7],[3,'selectIndex']],[1,0]],[1,'selected-tab'],[1,'']]])
Z([3,'WJDLive_Live_Notice_PromoTab'])
Z([1,0])
Z([3,'直播专享价'])
Z(z[4])
Z([a,z[5][1],[[2,'?:'],[[2,'==='],[[7],[3,'selectIndex']],[[7],[3,'previewIndex']]],[1,'selected-tab'],[1,'']]])
Z([3,'WJDLive_Live_Notice_SkuTab'])
Z([[7],[3,'previewIndex']])
Z([3,'商品列表'])
Z(z[4])
Z([a,z[5][1],[[2,'?:'],[[2,'==='],[[7],[3,'selectIndex']],[[7],[3,'replayIndex']]],[1,'selected-tab'],[1,'']]])
Z([3,'WJDLive_Live_Notice_PlaybackTab'])
Z([[7],[3,'replayIndex']])
Z([3,'精彩回放'])
Z([3,'selected-icon'])
Z([a,[3,'left:'],[[7],[3,'pointLeft']],[3,'px']])
Z([3,'swiperChange'])
Z([3,'swiperTransition'])
Z([3,'swiper'])
Z([[7],[3,'selectIndex']])
Z([3,'300'])
Z([a,[3,'height:'],[[2,'||'],[[7],[3,'swiperHeight']],[1,100]],z[20][3]])
Z(z[3])
Z([3,'goProductDetail'])
Z([3,'goTrade'])
Z([[7],[3,'swiperHeight']])
Z([[7],[3,'liveId']])
Z([[7],[3,'skuList']])
Z(z[30])
Z([[7],[3,'live']])
Z(z[31])
Z([[7],[3,'pullFlow']])
Z([[7],[3,'sku']])
Z(z[34])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_29=true;
var x=['./pages/jd_live/components/liveRoom/notice/content/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_29_1()
var x3Q=_mz(z,'view',['catchtouchmove',-1,'class',0,'hidden',1],[],e,s,gg)
var o4Q=_n('view')
_rz(z,o4Q,'class',2,e,s,gg)
var f5Q=_v()
_(o4Q,f5Q)
if(_oz(z,3,e,s,gg)){f5Q.wxVkey=1
var c6Q=_mz(z,'view',['bindtap',4,'class',1,'data-event-id',2,'data-index',3],[],e,s,gg)
var h7Q=_n('text')
var o8Q=_oz(z,8,e,s,gg)
_(h7Q,o8Q)
_(c6Q,h7Q)
_(f5Q,c6Q)
}
var c9Q=_mz(z,'view',['bindtap',9,'class',1,'data-event-id',2,'data-index',3],[],e,s,gg)
var o0Q=_n('text')
var lAR=_oz(z,13,e,s,gg)
_(o0Q,lAR)
_(c9Q,o0Q)
_(o4Q,c9Q)
var aBR=_mz(z,'view',['bindtap',14,'class',1,'data-event-id',2,'data-index',3],[],e,s,gg)
var tCR=_n('text')
var eDR=_oz(z,18,e,s,gg)
_(tCR,eDR)
_(aBR,tCR)
_(o4Q,aBR)
var bER=_mz(z,'view',['class',19,'style',1],[],e,s,gg)
_(o4Q,bER)
f5Q.wxXCkey=1
_(x3Q,o4Q)
var oFR=_mz(z,'swiper',['bindchange',21,'bindtransition',1,'class',2,'current',3,'duration',4,'style',5],[],e,s,gg)
var xGR=_v()
_(oFR,xGR)
if(_oz(z,27,e,s,gg)){xGR.wxVkey=1
var oHR=_n('swiper-item')
var fIR=_mz(z,'exclusive-price-panel',['fixedNotice',-1,'whiteBg',-1,'bind:godetail',28,'bind:gotrade',1,'height',2,'liveId',3,'skuList',4],[],e,s,gg)
_(oHR,fIR)
_(xGR,oHR)
}
var cJR=_n('swiper-item')
var hKR=_mz(z,'preview',['height',33,'live',1,'liveId',2,'pullFlow',3,'sku',4],[],e,s,gg)
_(cJR,hKR)
_(oFR,cJR)
var oLR=_n('swiper-item')
var cMR=_n('highlight-list')
_rz(z,cMR,'live',38,e,s,gg)
_(oLR,cMR)
_(oFR,oLR)
xGR.wxXCkey=1
xGR.wxXCkey=3
_(x3Q,oFR)
_(r,x3Q)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/notice/content/index.wxml'] = [$gwx83_XC_29, './pages/jd_live/components/liveRoom/notice/content/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/notice/content/index.wxml'] = $gwx83_XC_29( './pages/jd_live/components/liveRoom/notice/content/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/liveRoom/notice/content/index.wxss'] = setCssToHead([".",[1],"content{background-color:#f6f6f6;height:100%;margin-bottom:env(safe-area-inset-bottom)}\n.",[1],"select-tabs{display:-webkit-flex;display:flex;width:100%;height:46px;margin:0 auto;position:relative;background-color:#fff}\n.",[1],"select-tabs .",[1],"tab{-webkit-flex:1;flex:1;height:100%;line-height:46px;text-align:center;font-size:14px;color:#8c8c8c;transition:font-size .3s ease}\n.",[1],"selected-tab{font-size:16px!important;color:#262626!important}\n.",[1],"selected-icon{position:absolute;bottom:6px;left:50%;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:50px;height:3px;background:#f2270c}\n",],undefined,{path:"./pages/jd_live/components/liveRoom/notice/content/index.wxss"});
}$gwx83_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_30 || [];
function gz$gwx83_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([3,'highlight-list'])
Z([[7],[3,'list']])
Z([3,'liveId'])
Z([3,'jumpTo'])
Z([3,'highlight-item'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'liveId']])
Z([[7],[3,'index']])
Z([3,'highlight-item-cover'])
Z([3,'cover-img'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'indexImage']])
Z([3,'300'])
Z([[6],[[7],[3,'item']],[3,'pageView']])
Z([3,'view-number'])
Z([3,'icon-replay'])
Z([3,'回放'])
Z([3,'view-number-text'])
Z([a,[[12],[[6],[[7],[3,'format']],[3,'numberWithW']],[[5],[[6],[[7],[3,'item']],[3,'pageView']]]],[3,'观看']])
Z([3,'btn-play'])
Z([3,'icon-play'])
Z(z[11])
Z([3,'https://storage.360buyimg.com/privatedomain/prod/miniprogram/assets/player_play.png'])
Z([3,'highlight-item-info'])
Z([3,'title'])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([3,'numbers'])
Z([3,'numbers-goods'])
Z([3,'numbers-goods-count'])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'newSkuNum']],[[6],[[7],[3,'item']],[3,'skuNum']]]])
Z([3,'numbers-goods-unit'])
Z([3,'宝贝'])
Z([3,'begin-time'])
Z([a,[[12],[[6],[[7],[3,'format']],[3,'formatDate']],[[5],[[6],[[7],[3,'item']],[3,'beginTime']]]]])
Z(z[4])
Z([3,'replay-btn'])
Z(z[7])
Z([3,'default'])
Z([3,'回放\n      '])
Z([3,'no-more-text'])
Z([3,'暂时没有更多内容了~'])
Z([3,'empty-notice'])
Z([3,'empty-notice-image'])
Z(z[11])
Z([3,'https://privatedomain.storage.jd.com/prod/miniprogram/assets/highlight-empty_70db3c03.png'])
Z([3,'empty-notice-text'])
Z([3,'主播刚入驻，敬请期待~'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_30=true;
var x=['./pages/jd_live/components/liveRoom/notice/highlightList/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_30_1()
var lOR=_v()
_(r,lOR)
if(_oz(z,0,e,s,gg)){lOR.wxVkey=1
var aPR=_mz(z,'scroll-view',['scrollY',-1,'class',1],[],e,s,gg)
var tQR=_v()
_(aPR,tQR)
var eRR=function(oTR,bSR,xUR,gg){
var fWR=_mz(z,'view',['bindtap',4,'class',1,'data-item',2,'data-live-id',3,'data-position',4],[],oTR,bSR,gg)
var cXR=_n('view')
_rz(z,cXR,'class',9,oTR,bSR,gg)
var oZR=_mz(z,'jfs-image',['class',10,'mode',1,'src',2,'width',3],[],oTR,bSR,gg)
_(cXR,oZR)
var hYR=_v()
_(cXR,hYR)
if(_oz(z,14,oTR,bSR,gg)){hYR.wxVkey=1
var c1R=_n('view')
_rz(z,c1R,'class',15,oTR,bSR,gg)
var o2R=_n('view')
_rz(z,o2R,'class',16,oTR,bSR,gg)
var l3R=_oz(z,17,oTR,bSR,gg)
_(o2R,l3R)
_(c1R,o2R)
var a4R=_n('text')
_rz(z,a4R,'class',18,oTR,bSR,gg)
var t5R=_oz(z,19,oTR,bSR,gg)
_(a4R,t5R)
_(c1R,a4R)
_(hYR,c1R)
}
var e6R=_n('view')
_rz(z,e6R,'class',20,oTR,bSR,gg)
var b7R=_mz(z,'image',['class',21,'mode',1,'src',2],[],oTR,bSR,gg)
_(e6R,b7R)
_(cXR,e6R)
hYR.wxXCkey=1
_(fWR,cXR)
var o8R=_n('view')
_rz(z,o8R,'class',24,oTR,bSR,gg)
var x9R=_n('view')
_rz(z,x9R,'class',25,oTR,bSR,gg)
var o0R=_oz(z,26,oTR,bSR,gg)
_(x9R,o0R)
_(o8R,x9R)
var fAS=_n('view')
_rz(z,fAS,'class',27,oTR,bSR,gg)
var cBS=_n('view')
_rz(z,cBS,'class',28,oTR,bSR,gg)
var hCS=_n('text')
_rz(z,hCS,'class',29,oTR,bSR,gg)
var oDS=_oz(z,30,oTR,bSR,gg)
_(hCS,oDS)
_(cBS,hCS)
var cES=_n('text')
_rz(z,cES,'class',31,oTR,bSR,gg)
var oFS=_oz(z,32,oTR,bSR,gg)
_(cES,oFS)
_(cBS,cES)
_(fAS,cBS)
_(o8R,fAS)
var lGS=_n('view')
_rz(z,lGS,'class',33,oTR,bSR,gg)
var aHS=_oz(z,34,oTR,bSR,gg)
_(lGS,aHS)
_(o8R,lGS)
var tIS=_mz(z,'button',['bindtap',35,'class',1,'data-live-id',2,'type',3],[],oTR,bSR,gg)
var eJS=_oz(z,39,oTR,bSR,gg)
_(tIS,eJS)
_(o8R,tIS)
_(fWR,o8R)
_(xUR,fWR)
return xUR
}
tQR.wxXCkey=4
_2z(z,2,eRR,e,s,gg,tQR,'item','index','liveId')
var bKS=_n('view')
_rz(z,bKS,'class',40,e,s,gg)
var oLS=_oz(z,41,e,s,gg)
_(bKS,oLS)
_(aPR,bKS)
_(lOR,aPR)
}
else{lOR.wxVkey=2
var xMS=_n('view')
_rz(z,xMS,'class',42,e,s,gg)
var oNS=_mz(z,'image',['class',43,'mode',1,'src',2],[],e,s,gg)
_(xMS,oNS)
var fOS=_n('view')
_rz(z,fOS,'class',46,e,s,gg)
var cPS=_oz(z,47,e,s,gg)
_(fOS,cPS)
_(xMS,fOS)
_(lOR,xMS)
}
lOR.wxXCkey=1
lOR.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/notice/highlightList/index.wxml'] = [$gwx83_XC_30, './pages/jd_live/components/liveRoom/notice/highlightList/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/notice/highlightList/index.wxml'] = $gwx83_XC_30( './pages/jd_live/components/liveRoom/notice/highlightList/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/liveRoom/notice/highlightList/index.wxss'] = setCssToHead([".",[1],"highlight-list{position:relative;height:100%;font-size:8px;box-sizing:border-box}\n.",[1],"highlight-list .",[1],"highlight-item{width:",[0,690],";height:",[0,300],";margin:0 auto ",[0,30],";overflow:hidden;background:#fff;border-radius:",[0,20],"}\n.",[1],"highlight-list .",[1],"highlight-item:first-child{margin-top:16px}\n.",[1],"highlight-list .",[1],"highlight-item-cover{position:relative;display:block;float:left;width:",[0,300],";height:",[0,300],";overflow:hidden}\n.",[1],"highlight-list .",[1],"highlight-item-cover .",[1],"cover-img{width:100%;height:100%;object-fit:cover}\n.",[1],"highlight-list .",[1],"highlight-item-cover .",[1],"view-number{position:absolute;top:",[0,20],";left:",[0,20],";display:inline-block;width:",[0,185],";height:",[0,34],";padding-right:",[0,12],";color:#fff;background-color:rgba(0,0,0,.5);border-radius:",[0,18],"}\n.",[1],"highlight-list .",[1],"highlight-item-cover .",[1],"icon-replay{position:relative;display:inline-block;width:",[0,60],";height:",[0,34],";font-size:",[0,20],";text-align:center;line-height:",[0,34],";background:#fff linear-gradient(137deg,#8d62ff,#2f00ff);border-radius:",[0,17],"}\n.",[1],"btn-play{position:absolute;top:0;right:0;bottom:0;left:0;width:",[0,88],";height:",[0,88],";margin:auto;border-radius:50%;background-color:rgba(0,0,0,.5)}\n.",[1],"btn-play\x3e.",[1],"icon-play{position:absolute;left:50%;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,27],";height:",[0,30],"}\n.",[1],"highlight-list .",[1],"highlight-item-cover .",[1],"view-number-text{display:inline-block;height:",[0,34],";font-size:",[0,20],";line-height:",[0,34],";vertical-align:top;margin-left:",[0,8],"}\n.",[1],"highlight-list .",[1],"highlight-item-info{position:relative;box-sizing:border-box;float:left;width:",[0,390],";height:",[0,300],";padding:",[0,24]," ",[0,30]," ",[0,21],"}\n.",[1],"highlight-list .",[1],"highlight-item-info .",[1],"title{margin-bottom:",[0,30],";font-size:",[0,30],";color:#262626;height:",[0,78],";line-height:",[0,39],";overflow:hidden;text-overflow:ellipsis}\n.",[1],"highlight-list .",[1],"highlight-item-info .",[1],"numbers{width:100%;height:",[0,34],"}\n.",[1],"highlight-list .",[1],"highlight-item-info .",[1],"numbers .",[1],"numbers-goods{display:inline-block;font-size:",[0,22],";margin-right:",[0,24],"}\n.",[1],"highlight-list .",[1],"highlight-item-info .",[1],"numbers .",[1],"numbers-goods .",[1],"numbers-goods-count{color:#666;margin-right:",[0,6],"}\n.",[1],"highlight-list .",[1],"highlight-item-info .",[1],"numbers .",[1],"numbers-goods .",[1],"numbers-goods-unit{color:#999}\n.",[1],"highlight-list .",[1],"highlight-item-info .",[1],"begin-time{position:absolute;bottom:",[0,30],";left:",[0,30],";font-size:",[0,22],";color:#999}\n.",[1],"replay-btn{position:absolute;right:",[0,30],";bottom:",[0,28],";width:",[0,147],";height:",[0,60],";font-size:",[0,26],";color:#fff!important;background:linear-gradient(135deg,#ff7532,#f2270c);border-radius:",[0,30],"}\n.",[1],"no-more-text{padding:15px 0 30px;font-size:14px;color:#999;text-align:center}\n.",[1],"empty-notice{position:relative;width:100%;height:",[0,300],";padding:",[0,150]," 0;text-align:center;background-color:#fff}\n.",[1],"empty-notice-image{display:block;width:",[0,304],";height:",[0,208],";margin:0 auto ",[0,12],"}\n.",[1],"empty-notice-text{font-size:",[0,26],";color:#999}\n",],undefined,{path:"./pages/jd_live/components/liveRoom/notice/highlightList/index.wxss"});
}$gwx83_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_31 || [];
function gz$gwx83_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'notice-page'])
Z([[7],[3,'live']])
Z([[7],[3,'pullFlow']])
Z(z[1])
Z([[7],[3,'liveId']])
Z(z[2])
Z([[6],[[7],[3,'live']],[3,'author']])
Z([3,'temp-content'])
Z([3,'empty-icon'])
Z([3,'empty-text'])
Z([3,'主播正在准备中'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_31=true;
var x=['./pages/jd_live/components/liveRoom/notice/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_31_1()
var oRS=_mz(z,'view',['catchtouchmove',-1,'class',0],[],e,s,gg)
var cSS=_mz(z,'status-bar',['live',1,'pullFlow',1],[],e,s,gg)
_(oRS,cSS)
var oTS=_mz(z,'top-card',['liveData',3,'liveId',1,'pullFlowData',2],[],e,s,gg)
_(oRS,oTS)
var lUS=_n('shop-info')
_rz(z,lUS,'author',6,e,s,gg)
_(oRS,lUS)
var aVS=_n('view')
_rz(z,aVS,'class',7,e,s,gg)
var tWS=_n('view')
_rz(z,tWS,'class',8,e,s,gg)
_(aVS,tWS)
var eXS=_n('view')
_rz(z,eXS,'class',9,e,s,gg)
var bYS=_oz(z,10,e,s,gg)
_(eXS,bYS)
_(aVS,eXS)
_(oRS,aVS)
_(r,oRS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/notice/index.wxml'] = [$gwx83_XC_31, './pages/jd_live/components/liveRoom/notice/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/notice/index.wxml'] = $gwx83_XC_31( './pages/jd_live/components/liveRoom/notice/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/liveRoom/notice/index.wxss'] = setCssToHead([".",[1],"notice-page{width:100vw;height:100vh;background-color:#fff;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"content,.",[1],"temp-content{position:relative;width:100%;-webkit-flex:1;flex:1}\n.",[1],"temp-content{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"empty-icon{width:120px;height:120px;background:url(https://img13.360buyimg.com/imagetools/jfs/t1/225250/31/7747/13105/657805ceF2c24b1af/5d5add72182db51d.png) no-repeat;background-size:100% 100%}\n.",[1],"empty-text{color:#8c8c8c;text-align:justify;font-size:12px;font-style:normal;font-weight:400}\n",],undefined,{path:"./pages/jd_live/components/liveRoom/notice/index.wxss"});
}$gwx83_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_32 || [];
function gz$gwx83_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'product-container'])
Z([[2,'||'],[[2,'||'],[[2,'!'],[[7],[3,'shopCart']]],[[2,'!'],[[6],[[7],[3,'shopCart']],[3,'skuList']]]],[[2,'=='],[[6],[[6],[[7],[3,'shopCart']],[3,'skuList']],[3,'length']],[1,0]]])
Z([3,'emptyPage'])
Z([3,'emptyText'])
Z([3,'主播还未上传宝贝哟~'])
Z([[7],[3,'batchSetRecycleData']])
Z([3,'product-inner'])
Z([[7],[3,'height']])
Z([a,[3,'notice-'],[[7],[3,'liveId']]])
Z([1,false])
Z([3,'true'])
Z([3,'before'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'shopCart']],[3,'shop']]]])
Z([[6],[[7],[3,'shopCart']],[3,'shop']])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'shopCart']],[3,'pitActivity']]]])
Z([[6],[[7],[3,'shopCart']],[3,'pitActivity']])
Z([[7],[3,'live']])
Z([[7],[3,'pullFlow']])
Z([[7],[3,'recycleList']])
Z([3,'sku'])
Z([3,'expoProduct'])
Z(z[16])
Z([[6],[[7],[3,'item']],[3,'__index__']])
Z([[7],[3,'item']])
Z([3,'after'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'shopCart']],[[6],[[7],[3,'shopCart']],[3,'skuList']]],[[2,'>'],[[6],[[6],[[7],[3,'shopCart']],[3,'skuList']],[3,'length']],[1,0]]])
Z([3,'no-more-text'])
Z([3,'\n        暂时没有更多内容了~\n      '])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_32=true;
var x=['./pages/jd_live/components/liveRoom/notice/preview/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_32_1()
var x1S=_n('view')
_rz(z,x1S,'class',0,e,s,gg)
var o2S=_v()
_(x1S,o2S)
if(_oz(z,1,e,s,gg)){o2S.wxVkey=1
var f3S=_n('view')
_rz(z,f3S,'class',2,e,s,gg)
var c4S=_n('span')
_rz(z,c4S,'class',3,e,s,gg)
var h5S=_oz(z,4,e,s,gg)
_(c4S,h5S)
_(f3S,c4S)
_(o2S,f3S)
}
var o6S=_mz(z,'recycle-view',['batch',5,'class',1,'height',2,'id',3,'refresherEnabled',4,'scrollY',5],[],e,s,gg)
var c7S=_n('view')
_rz(z,c7S,'slot',11,e,s,gg)
var o8S=_v()
_(c7S,o8S)
if(_oz(z,12,e,s,gg)){o8S.wxVkey=1
var a0S=_n('shop')
_rz(z,a0S,'shop',13,e,s,gg)
_(o8S,a0S)
}
var l9S=_v()
_(c7S,l9S)
if(_oz(z,14,e,s,gg)){l9S.wxVkey=1
var tAT=_mz(z,'activity',['activity',15,'live',1,'pullFlow',2],[],e,s,gg)
_(l9S,tAT)
}
o8S.wxXCkey=1
o8S.wxXCkey=3
l9S.wxXCkey=1
l9S.wxXCkey=3
_(o6S,c7S)
var eBT=_v()
_(o6S,eBT)
var bCT=function(xET,oDT,oFT,gg){
var cHT=_n('recycle-item')
var hIT=_mz(z,'product',['bindexposure',20,'live',1,'position',2,'product',3],[],xET,oDT,gg)
_(cHT,hIT)
_(oFT,cHT)
return oFT
}
eBT.wxXCkey=4
_2z(z,18,bCT,e,s,gg,eBT,'item','index','sku')
var oJT=_n('view')
_rz(z,oJT,'slot',24,e,s,gg)
var cKT=_v()
_(oJT,cKT)
if(_oz(z,25,e,s,gg)){cKT.wxVkey=1
var oLT=_n('view')
_rz(z,oLT,'class',26,e,s,gg)
var lMT=_oz(z,27,e,s,gg)
_(oLT,lMT)
_(cKT,oLT)
}
cKT.wxXCkey=1
_(o6S,oJT)
_(x1S,o6S)
o2S.wxXCkey=1
_(r,x1S)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/notice/preview/index.wxml'] = [$gwx83_XC_32, './pages/jd_live/components/liveRoom/notice/preview/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/notice/preview/index.wxml'] = $gwx83_XC_32( './pages/jd_live/components/liveRoom/notice/preview/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/liveRoom/notice/preview/index.wxss'] = setCssToHead([".",[1],"emptyPage{position:absolute;top:20%;left:50%;-webkit-transform:translate(-50%);transform:translate(-50%);width:",[0,260],";height:",[0,165],";background:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/emptydog.png) no-repeat;background-size:100% 100%}\n.",[1],"emptyPage .",[1],"emptyText{position:absolute;bottom:",[0,-70],";display:block;padding-top:",[0,30],";font-size:",[0,26],";color:#999;text-align:center}\n.",[1],"product-list{bottom:0}\n.",[1],"no-more-text{padding:25px 0;font-size:14px;color:#999;text-align:center;box-sizing:border-box}\n",],undefined,{path:"./pages/jd_live/components/liveRoom/notice/preview/index.wxss"});
}$gwx83_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_33 || [];
function gz$gwx83_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'shop-info'])
Z([[6],[[7],[3,'author']],[3,'avatar']])
Z([3,'avatar'])
Z([3,'avatar-image'])
Z([3,'aspectFit'])
Z(z[1])
Z([3,'content'])
Z([3,'shop-name'])
Z([3,'shop-name-text'])
Z([a,[[6],[[7],[3,'author']],[3,'name']]])
Z([a,[3,'extra-logo extra-'],[[6],[[7],[3,'author']],[3,'isOfficial']]])
Z([3,'heightFix'])
Z([[6],[[7],[3,'author']],[3,'fansNum']])
Z([3,'shop-fans-number'])
Z([a,[3,' '],[[12],[[6],[[7],[3,'format']],[3,'numberWithWan']],[[5],[[6],[[7],[3,'author']],[3,'fansNum']]]],[3,'+粉丝 ']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_33=true;
var x=['./pages/jd_live/components/liveRoom/notice/shopInfo/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_33_1()
var tOT=_n('view')
_rz(z,tOT,'class',0,e,s,gg)
var ePT=_v()
_(tOT,ePT)
if(_oz(z,1,e,s,gg)){ePT.wxVkey=1
var bQT=_n('view')
_rz(z,bQT,'class',2,e,s,gg)
var oRT=_mz(z,'image',['class',3,'mode',1,'src',2],[],e,s,gg)
_(bQT,oRT)
_(ePT,bQT)
}
var xST=_n('view')
_rz(z,xST,'class',6,e,s,gg)
var fUT=_n('view')
_rz(z,fUT,'class',7,e,s,gg)
var cVT=_n('text')
_rz(z,cVT,'class',8,e,s,gg)
var hWT=_oz(z,9,e,s,gg)
_(cVT,hWT)
_(fUT,cVT)
var oXT=_mz(z,'image',['class',10,'mode',1],[],e,s,gg)
_(fUT,oXT)
_(xST,fUT)
var oTT=_v()
_(xST,oTT)
if(_oz(z,12,e,s,gg)){oTT.wxVkey=1
var cYT=_n('view')
_rz(z,cYT,'class',13,e,s,gg)
var oZT=_oz(z,14,e,s,gg)
_(cYT,oZT)
_(oTT,cYT)
}
oTT.wxXCkey=1
_(tOT,xST)
ePT.wxXCkey=1
_(r,tOT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/notice/shopInfo/index.wxml'] = [$gwx83_XC_33, './pages/jd_live/components/liveRoom/notice/shopInfo/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/notice/shopInfo/index.wxml'] = $gwx83_XC_33( './pages/jd_live/components/liveRoom/notice/shopInfo/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/liveRoom/notice/shopInfo/index.wxss'] = setCssToHead([".",[1],"shop-info{box-sizing:border-box;width:100%;height:68px;padding:12px;margin-bottom:12px;background:#fff;border-radius:0 0 10px 10px;box-shadow:0 5px 25px 0 rgba(0,0,0,.12);display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-flex:0 0 auto;flex:0 0 auto}\n.",[1],"avatar{border-radius:50%;overflow:hidden}\n.",[1],"avatar,.",[1],"avatar-image{width:44px;height:44px}\n.",[1],"content{margin-left:12px}\n.",[1],"shop-name{font-size:",[0,26],";color:#222}\n.",[1],"shop-name-text{margin-right:",[0,8],"}\n.",[1],"extra-logo{width:62px;height:18px;vertical-align:middle}\n.",[1],"extra-logo.",[1],"extra-0{width:0}\n.",[1],"extra-logo.",[1],"extra-1{content:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/account-extra-tag/account-extra-tag-1_f3eb16c5.png)}\n.",[1],"extra-logo.",[1],"extra-2{content:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/account-extra-tag/account-extra-tag-2_7a98692c.png)}\n.",[1],"extra-logo.",[1],"extra-3{content:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/account-extra-tag/account-extra-tag-3_88a387f5.png)}\n.",[1],"extra-logo.",[1],"extra-4{width:52px;content:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/account-extra-tag/account-extra-tag-4_58988c11.png)}\n.",[1],"extra-logo.",[1],"extra-5{content:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/account-extra-tag/account-extra-tag-5_d8cae9b6.png)}\n.",[1],"extra-logo.",[1],"extra-6{content:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/account-extra-tag/account-extra-tag-6_0e54f41e.png)}\n.",[1],"shop-fans-number{font-size:",[0,22],";color:#8c8c8c}\n",],undefined,{path:"./pages/jd_live/components/liveRoom/notice/shopInfo/index.wxss"});
}$gwx83_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_34 || [];
function gz$gwx83_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'height: 100vh'])
Z([[7],[3,'show']])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'pullFlow']],[3,'screen']],[1,0]],[1,'fill'],[1,'contain']])
Z([3,'player'])
Z([3,'video'])
Z([[7],[3,'poster']])
Z([[7],[3,'safeArea']])
Z([[2,'!'],[[7],[3,'clearScreen']]])
Z([[7],[3,'showMini']])
Z([[6],[[7],[3,'pullFlow']],[3,'videoUrl']])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'live']],[3,'author']],[3,'liveStatus']],[1,1]],[[2,'==='],[[6],[[7],[3,'live']],[3,'status']],[1,3]]])
Z([3,'left hasLive'])
Z([3,'left'])
Z([3,'jumpToLiveRoom'])
Z([3,'replay-tips'])
Z([3,'主播正在直播中 '])
Z([[7],[3,'clearScreen']])
Z([[7],[3,'live']])
Z([[7],[3,'pullFlow']])
Z([3,'onClearScreen'])
Z([a,[3,'^bg-drop '],[[2,'?:'],[[7],[3,'clearScreen']],[1,'^clear'],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_34=true;
var x=['./pages/jd_live/components/liveRoom/replay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_34_1()
var a2T=_n('view')
_rz(z,a2T,'style',0,e,s,gg)
var t3T=_mz(z,'player',['autoPlay',1,'fillMode',1,'id',2,'mode',3,'poster',4,'safeArea',5,'showControl',6,'showMini',7,'src',8],[],e,s,gg)
var e4T=_v()
_(t3T,e4T)
if(_oz(z,10,e,s,gg)){e4T.wxVkey=1
var b5T=_mz(z,'view',['class',11,'slot',1],[],e,s,gg)
var o6T=_mz(z,'view',['catchtap',13,'class',1],[],e,s,gg)
var x7T=_oz(z,15,e,s,gg)
_(o6T,x7T)
_(b5T,o6T)
_(e4T,b5T)
}
e4T.wxXCkey=1
_(a2T,t3T)
var o8T=_n('view')
_rz(z,o8T,'hidden',16,e,s,gg)
var f9T=_mz(z,'status-bar',['live',17,'pullFlow',1],[],e,s,gg)
_(o8T,f9T)
_(a2T,o8T)
var c0T=_mz(z,'view',['catchtap',19,'class',1],[],e,s,gg)
_(a2T,c0T)
_(r,a2T)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/replay/index.wxml'] = [$gwx83_XC_34, './pages/jd_live/components/liveRoom/replay/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/replay/index.wxml'] = $gwx83_XC_34( './pages/jd_live/components/liveRoom/replay/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/liveRoom/replay/index.wxss'] = setCssToHead([".",[1],"right .",[1],"share{width:30px;height:30px}\n.",[1],"video-process-bar{margin:0 12px;bottom:12px;padding-bottom:env(safe-area-inset-bottom)}\n.",[1],"left{margin-right:12px}\n.",[1],"left.",[1],"hasLive{position:absolute;top:-50px;left:0;right:0;margin-right:0;gap:12px}\n.",[1],"left.",[1],"hasLive,.",[1],"replay-tips{display:-webkit-flex;display:flex}\n.",[1],"replay-tips{-webkit-flex:1;flex:1;height:38px;background:linear-gradient(180deg,#ff7661,#ff3a3a);border-radius:38px;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;font-size:11px;color:#fff}\n.",[1],"replay-tips:before{content:\x22\\200b\x22;width:12px;height:12px;background-image:url(https://privatedomain.storage.jd.com/prod/miniprogram/anim/livingCard_45bf81e0.png);background-size:100%;margin-right:6px}\n.",[1],"replay-tips:after{content:\x22\\200b\x22;width:5px;height:11px;background-image:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/back_9ecf3e76.png);background-size:contain;background-repeat:no-repeat;background-position:50%;-webkit-transform:rotateY(180deg);transform:rotateY(180deg);margin-left:4px}\n",],undefined,{path:"./pages/jd_live/components/liveRoom/replay/index.wxss"});
}$gwx83_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_35 || [];
function gz$gwx83_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'history']],[3,'length']])
Z([3,'history-word'])
Z([3,'history-word_title'])
Z([3,'history-word_title_text'])
Z([3,'历史搜索'])
Z([[7],[3,'canDelete']])
Z([3,'history-word_title_action'])
Z([3,'onClear'])
Z([3,'clear_action'])
Z([3,'全部删除'])
Z([3,'spacer'])
Z([3,'handleDelete'])
Z([3,'close_action'])
Z([1,false])
Z([3,'完成'])
Z(z[11])
Z([3,'history-word_title_clear'])
Z([1,true])
Z([3,'https://privatedomain.storage.jd.com/prod/miniprogram/assets/delete_6f16d636.png'])
Z([3,'history-word_body'])
Z([[7],[3,'history']])
Z([3,'*this'])
Z([3,'onTap'])
Z([a,[3,'history-word-item '],[[2,'?:'],[[7],[3,'canDelete']],[1,'word-label_action'],[1,'word-label']]])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'word-label-text'])
Z([a,[[7],[3,'item']]])
Z(z[5])
Z([3,'big-spacer'])
Z([3,'image-delete'])
Z([3,'aspectFit'])
Z([3,'https://privatedomain.storage.jd.com/prod/miniprogram/assets/delete_d8e58cfe.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_35=true;
var x=['./pages/jd_live/components/search/historyWord/history-word.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_35_1()
var oBU=_v()
_(r,oBU)
if(_oz(z,0,e,s,gg)){oBU.wxVkey=1
var cCU=_n('view')
_rz(z,cCU,'class',1,e,s,gg)
var oDU=_n('view')
_rz(z,oDU,'class',2,e,s,gg)
var aFU=_n('view')
_rz(z,aFU,'class',3,e,s,gg)
var tGU=_oz(z,4,e,s,gg)
_(aFU,tGU)
_(oDU,aFU)
var lEU=_v()
_(oDU,lEU)
if(_oz(z,5,e,s,gg)){lEU.wxVkey=1
var eHU=_n('view')
_rz(z,eHU,'class',6,e,s,gg)
var bIU=_mz(z,'view',['catch:tap',7,'class',1],[],e,s,gg)
var oJU=_oz(z,9,e,s,gg)
_(bIU,oJU)
_(eHU,bIU)
var xKU=_n('view')
_rz(z,xKU,'class',10,e,s,gg)
_(eHU,xKU)
var oLU=_mz(z,'view',['catch:tap',11,'class',1,'data-flag',2],[],e,s,gg)
var fMU=_oz(z,14,e,s,gg)
_(oLU,fMU)
_(eHU,oLU)
_(lEU,eHU)
}
else{lEU.wxVkey=2
var cNU=_n('view')
var hOU=_mz(z,'image',['catch:tap',15,'class',1,'data-flag',2,'src',3],[],e,s,gg)
_(cNU,hOU)
_(lEU,cNU)
}
lEU.wxXCkey=1
_(cCU,oDU)
var oPU=_n('view')
_rz(z,oPU,'class',19,e,s,gg)
var cQU=_v()
_(oPU,cQU)
var oRU=function(aTU,lSU,tUU,gg){
var bWU=_mz(z,'view',['catch:tap',22,'class',1,'data-idx',2,'data-word',3],[],aTU,lSU,gg)
var xYU=_n('view')
_rz(z,xYU,'class',26,aTU,lSU,gg)
var oZU=_oz(z,27,aTU,lSU,gg)
_(xYU,oZU)
_(bWU,xYU)
var oXU=_v()
_(bWU,oXU)
if(_oz(z,28,aTU,lSU,gg)){oXU.wxVkey=1
var f1U=_n('view')
_rz(z,f1U,'class',29,aTU,lSU,gg)
_(oXU,f1U)
var c2U=_mz(z,'image',['class',30,'mode',1,'src',2],[],aTU,lSU,gg)
_(oXU,c2U)
}
oXU.wxXCkey=1
_(tUU,bWU)
return tUU
}
cQU.wxXCkey=2
_2z(z,20,oRU,e,s,gg,cQU,'item','index','*this')
_(cCU,oPU)
_(oBU,cCU)
}
oBU.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/search/historyWord/history-word.wxml'] = [$gwx83_XC_35, './pages/jd_live/components/search/historyWord/history-word.wxml'];else __wxAppCode__['pages/jd_live/components/search/historyWord/history-word.wxml'] = $gwx83_XC_35( './pages/jd_live/components/search/historyWord/history-word.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/search/historyWord/history-word.wxss'] = setCssToHead([".",[1],"history-word{padding:19px 12px 12px}\n.",[1],"history-word .",[1],"word-label{padding:9px 12px}\n.",[1],"history-word .",[1],"word-label,.",[1],"history-word .",[1],"word-label_action{display:inline-block;box-sizing:border-box;border-radius:15px;font-size:12px;line-height:14px;margin-right:12px;margin-bottom:12px;background:#f2f2f2}\n.",[1],"history-word .",[1],"word-label_action{padding:9px 6px}\n.",[1],"big-spacer,.",[1],"word-label-text{display:inline-block;vertical-align:middle}\n.",[1],"big-spacer{margin:0 4px;width:1px;height:10px;background:#bfbfbf;border-radius:",[0,1],"}\n.",[1],"image-delete{display:inline-block;vertical-align:middle;width:5px;height:5px}\n.",[1],"history-word_title{position:relative;margin-bottom:18px}\n.",[1],"history-word_title_text{font-size:18px;line-height:24px;font-weight:700;color:#333}\n.",[1],"history-word_title_clear{position:absolute;right:6px;top:4px;width:15px;height:15px}\n.",[1],"history-word_title_action{position:absolute;right:6px;top:3px;width:90px;height:15px;text-align:right}\n.",[1],"clear_action,.",[1],"close_action{display:inline-block;font-size:10px}\n.",[1],"clear_action{color:#8c8c8c;padding-right:5px}\n.",[1],"spacer{display:inline-block;width:",[0,1],";height:7px;background:#bfbfbf;border-radius:",[0,1],"}\n.",[1],"close_action{color:#f2270c;height:7px;padding-left:5px}\n.",[1],"hide-more-icon,.",[1],"read-more-icon{display:inline-block;width:10px;height:10px;background-size:contain;background-repeat:no-repeat}\n.",[1],"read-more-icon{background-image:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/down-arrow_871d7af6.png)}\n.",[1],"hide-more-icon{background-image:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/up-arrow_bb0b5e20.png)}\n",],undefined,{path:"./pages/jd_live/components/search/historyWord/history-word.wxss"});
}$gwx83_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_36 || [];
function gz$gwx83_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'wordsList']],[3,'length']])
Z([3,'hot-words'])
Z([3,'title'])
Z([3,'热门搜索'])
Z([[7],[3,'wordsList']])
Z([3,'item'])
Z([3,'onTap'])
Z([3,'word hot-words-item'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([a,[3,'\n    '],[[7],[3,'item']],[3,'\n  ']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_36=true;
var x=['./pages/jd_live/components/search/hotWords/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_36_1()
var o4U=_v()
_(r,o4U)
if(_oz(z,0,e,s,gg)){o4U.wxVkey=1
var c5U=_n('view')
_rz(z,c5U,'class',1,e,s,gg)
var o6U=_n('view')
_rz(z,o6U,'class',2,e,s,gg)
var l7U=_oz(z,3,e,s,gg)
_(o6U,l7U)
_(c5U,o6U)
var a8U=_v()
_(c5U,a8U)
var t9U=function(bAV,e0U,oBV,gg){
var oDV=_mz(z,'view',['bind:tap',6,'class',1,'data-idx',2,'data-item',3],[],bAV,e0U,gg)
var fEV=_oz(z,10,bAV,e0U,gg)
_(oDV,fEV)
_(oBV,oDV)
return oBV
}
a8U.wxXCkey=2
_2z(z,4,t9U,e,s,gg,a8U,'item','index','item')
_(o4U,c5U)
}
o4U.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/search/hotWords/index.wxml'] = [$gwx83_XC_36, './pages/jd_live/components/search/hotWords/index.wxml'];else __wxAppCode__['pages/jd_live/components/search/hotWords/index.wxml'] = $gwx83_XC_36( './pages/jd_live/components/search/hotWords/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/search/hotWords/index.wxss'] = setCssToHead([".",[1],"hot-words{padding-top:19px}\n.",[1],"title{font-size:18px;color:#333;margin:0 0 20px 13px}\n.",[1],"word{float:left;width:calc(50% - 30px);padding:0 0 20px 30px;font-size:12px;color:#262626;white-space:nowrap}\n.",[1],"hot-icon{display:inline-block;width:13px;height:13px;line-height:13px;text-align:center;background:rgba(250,35,10,.1);border-radius:2px;font-size:10px;color:#f2270c}\n",],undefined,{path:"./pages/jd_live/components/search/hotWords/index.wxss"});
}$gwx83_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_37 || [];
function gz$gwx83_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTap'])
Z([3,'live-room'])
Z([[6],[[7],[3,'entity']],[3,'liveId']])
Z([3,'live-room-top'])
Z([3,'cover-img'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'entity']],[3,'squareIndexImage']])
Z([3,'288'])
Z([3,'view-number'])
Z([[2,'==='],[[6],[[7],[3,'entity']],[3,'liveStatus']],[1,1]])
Z([3,'view-number-icon_live'])
Z([3,'view-number-icon-img'])
Z([3,'view-number-icon_replay'])
Z([3,'回放'])
Z([3,'view-number-info'])
Z([a,[[12],[[6],[[7],[3,'format']],[3,'numberWithW']],[[5],[[6],[[7],[3,'entity']],[3,'pv']]]],[3,'观看']])
Z([3,'live-room-bottom'])
Z([3,'portrait'])
Z([3,'portrait-img'])
Z(z[5])
Z([[6],[[7],[3,'entity']],[3,'authorPic']])
Z([3,'80'])
Z([3,'author-name'])
Z([3,'author-name-text'])
Z([a,[[6],[[7],[3,'entity']],[3,'authorName']]])
Z([a,[3,'author-type author-type-'],[[6],[[7],[3,'entity']],[3,'tagType']]])
Z([3,'room-title'])
Z([a,[[6],[[7],[3,'entity']],[3,'title']]])
Z([[6],[[7],[3,'entity']],[3,'coupon']])
Z([3,'exclusive-coupon'])
Z([3,'exclusive-coupon-text'])
Z([a,[[6],[[6],[[7],[3,'entity']],[3,'coupon']],[3,'content']]])
Z([[2,'&&'],[[6],[[7],[3,'entity']],[3,'skus']],[[6],[[6],[[7],[3,'entity']],[3,'skus']],[3,'length']]])
Z([3,'sku'])
Z([3,'sku-cover-img'])
Z(z[5])
Z([[6],[[6],[[6],[[7],[3,'entity']],[3,'skus']],[1,0]],[3,'img']])
Z([3,'94'])
Z([3,'sku-detail'])
Z([3,'sku-title'])
Z([a,[[6],[[6],[[6],[[7],[3,'entity']],[3,'skus']],[1,0]],[3,'title']]])
Z([3,'sku-price'])
Z([[12],[[6],[[7],[3,'format']],[3,'isPrice']],[[5],[[6],[[6],[[6],[[7],[3,'entity']],[3,'skus']],[1,0]],[3,'price']]]])
Z([3,'￥'])
Z([3,'sku-price_big'])
Z([a,[[12],[[6],[[7],[3,'format']],[3,'getInteger']],[[5],[[6],[[6],[[6],[[7],[3,'entity']],[3,'skus']],[1,0]],[3,'price']]]]])
Z([[2,'!=='],[[12],[[6],[[7],[3,'format']],[3,'getDecimal']],[[5],[[6],[[6],[[6],[[7],[3,'entity']],[3,'skus']],[1,0]],[3,'price']]]],[1,'00']])
Z([a,[3,'.'],[[12],[[6],[[7],[3,'format']],[3,'getDecimal']],[[5],[[6],[[6],[[6],[[7],[3,'entity']],[3,'skus']],[1,0]],[3,'price']]]],[3,'\n            ']])
Z([a,[[6],[[6],[[6],[[7],[3,'entity']],[3,'skus']],[1,0]],[3,'price']]])
Z([[6],[[6],[[6],[[7],[3,'entity']],[3,'skus']],[1,0]],[3,'historyLowestTag']])
Z([3,'sku-historyLowestTag'])
Z([a,[3,'\n          '],[[6],[[6],[[6],[[7],[3,'entity']],[3,'skus']],[1,0]],[3,'historyLowestTag']],[3,'\n        ']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_37=true;
var x=['./pages/jd_live/components/search/liveRoomCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_37_1()
var hGV=_mz(z,'view',['catch:tap',0,'class',1,'data-live-id',1],[],e,s,gg)
var oHV=_n('view')
_rz(z,oHV,'class',3,e,s,gg)
var cIV=_mz(z,'jfs-image',['lazyLoad',-1,'class',4,'mode',1,'src',2,'width',3],[],e,s,gg)
_(oHV,cIV)
var oJV=_n('view')
_rz(z,oJV,'class',8,e,s,gg)
var lKV=_v()
_(oJV,lKV)
if(_oz(z,9,e,s,gg)){lKV.wxVkey=1
var aLV=_n('view')
_rz(z,aLV,'class',10,e,s,gg)
var tMV=_n('view')
_rz(z,tMV,'class',11,e,s,gg)
_(aLV,tMV)
_(lKV,aLV)
}
else{lKV.wxVkey=2
var eNV=_n('view')
_rz(z,eNV,'class',12,e,s,gg)
var bOV=_oz(z,13,e,s,gg)
_(eNV,bOV)
_(lKV,eNV)
}
var oPV=_n('view')
_rz(z,oPV,'class',14,e,s,gg)
var xQV=_oz(z,15,e,s,gg)
_(oPV,xQV)
_(oJV,oPV)
lKV.wxXCkey=1
_(oHV,oJV)
_(hGV,oHV)
var oRV=_n('view')
_rz(z,oRV,'class',16,e,s,gg)
var hUV=_n('view')
_rz(z,hUV,'class',17,e,s,gg)
var oVV=_mz(z,'jfs-image',['lazyLoad',-1,'class',18,'mode',1,'src',2,'width',3],[],e,s,gg)
_(hUV,oVV)
_(oRV,hUV)
var cWV=_n('view')
_rz(z,cWV,'class',22,e,s,gg)
var oXV=_n('view')
_rz(z,oXV,'class',23,e,s,gg)
var lYV=_oz(z,24,e,s,gg)
_(oXV,lYV)
_(cWV,oXV)
var aZV=_n('view')
_rz(z,aZV,'class',25,e,s,gg)
_(cWV,aZV)
_(oRV,cWV)
var t1V=_n('view')
_rz(z,t1V,'class',26,e,s,gg)
var e2V=_oz(z,27,e,s,gg)
_(t1V,e2V)
_(oRV,t1V)
var fSV=_v()
_(oRV,fSV)
if(_oz(z,28,e,s,gg)){fSV.wxVkey=1
var b3V=_n('view')
_rz(z,b3V,'class',29,e,s,gg)
var o4V=_n('view')
_rz(z,o4V,'class',30,e,s,gg)
var x5V=_oz(z,31,e,s,gg)
_(o4V,x5V)
_(b3V,o4V)
_(fSV,b3V)
}
var cTV=_v()
_(oRV,cTV)
if(_oz(z,32,e,s,gg)){cTV.wxVkey=1
var o6V=_n('view')
_rz(z,o6V,'class',33,e,s,gg)
var f7V=_mz(z,'jfs-image',['lazyLoad',-1,'class',34,'mode',1,'src',2,'width',3],[],e,s,gg)
_(o6V,f7V)
var c8V=_n('view')
_rz(z,c8V,'class',38,e,s,gg)
var o0V=_n('view')
_rz(z,o0V,'class',39,e,s,gg)
var cAW=_oz(z,40,e,s,gg)
_(o0V,cAW)
_(c8V,o0V)
var oBW=_n('view')
_rz(z,oBW,'class',41,e,s,gg)
var lCW=_v()
_(oBW,lCW)
if(_oz(z,42,e,s,gg)){lCW.wxVkey=1
var tEW=_n('text')
var eFW=_oz(z,43,e,s,gg)
_(tEW,eFW)
_(lCW,tEW)
var bGW=_n('b')
_rz(z,bGW,'class',44,e,s,gg)
var oHW=_oz(z,45,e,s,gg)
_(bGW,oHW)
_(lCW,bGW)
var aDW=_v()
_(lCW,aDW)
if(_oz(z,46,e,s,gg)){aDW.wxVkey=1
var xIW=_n('text')
var oJW=_oz(z,47,e,s,gg)
_(xIW,oJW)
_(aDW,xIW)
}
aDW.wxXCkey=1
}
else{lCW.wxVkey=2
var fKW=_n('text')
var cLW=_oz(z,48,e,s,gg)
_(fKW,cLW)
_(lCW,fKW)
}
lCW.wxXCkey=1
_(c8V,oBW)
var h9V=_v()
_(c8V,h9V)
if(_oz(z,49,e,s,gg)){h9V.wxVkey=1
var hMW=_n('view')
_rz(z,hMW,'class',50,e,s,gg)
var oNW=_oz(z,51,e,s,gg)
_(hMW,oNW)
_(h9V,hMW)
}
h9V.wxXCkey=1
_(o6V,c8V)
_(cTV,o6V)
}
fSV.wxXCkey=1
cTV.wxXCkey=1
cTV.wxXCkey=3
_(hGV,oRV)
_(r,hGV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/search/liveRoomCard/index.wxml'] = [$gwx83_XC_37, './pages/jd_live/components/search/liveRoomCard/index.wxml'];else __wxAppCode__['pages/jd_live/components/search/liveRoomCard/index.wxml'] = $gwx83_XC_37( './pages/jd_live/components/search/liveRoomCard/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/search/liveRoomCard/index.wxss'] = setCssToHead([".",[1],"live-room{-webkit-flex:1;flex:1;height:auto;margin-bottom:12px;background-color:#fff;border-radius:10px}\n.",[1],"live-room,.",[1],"live-room-top{width:45vw;overflow:hidden}\n.",[1],"live-room-top{position:relative;height:45vw;border-radius:10px 10px 0 0}\n.",[1],"live-room-top .",[1],"cover-img{width:100%;height:100%}\n.",[1],"live-room-top .",[1],"view-number{position:absolute;top:6px;left:6px;height:15px;background-color:rgba(0,0,0,.3);border-radius:9px}\n.",[1],"live-room-top .",[1],"view-number .",[1],"view-number-icon_live,.",[1],"live-room-top .",[1],"view-number .",[1],"view-number-icon_replay{position:relative;display:inline-block;vertical-align:top;width:26px;height:15px;border-radius:9px}\n.",[1],"live-room-top .",[1],"view-number .",[1],"view-number-icon_live{background:linear-gradient(180deg,#ff6047,#f70024)}\n.",[1],"live-room-top .",[1],"view-number .",[1],"view-number-icon_replay{background:linear-gradient(#9671ff,#4f29b9);font-size:10px;color:#fff;text-align:center;line-height:15px}\n.",[1],"live-room-top .",[1],"view-number .",[1],"view-number-icon_live .",[1],"view-number-icon-img{position:absolute;top:50%;left:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:12px;height:12px;background-image:url(https://privatedomain.storage.jd.com/prod/miniprogram/anim/livingCard_45bf81e0.png);background-size:cover}\n.",[1],"live-room-top .",[1],"view-number .",[1],"view-number-info{display:inline-block;vertical-align:top;font-family:Helvetica;font-size:10px;color:#fff;line-height:15px;margin:0 4px 0 2px}\n.",[1],"live-room-bottom{box-sizing:border-box;position:relative;width:45vw;height:auto;padding:30px 12px 12px}\n.",[1],"live-room-bottom .",[1],"portrait{position:absolute;top:-24px;left:12px;width:47px;height:47px;border-radius:50%;overflow:hidden;background-color:#fff;border:1px solid #f2f2f2}\n.",[1],"live-room-bottom .",[1],"portrait .",[1],"portrait-img{position:absolute;top:50%;left:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:48px;height:48px;border-radius:50%}\n.",[1],"live-room-bottom .",[1],"author-name{display:-webkit-flex;display:flex;height:14px;margin-bottom:6px;line-height:14px;font-size:14px;font-weight:700;color:#262626;-webkit-align-items:center;align-items:center}\n.",[1],"live-room-bottom .",[1],"author-name .",[1],"author-name-text{min-width:",[0,10],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"live-room-bottom .",[1],"author-name .",[1],"author-type{-webkit-flex:0 0 auto;flex:0 0 auto;height:13px;text-align:center;background:none 50%/contain no-repeat}\n.",[1],"live-room-bottom .",[1],"author-name .",[1],"author-type-1{width:52px;background-image:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/account-extra-tag/account-extra-tag-1_f3eb16c5.png)}\n.",[1],"live-room-bottom .",[1],"author-name .",[1],"author-type-2{width:52px;background-image:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/account-extra-tag/account-extra-tag-2_7a98692c.png)}\n.",[1],"live-room-bottom .",[1],"author-name .",[1],"author-type-3{width:52px;background-image:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/account-extra-tag/account-extra-tag-3_88a387f5.png)}\n.",[1],"live-room-bottom .",[1],"author-name .",[1],"author-type-4{width:43px;background-image:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/account-extra-tag/account-extra-tag-4_58988c11.png)}\n.",[1],"live-room-bottom .",[1],"author-name .",[1],"author-type-5{width:52px;background-image:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/account-extra-tag/account-extra-tag-5_d8cae9b6.png)}\n.",[1],"live-room-bottom .",[1],"author-name .",[1],"author-type-6{width:52px;background-image:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/account-extra-tag/account-extra-tag-6_0e54f41e.png)}\n.",[1],"live-room-bottom .",[1],"author-name .",[1],"author-type-7{width:24px;background-image:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/account-extra-tag/account-extra-tag-7_f1d6c50a.png)}\n.",[1],"live-room-bottom .",[1],"author-name .",[1],"author-type .",[1],"author-type-image{width:52px;height:13px}\n.",[1],"live-room-bottom .",[1],"room-title{height:12px;margin-bottom:12px;line-height:12px;font-size:12px;color:#8c8c8c;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"exclusive-coupon{margin-bottom:12px;height:",[0,26],"}\n.",[1],"exclusive-coupon .",[1],"exclusive-coupon-text{display:inline-block;vertical-align:top;padding:0 ",[0,4],";height:",[0,26],";line-height:",[0,26],";font-size:",[0,18],";color:#ff3a3a;background:url(https://img11.360buyimg.com/imagetools/jfs/t1/153271/36/15721/191/6007ff18E563d12b0/6bf912012de2c8d9.png) 50%/auto ",[0,26]," repeat-x}\n.",[1],"exclusive-coupon_received .",[1],"exclusive-coupon-text{background:#ffefef!important}\n.",[1],"exclusive-coupon:before{background:url(https://img14.360buyimg.com/imagetools/jfs/t1/163226/30/4732/1195/60138152Ef0263031/3e892e9f82a15af3.png) 50%/cover no-repeat}\n.",[1],"exclusive-coupon:after,.",[1],"exclusive-coupon:before{display:inline-block;vertical-align:top;content:\x22\x22;width:",[0,8],";height:",[0,26],"}\n.",[1],"exclusive-coupon:after{background:url(https://img11.360buyimg.com/imagetools/jfs/t1/166022/15/3242/654/6007ff18Edbab46d5/0cbc6876968cbc9c.png) 50%/cover no-repeat}\n.",[1],"live-room-bottom .",[1],"sku{box-sizing:border-box;height:59px;padding:6px;background:hsla(0,0%,94.9%,.6);border-radius:6px;display:-webkit-flex;display:flex}\n.",[1],"live-room-bottom .",[1],"sku .",[1],"sku-cover-img{-webkit-flex:0 0 auto;flex:0 0 auto;width:47px;height:47px;background-color:#fff;border-radius:6px}\n.",[1],"live-room-bottom .",[1],"sku .",[1],"sku-detail{-webkit-flex:1;flex:1;width:80px;margin-left:6px;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:flex-start;align-items:flex-start;-webkit-justify-content:space-between;justify-content:space-between;height:100%}\n.",[1],"live-room-bottom .",[1],"sku .",[1],"sku-detail .",[1],"sku-title{width:100%;margin-bottom:1px;font-size:11px;color:#262626;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"live-room-bottom .",[1],"sku .",[1],"sku-detail .",[1],"sku-price{width:100%;height:16px;margin-bottom:3px;line-height:16px;font-size:12px;color:#ff3a3a;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:JDZH-Regular,Helvetica,Arial,sans-serif}\n.",[1],"live-room-bottom .",[1],"sku .",[1],"sku-detail .",[1],"sku-price .",[1],"sku-price_big{font-size:16px}\n.",[1],"live-room-bottom .",[1],"sku .",[1],"sku-detail .",[1],"sku-historyLowestTag{box-sizing:border-box;max-width:100%;padding:2px;height:13px;line-height:9px;text-align:center;font-size:9px;color:#ff3a3a;background:#ffebeb;border-radius:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n",],undefined,{path:"./pages/jd_live/components/search/liveRoomCard/index.wxss"});
}$gwx83_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_38 || [];
function gz$gwx83_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTap'])
Z([3,'sku-card'])
Z([3,'sku-card-top'])
Z([3,'cover-img'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'entity']],[3,'squareIndexImage']])
Z([3,'288'])
Z([3,'view-number'])
Z([3,'view-number-icon_live'])
Z([3,'看讲解'])
Z([3,'view-number-info'])
Z([a,[[12],[[6],[[7],[3,'format']],[3,'numberWithW']],[[5],[[6],[[7],[3,'entity']],[3,'pv']]]],[3,'观看']])
Z([3,'sku-card-bottom'])
Z([3,'sku-title'])
Z([[2,'==='],[[6],[[7],[3,'entity']],[3,'isSelf']],[1,1]])
Z([3,'self-icon'])
Z([3,'自营'])
Z([3,'sku-title-text'])
Z([a,[[6],[[7],[3,'entity']],[3,'title']]])
Z([3,'sku-price'])
Z([[12],[[6],[[7],[3,'format']],[3,'isPrice']],[[5],[[6],[[7],[3,'entity']],[3,'price']]]])
Z([3,'￥'])
Z([3,'sku-price_big'])
Z([a,[[12],[[6],[[7],[3,'format']],[3,'getInteger']],[[5],[[6],[[7],[3,'entity']],[3,'price']]]]])
Z([[2,'!=='],[[12],[[6],[[7],[3,'format']],[3,'getDecimal']],[[5],[[6],[[7],[3,'entity']],[3,'price']]]],[1,'00']])
Z([a,[3,'.'],[[12],[[6],[[7],[3,'format']],[3,'getDecimal']],[[5],[[6],[[7],[3,'entity']],[3,'price']]]]])
Z([a,[[6],[[7],[3,'entity']],[3,'price']]])
Z([[6],[[7],[3,'entity']],[3,'historyLowestTag']])
Z([3,'history-lowest-tag'])
Z([a,[[6],[[7],[3,'entity']],[3,'historyLowestTag']]])
Z([[6],[[7],[3,'entity']],[3,'coupon']])
Z([3,'exclusive-coupon'])
Z([3,'exclusive-coupon-text'])
Z([a,[[6],[[6],[[7],[3,'entity']],[3,'coupon']],[3,'content']]])
Z([3,'sku-author'])
Z([3,'sku-author-portrait'])
Z([3,'sku-author-portrait-img'])
Z(z[4])
Z([[6],[[7],[3,'entity']],[3,'authorPic']])
Z([3,'34'])
Z([3,'sku-author-name'])
Z([a,[[6],[[7],[3,'entity']],[3,'authorName']]])
Z([a,[3,'sku-author-type author-type-'],[[6],[[7],[3,'entity']],[3,'tagType']]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_38=true;
var x=['./pages/jd_live/components/search/skuCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_38_1()
var oPW=_mz(z,'view',['catch:tap',0,'class',1],[],e,s,gg)
var lQW=_n('view')
_rz(z,lQW,'class',2,e,s,gg)
var aRW=_mz(z,'jfs-image',['lazyLoad',-1,'class',3,'mode',1,'src',2,'width',3],[],e,s,gg)
_(lQW,aRW)
var tSW=_n('view')
_rz(z,tSW,'class',7,e,s,gg)
var eTW=_n('view')
_rz(z,eTW,'class',8,e,s,gg)
var bUW=_oz(z,9,e,s,gg)
_(eTW,bUW)
_(tSW,eTW)
var oVW=_n('view')
_rz(z,oVW,'class',10,e,s,gg)
var xWW=_oz(z,11,e,s,gg)
_(oVW,xWW)
_(tSW,oVW)
_(lQW,tSW)
_(oPW,lQW)
var oXW=_n('view')
_rz(z,oXW,'class',12,e,s,gg)
var cZW=_n('view')
_rz(z,cZW,'class',13,e,s,gg)
var h1W=_v()
_(cZW,h1W)
if(_oz(z,14,e,s,gg)){h1W.wxVkey=1
var o2W=_n('view')
_rz(z,o2W,'class',15,e,s,gg)
var c3W=_oz(z,16,e,s,gg)
_(o2W,c3W)
_(h1W,o2W)
}
var o4W=_n('text')
_rz(z,o4W,'class',17,e,s,gg)
var l5W=_oz(z,18,e,s,gg)
_(o4W,l5W)
_(cZW,o4W)
h1W.wxXCkey=1
_(oXW,cZW)
var a6W=_n('view')
_rz(z,a6W,'class',19,e,s,gg)
var t7W=_v()
_(a6W,t7W)
if(_oz(z,20,e,s,gg)){t7W.wxVkey=1
var o0W=_n('text')
var xAX=_oz(z,21,e,s,gg)
_(o0W,xAX)
_(t7W,o0W)
var oBX=_n('b')
_rz(z,oBX,'class',22,e,s,gg)
var fCX=_oz(z,23,e,s,gg)
_(oBX,fCX)
_(t7W,oBX)
var b9W=_v()
_(t7W,b9W)
if(_oz(z,24,e,s,gg)){b9W.wxVkey=1
var cDX=_n('text')
var hEX=_oz(z,25,e,s,gg)
_(cDX,hEX)
_(b9W,cDX)
}
b9W.wxXCkey=1
}
else{t7W.wxVkey=2
var oFX=_n('text')
var cGX=_oz(z,26,e,s,gg)
_(oFX,cGX)
_(t7W,oFX)
}
var e8W=_v()
_(a6W,e8W)
if(_oz(z,27,e,s,gg)){e8W.wxVkey=1
var oHX=_n('view')
_rz(z,oHX,'class',28,e,s,gg)
var lIX=_oz(z,29,e,s,gg)
_(oHX,lIX)
_(e8W,oHX)
}
t7W.wxXCkey=1
e8W.wxXCkey=1
_(oXW,a6W)
var fYW=_v()
_(oXW,fYW)
if(_oz(z,30,e,s,gg)){fYW.wxVkey=1
var aJX=_n('view')
_rz(z,aJX,'class',31,e,s,gg)
var tKX=_n('view')
_rz(z,tKX,'class',32,e,s,gg)
var eLX=_oz(z,33,e,s,gg)
_(tKX,eLX)
_(aJX,tKX)
_(fYW,aJX)
}
var bMX=_n('view')
_rz(z,bMX,'class',34,e,s,gg)
var oNX=_n('view')
_rz(z,oNX,'class',35,e,s,gg)
var xOX=_mz(z,'jfs-image',['lazyLoad',-1,'class',36,'mode',1,'src',2,'width',3],[],e,s,gg)
_(oNX,xOX)
_(bMX,oNX)
var oPX=_n('view')
_rz(z,oPX,'class',40,e,s,gg)
var fQX=_oz(z,41,e,s,gg)
_(oPX,fQX)
_(bMX,oPX)
var cRX=_n('view')
_rz(z,cRX,'class',42,e,s,gg)
_(bMX,cRX)
_(oXW,bMX)
fYW.wxXCkey=1
_(oPW,oXW)
_(r,oPW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/search/skuCard/index.wxml'] = [$gwx83_XC_38, './pages/jd_live/components/search/skuCard/index.wxml'];else __wxAppCode__['pages/jd_live/components/search/skuCard/index.wxml'] = $gwx83_XC_38( './pages/jd_live/components/search/skuCard/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/search/skuCard/index.wxss'] = setCssToHead([".",[1],"sku-card{height:auto;-webkit-flex:1;flex:1;margin-bottom:12px;background-color:#fff;border-radius:10px}\n.",[1],"sku-card,.",[1],"sku-card-top{width:45vw;overflow:hidden}\n.",[1],"sku-card-top{position:relative;height:45vw;border-radius:10px 10px 0 0}\n.",[1],"sku-card-top .",[1],"cover-img{width:100%;height:100%}\n.",[1],"sku-card-top .",[1],"view-number{position:absolute;top:6px;left:6px;height:15px;background-color:rgba(0,0,0,.3);border-radius:9px}\n.",[1],"sku-card-top .",[1],"view-number .",[1],"view-number-icon_live{position:relative;display:inline-block;vertical-align:top;width:35px;height:15px;border-radius:9px;font-size:9px;color:#fff;text-align:center;line-height:15px;background:linear-gradient(180deg,#ff6047,#f70024)}\n.",[1],"sku-card-top .",[1],"view-number .",[1],"view-number-info{display:inline-block;vertical-align:top;font-family:Helvetica;font-size:10px;color:#fff;line-height:15px;margin:0 4px 0 2px}\n.",[1],"sku-card-bottom{box-sizing:border-box;position:relative;width:45vw;height:auto;padding:12px}\n.",[1],"sku-card-bottom .",[1],"sku-title{font-size:14px;color:#262626;font-weight:700;margin-bottom:6px;text-overflow:-o-ellipsis-lastline;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical}\n.",[1],"sku-card-bottom .",[1],"sku-title .",[1],"self-icon{position:relative;display:inline-block;vertical-align:middle;margin-right:2px;width:22px;height:13px;text-align:center;line-height:13px;font-size:9px;color:#fff;background:linear-gradient(270deg,#fa5c0c,#ff3a3a);border-radius:2px;text-indent:0}\n.",[1],"sku-card-bottom .",[1],"sku-title .",[1],"sku-title-text{display:inline;vertical-align:top}\n.",[1],"sku-card-bottom .",[1],"sku-price{font-family:JDZH-Regular,Helvetica,Arial,sans-serif;font-size:14px;color:#ff3a3a;margin-bottom:6px}\n.",[1],"sku-card-bottom .",[1],"sku-price .",[1],"sku-price_big{font-size:20px}\n.",[1],"sku-card-bottom .",[1],"sku-price .",[1],"history-lowest-tag{display:inline-block;margin-left:",[0,12],";padding:0 ",[0,4],";max-width:",[0,156],";height:",[0,26],";line-height:",[0,26],";background:rgba(255,58,58,.1);border-radius:",[0,4],";font-size:",[0,20],";color:#ff3a3a;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}\n.",[1],"exclusive-coupon{margin:",[0,10]," 0 ",[0,16],";height:",[0,26],"}\n.",[1],"exclusive-coupon .",[1],"exclusive-coupon-text{display:inline-block;vertical-align:top;padding:0 ",[0,4],";height:",[0,26],";line-height:",[0,26],";font-size:",[0,18],";color:#ff3a3a;background:url(https://img11.360buyimg.com/imagetools/jfs/t1/153271/36/15721/191/6007ff18E563d12b0/6bf912012de2c8d9.png) 50%/auto ",[0,26]," repeat-x}\n.",[1],"exclusive-coupon_received .",[1],"exclusive-coupon-text{background:#ffefef!important}\n.",[1],"exclusive-coupon:before{width:",[0,66],";background:url(https://img13.360buyimg.com/imagetools/jfs/t1/171480/33/3544/3499/6007ff18E3db0fb90/48a2a25b63360217.png) 50%/cover no-repeat}\n.",[1],"exclusive-coupon:after,.",[1],"exclusive-coupon:before{display:inline-block;vertical-align:top;content:\x22\x22;height:",[0,26],"}\n.",[1],"exclusive-coupon:after{width:",[0,8],";background:url(https://img11.360buyimg.com/imagetools/jfs/t1/166022/15/3242/654/6007ff18Edbab46d5/0cbc6876968cbc9c.png) 50%/cover no-repeat}\n.",[1],"sku-card-bottom .",[1],"sku-author{height:20px;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center}\n.",[1],"sku-card-bottom .",[1],"sku-author .",[1],"sku-author-portrait{-webkit-flex:0 0 auto;flex:0 0 auto;width:20px;height:20px;margin-right:6px;border-radius:50%;overflow:hidden}\n.",[1],"sku-card-bottom .",[1],"sku-author .",[1],"sku-author-portrait .",[1],"sku-author-portrait-img{width:100%;height:100%}\n.",[1],"sku-card-bottom .",[1],"sku-author .",[1],"sku-author-name{height:20px;line-height:20px;font-size:12px;margin-right:2px;color:#8c8c8c;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"less-width{max-width:61px!important}\n.",[1],"sku-card-bottom .",[1],"sku-author .",[1],"sku-author-type{-webkit-flex:0 0 auto;flex:0 0 auto;height:13px;line-height:13px;font-size:9px;text-align:center;border-radius:14px;background:none 50%/contain no-repeat}\n.",[1],"sku-card-bottom .",[1],"sku-author .",[1],"author-type-1{width:52px;background-image:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/account-extra-tag/account-extra-tag-1_f3eb16c5.png)}\n.",[1],"sku-card-bottom .",[1],"sku-author .",[1],"author-type-2{width:52px;background-image:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/account-extra-tag/account-extra-tag-2_7a98692c.png)}\n.",[1],"sku-card-bottom .",[1],"sku-author .",[1],"author-type-3{width:52px;background-image:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/account-extra-tag/account-extra-tag-3_88a387f5.png)}\n.",[1],"sku-card-bottom .",[1],"sku-author .",[1],"author-type-4{width:43px;background-image:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/account-extra-tag/account-extra-tag-4_58988c11.png)}\n.",[1],"sku-card-bottom .",[1],"sku-author .",[1],"author-type-5{width:52px;background-image:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/account-extra-tag/account-extra-tag-5_d8cae9b6.png)}\n.",[1],"sku-card-bottom .",[1],"sku-author .",[1],"author-type-6{width:52px;background-image:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/account-extra-tag/account-extra-tag-6_0e54f41e.png)}\n.",[1],"sku-card-bottom .",[1],"sku-author .",[1],"author-type-7{width:24px;background-image:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/account-extra-tag/account-extra-tag-7_f1d6c50a.png)}\n.",[1],"sku-card-bottom .",[1],"sku-author .",[1],"sku-author-type .",[1],"sku-author-type-image{width:52px;height:13px}\n",],undefined,{path:"./pages/jd_live/components/search/skuCard/index.wxss"});
}$gwx83_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_39 || [];
function gz$gwx83_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'activityList']],[3,'length']],[1,0]])
Z([3,'activity-list'])
Z([3,'index'])
Z([3,'activity'])
Z([[7],[3,'activityList']])
Z(z[3])
Z([[2,'=='],[[6],[[7],[3,'activity']],[3,'type']],[1,2]])
Z([3,'goProductDetail'])
Z([3,'advert-pic'])
Z([[7],[3,'activity']])
Z([3,'image'])
Z([[6],[[7],[3,'activity']],[3,'img']])
Z([[2,'=='],[[6],[[7],[3,'activity']],[3,'type']],[1,3]])
Z([3,'goShopDetail'])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z([[2,'=='],[[6],[[7],[3,'activity']],[3,'type']],[1,5]])
Z([3,'goDetail'])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'activity']],[3,'type']],[1,4]],[[2,'=='],[[6],[[7],[3,'activity']],[3,'type']],[1,15]]],[[2,'=='],[[6],[[7],[3,'activity']],[3,'type']],[1,16]]],[[2,'=='],[[6],[[7],[3,'activity']],[3,'type']],[1,17]]])
Z([3,'throttleGetCoupon'])
Z([a,[3,'coupon-banner '],[[2,'&&'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'activity']],[3,'received']],[1,1]],[[2,'=='],[[6],[[7],[3,'activity']],[3,'status']],[1,0]]],[1,'active']]])
Z(z[9])
Z([3,'coupon-info'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'activity']],[3,'type']],[1,16]],[[2,'==='],[[6],[[7],[3,'activity']],[3,'type']],[1,17]]])
Z([a,[3,'exclusive-coupon-tag '],[[2,'&&'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'activity']],[3,'received']],[1,1]],[[2,'=='],[[6],[[7],[3,'activity']],[3,'status']],[1,0]]],[1,'received-tag']]])
Z([3,'直播专享'])
Z([3,'coupon-discount'])
Z([a,[[6],[[7],[3,'activity']],[3,'discountContent']]])
Z([3,'coupon-quota'])
Z([a,[[6],[[7],[3,'activity']],[3,'quotaContent']]])
Z([3,'coupon-btn'])
Z([a,[3,'\n        '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'activity']],[3,'received']],[1,1]],[1,'已领取'],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'activity']],[3,'status']],[1,0]],[1,'已领完'],[1,'领 取']]],[3,'\n      ']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_39=true;
var x=['./pages/jd_live/components/shopBag/activity/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_39_1()
var oTX=_v()
_(r,oTX)
if(_oz(z,0,e,s,gg)){oTX.wxVkey=1
var cUX=_mz(z,'scroll-view',['enableFlex',-1,'scrollX',-1,'class',1],[],e,s,gg)
var oVX=_v()
_(cUX,oVX)
var lWX=function(tYX,aXX,eZX,gg){
var o2X=_n('view')
_rz(z,o2X,'class',5,tYX,aXX,gg)
var x3X=_v()
_(o2X,x3X)
if(_oz(z,6,tYX,aXX,gg)){x3X.wxVkey=1
var h7X=_mz(z,'view',['bindtap',7,'class',1,'data-activity',2],[],tYX,aXX,gg)
var o8X=_mz(z,'image',['class',10,'src',1],[],tYX,aXX,gg)
_(h7X,o8X)
_(x3X,h7X)
}
var o4X=_v()
_(o2X,o4X)
if(_oz(z,12,tYX,aXX,gg)){o4X.wxVkey=1
var c9X=_mz(z,'view',['bindtap',13,'class',1,'data-activity',2],[],tYX,aXX,gg)
var o0X=_mz(z,'image',['class',16,'src',1],[],tYX,aXX,gg)
_(c9X,o0X)
_(o4X,c9X)
}
var f5X=_v()
_(o2X,f5X)
if(_oz(z,18,tYX,aXX,gg)){f5X.wxVkey=1
var lAY=_mz(z,'view',['bindtap',19,'class',1,'data-activity',2],[],tYX,aXX,gg)
var aBY=_mz(z,'image',['class',22,'src',1],[],tYX,aXX,gg)
_(lAY,aBY)
_(f5X,lAY)
}
var c6X=_v()
_(o2X,c6X)
if(_oz(z,24,tYX,aXX,gg)){c6X.wxVkey=1
var tCY=_mz(z,'view',['bindtap',25,'class',1,'data-activity',2],[],tYX,aXX,gg)
var eDY=_n('view')
_rz(z,eDY,'class',28,tYX,aXX,gg)
var bEY=_v()
_(eDY,bEY)
if(_oz(z,29,tYX,aXX,gg)){bEY.wxVkey=1
var oFY=_n('view')
_rz(z,oFY,'class',30,tYX,aXX,gg)
var xGY=_oz(z,31,tYX,aXX,gg)
_(oFY,xGY)
_(bEY,oFY)
}
var oHY=_n('view')
_rz(z,oHY,'class',32,tYX,aXX,gg)
var fIY=_oz(z,33,tYX,aXX,gg)
_(oHY,fIY)
_(eDY,oHY)
var cJY=_n('view')
_rz(z,cJY,'class',34,tYX,aXX,gg)
var hKY=_oz(z,35,tYX,aXX,gg)
_(cJY,hKY)
_(eDY,cJY)
bEY.wxXCkey=1
_(tCY,eDY)
var oLY=_n('view')
_rz(z,oLY,'class',36,tYX,aXX,gg)
var cMY=_oz(z,37,tYX,aXX,gg)
_(oLY,cMY)
_(tCY,oLY)
_(c6X,tCY)
}
x3X.wxXCkey=1
o4X.wxXCkey=1
f5X.wxXCkey=1
c6X.wxXCkey=1
_(eZX,o2X)
return eZX
}
oVX.wxXCkey=2
_2z(z,4,lWX,e,s,gg,oVX,'activity','index','')
_(oTX,cUX)
}
oTX.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/shopBag/activity/index.wxml'] = [$gwx83_XC_39, './pages/jd_live/components/shopBag/activity/index.wxml'];else __wxAppCode__['pages/jd_live/components/shopBag/activity/index.wxml'] = $gwx83_XC_39( './pages/jd_live/components/shopBag/activity/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/shopBag/activity/index.wxss'] = setCssToHead([".",[1],"activity-list{display:-webkit-flex;display:flex;padding:12px 0;box-sizing:border-box;width:calc(100vw - 24px);margin:0 12px;height:83px;background:linear-gradient(180deg,hsla(0,0%,94.9%,.5),#fff);border-radius:10px;overflow:hidden}\n.",[1],"activity-list .",[1],"activity:first-child{margin-left:12px}\n.",[1],"activity-list .",[1],"activity:last-child{width:114px;padding-right:12px}\n.",[1],"activity{position:relative;height:58px;margin-left:6px;font-size:12px;display:-webkit-flex;display:flex;width:102px}\n.",[1],"activity:first-child{margin-left:0}\n.",[1],"activity .",[1],"coupon-item,.",[1],"activity .",[1],"image{width:100%;height:100%}\n.",[1],"activity .",[1],"image{border-radius:4px}\n.",[1],"activity .",[1],"coupon-banner{display:block;width:102px;height:100%;background:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/coupon_1766ef6b.png) no-repeat;background-size:100% 100%;border-radius:4px;display:-webkit-flex;display:flex}\n.",[1],"activity .",[1],"coupon-banner .",[1],"coupon-info{width:79px;height:100%;padding-top:15px;box-sizing:border-box;position:relative}\n.",[1],"activity .",[1],"coupon-banner .",[1],"coupon-info .",[1],"exclusive-coupon-tag{position:absolute;left:0;top:0;width:40px;height:13px;background-color:#ff3a3a;border-radius:4px 0 4px 0;color:#fff;font-size:9px;line-height:13px;text-align:center}\n.",[1],"activity .",[1],"coupon-banner .",[1],"coupon-info .",[1],"exclusive-coupon-tag.",[1],"received-tag{background-color:#8c8c8c}\n.",[1],"activity .",[1],"coupon-banner .",[1],"coupon-btn{width:23px;font-size:11px;color:#ff3a3a;-webkit-writing-mode:vertical-lr;writing-mode:vertical-lr;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"coupon-discount{font-size:16px;line-height:16px}\n.",[1],"activity .",[1],"coupon-quota,.",[1],"coupon-discount{width:100%;font-family:JDZH-Regular;color:#ff3a3a;text-align:center}\n.",[1],"activity .",[1],"coupon-quota{font-size:11px;line-height:11px;margin-top:4px}\n.",[1],"activity .",[1],"coupon-banner.",[1],"active{background:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/receivedCoupon_47257c90.png) no-repeat;background-size:100% 100%}\n.",[1],"activity .",[1],"active .",[1],"coupon-discount{color:#8c8c8c}\n.",[1],"activity .",[1],"active .",[1],"coupon-quota{width:100%;color:#8c8c8c}\n.",[1],"activity .",[1],"active .",[1],"coupon-btn{color:#8c8c8c}\n.",[1],"activity .",[1],"advert-pic{width:102px;height:58px}\n",],undefined,{path:"./pages/jd_live/components/shopBag/activity/index.wxss"});
}$gwx83_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_40 || [];
function gz$gwx83_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'showShopBag'])
Z([3,'shop-bag-icon'])
Z([[2,'<'],[[7],[3,'num']],[1,999]])
Z([3,'product-num'])
Z([a,[[7],[3,'num']]])
Z([3,'shop-bag'])
Z([3,'aspectFill'])
Z([3,'https://img12.360buyimg.com/imagetools/jfs/t1/224039/31/37473/4319/656bf81cF1c0d4a11/dc6134dfce7fda22.png'])
Z([a,[3,'product-dialog '],[[2,'&&'],[[7],[3,'show']],[1,'show']],[3,' ']])
Z([[7],[3,'show']])
Z([3,'hideShopBag'])
Z([3,'drop'])
Z([3,'product-container'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showLoading']]],[[2,'=='],[[6],[[7],[3,'skuList']],[3,'length']],[1,0]]])
Z([3,'emptyPage'])
Z([3,'emptyText'])
Z([3,'主播还未上传宝贝哟~'])
Z([3,'shop-bag-header'])
Z([3,'product-tab'])
Z([3,'tab-name'])
Z([3,' 商品 '])
Z([[7],[3,'batchSetRecycleData']])
Z([3,'onAbort'])
Z([3,'onPulling'])
Z([3,'onRefresh'])
Z([3,'onScrollToLower'])
Z([3,'product-inner'])
Z([[7],[3,'recycleHeight']])
Z([a,[3,'shopBag-'],[[7],[3,'liveId']]])
Z([3,'black'])
Z([3,'true'])
Z([[7],[3,'refresherTriggered']])
Z([[2,'?:'],[[7],[3,'scrollToTop']],[1,0],[1,undefined]])
Z([[7],[3,'recycleList']])
Z([3,'skuId'])
Z([3,'askExplain'])
Z([3,'expoProduct'])
Z([3,'goExplain'])
Z([[6],[[7],[3,'item']],[3,'__index__']])
Z([[7],[3,'item']])
Z([[7],[3,'live']])
Z(z[38])
Z(z[39])
Z([[7],[3,'pullFlow']])
Z([[2,'||'],[[7],[3,'showLoading']],[[2,'&&'],[[7],[3,'showFinish']],[[2,'>'],[[6],[[7],[3,'skuList']],[3,'length']],[1,0]]]])
Z([3,'loading-text'])
Z([3,'after'])
Z([[7],[3,'showLoading']])
Z([3,'加载中...'])
Z([[7],[3,'showFinish']])
Z([3,'no-more'])
Z([3,'no-more-image'])
Z(z[6])
Z([3,'https://storage.360buyimg.com/privatedomain/prod/mini-live/img/noMoreeJoy.png'])
Z([3,'没有更多啦~'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_40=true;
var x=['./pages/jd_live/components/shopBag/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_40_1()
var lOY=_n('view')
var aPY=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var tQY=_v()
_(aPY,tQY)
if(_oz(z,2,e,s,gg)){tQY.wxVkey=1
var eRY=_n('span')
_rz(z,eRY,'class',3,e,s,gg)
var bSY=_oz(z,4,e,s,gg)
_(eRY,bSY)
_(tQY,eRY)
}
var oTY=_mz(z,'image',['class',5,'mode',1,'src',2],[],e,s,gg)
_(aPY,oTY)
tQY.wxXCkey=1
_(lOY,aPY)
var xUY=_n('view')
_rz(z,xUY,'class',8,e,s,gg)
var oVY=_v()
_(xUY,oVY)
if(_oz(z,9,e,s,gg)){oVY.wxVkey=1
var fWY=_mz(z,'view',['catchtouchmove',-1,'bind:tap',10,'class',1],[],e,s,gg)
_(oVY,fWY)
}
var cXY=_n('view')
_rz(z,cXY,'class',12,e,s,gg)
var hYY=_v()
_(cXY,hYY)
if(_oz(z,13,e,s,gg)){hYY.wxVkey=1
var oZY=_n('view')
_rz(z,oZY,'class',14,e,s,gg)
var c1Y=_n('span')
_rz(z,c1Y,'class',15,e,s,gg)
var o2Y=_oz(z,16,e,s,gg)
_(c1Y,o2Y)
_(oZY,c1Y)
_(hYY,oZY)
}
var l3Y=_n('view')
_rz(z,l3Y,'class',17,e,s,gg)
var a4Y=_n('view')
_rz(z,a4Y,'class',18,e,s,gg)
var t5Y=_n('view')
_rz(z,t5Y,'class',19,e,s,gg)
var e6Y=_oz(z,20,e,s,gg)
_(t5Y,e6Y)
_(a4Y,t5Y)
_(l3Y,a4Y)
_(cXY,l3Y)
var b7Y=_mz(z,'recycle-view',['catchtouchmove',-1,'scrollY',-1,'batch',21,'bind:refresherabort',1,'bind:refresherpulling',2,'bind:refresherrefresh',3,'bind:scrolltolower',4,'class',5,'height',6,'id',7,'refresherDefaultStyle',8,'refresherEnabled',9,'refresherTriggered',10,'scrollTop',11],[],e,s,gg)
var x9Y=_v()
_(b7Y,x9Y)
var o0Y=function(cBZ,fAZ,hCZ,gg){
var cEZ=_n('recycle-item')
var oFZ=_mz(z,'product',['bind:askexplain',35,'bind:exposure',1,'bind:goexplain',2,'data-position',3,'data-product',4,'live',5,'position',6,'product',7,'pullFlow',8],[],cBZ,fAZ,gg)
_(cEZ,oFZ)
_(hCZ,cEZ)
return hCZ
}
x9Y.wxXCkey=4
_2z(z,33,o0Y,e,s,gg,x9Y,'item','index','skuId')
var o8Y=_v()
_(b7Y,o8Y)
if(_oz(z,44,e,s,gg)){o8Y.wxVkey=1
var lGZ=_mz(z,'view',['class',45,'slot',1],[],e,s,gg)
var aHZ=_v()
_(lGZ,aHZ)
if(_oz(z,47,e,s,gg)){aHZ.wxVkey=1
var tIZ=_n('text')
var eJZ=_oz(z,48,e,s,gg)
_(tIZ,eJZ)
_(aHZ,tIZ)
}
else if(_oz(z,49,e,s,gg)){aHZ.wxVkey=2
var bKZ=_n('view')
_rz(z,bKZ,'class',50,e,s,gg)
var oLZ=_mz(z,'image',['class',51,'mode',1,'src',2],[],e,s,gg)
_(bKZ,oLZ)
var xMZ=_n('text')
var oNZ=_oz(z,54,e,s,gg)
_(xMZ,oNZ)
_(bKZ,xMZ)
_(aHZ,bKZ)
}
aHZ.wxXCkey=1
_(o8Y,lGZ)
}
o8Y.wxXCkey=1
_(cXY,b7Y)
hYY.wxXCkey=1
_(xUY,cXY)
oVY.wxXCkey=1
_(lOY,xUY)
_(r,lOY)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/shopBag/index.wxml'] = [$gwx83_XC_40, './pages/jd_live/components/shopBag/index.wxml'];else __wxAppCode__['pages/jd_live/components/shopBag/index.wxml'] = $gwx83_XC_40( './pages/jd_live/components/shopBag/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/shopBag/index.wxss'] = setCssToHead([".",[1],"drop{height:100%;z-index:1}\n.",[1],"drop,.",[1],"product-container{position:absolute;width:100%}\n.",[1],"product-container{z-index:12;top:211px;bottom:0;background:#f6f6f6;border-radius:14px 14px 0 0;overflow:hidden}\n.",[1],"product-dialog.",[1],"show{top:0}\n.",[1],"product-container .",[1],"product-inner{position:absolute;top:36px;right:0;bottom:0;left:0}\n.",[1],"product-dialog{position:fixed;top:100vh;right:0;bottom:0;left:0;z-index:13;overflow:hidden;-webkit-transition:top .3s;transition:top .3s}\n.",[1],"product-dialog .",[1],"emptyPage{width:208px;height:110px;left:50%;top:50%;background:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/emptydog.png) no-repeat;background-size:100% 100%;position:absolute;margin-left:-104px;margin-top:-80px}\n.",[1],"product-dialog .",[1],"emptyPage .",[1],"emptyText{display:block;padding-top:125px;font-size:13px;color:#999;text-align:center}\n.",[1],"product-list{bottom:0}\n.",[1],"shop-bag-icon{position:relative;display:-webkit-flex;display:flex}\n.",[1],"shop-bag{width:36px;height:36px}\n.",[1],"product-num{position:absolute;bottom:4px;left:0;right:0;padding:0 5px;margin-top:0;font-size:10px;line-height:12px;color:#fff;text-align:center;border-radius:16px;font-family:JDZH-Regular,Helvetica,Arial,sans-serif}\n.",[1],"shop-bag-header{width:100%;height:36px;background:linear-gradient(#f2f2f2,#f2f2f2),linear-gradient(#fff,#fff)}\n.",[1],"product-tab{width:73px;height:36px;line-height:36px;background-color:#fff;border-radius:14px 0 0 0;position:relative;text-align:center;display:inline-block}\n.",[1],"product-tab:before{content:\x22\x22;background:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/product-tab-right_7130f26e.png);background-size:contain;position:absolute;width:27px;height:36px;right:-27px}\n.",[1],"product-tab .",[1],"tab-name{font-size:14px;color:#8c8c8c;-webkit-transform:translateX(7px);transform:translateX(7px)}\n.",[1],"shop-cart-area{float:right;margin:11px 12px 0 0;font-size:0}\n.",[1],"shop-cart-area .",[1],"shop-cart-icon{width:12px;height:12px;-webkit-transform:translateY(1px);transform:translateY(1px)}\n.",[1],"shop-cart-area .",[1],"shop-cart-text{display:inline-block;height:14px;line-height:14px;font-size:14px;color:#8c8c8c;margin-left:6px}\n.",[1],"refresher{position:absolute;color:#fff;bottom:10px;font-size:12px}\n.",[1],"loading-text,.",[1],"refresher{text-align:center;width:100%}\n.",[1],"loading-text{min-height:40px;background-color:#fff;line-height:20px;font-size:14px;color:#ccc}\n.",[1],"no-more{height:92px}\n.",[1],"no-more-image{margin:0 auto 4px;display:block;width:80px;height:50px}\n",],undefined,{path:"./pages/jd_live/components/shopBag/index.wxss"});
}$gwx83_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_41 || [];
function gz$gwx83_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[1,'product-item-right']],[[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'blockInfo']],[3,'name']]]],[1,'disabled']]]])
Z([3,'product-item-info'])
Z([a,[3,'product-item-name title-line-'],[[6],[[7],[3,'product']],[3,'titleLines']]])
Z([[6],[[7],[3,'product']],[3,'businessTag']])
Z([3,'tag'])
Z([3,'heightFix'])
Z([[6],[[6],[[7],[3,'product']],[3,'businessTag']],[3,'businessUrl']])
Z([3,'product-title'])
Z([a,[[6],[[7],[3,'product']],[3,'title']]])
Z([3,'product-item-extra'])
Z([[6],[[7],[3,'product']],[3,'activity']])
Z([[10],[[6],[[7],[3,'product']],[3,'activity']]])
Z([3,'activity'])
Z([[6],[[7],[3,'product']],[3,'benefitTag']])
Z([[10],[[6],[[7],[3,'product']],[3,'benefitTag']]])
Z([3,'benefitTag'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'blockInfo']],[3,'name']]]])
Z([3,'block-sku-tips'])
Z([3,'block-sku-tips-text'])
Z([a,[3,'此渠道不支持购买'],[[6],[[7],[3,'blockInfo']],[3,'name']]])
Z([3,'product-bottom'])
Z([3,'product-price-area'])
Z([[7],[3,'showCountdown']])
Z([a,[3,'product-countdown title-type-'],[[7],[3,'countdownTitleType']]])
Z([3,'countdown-title'])
Z([3,'countdown-time'])
Z([a,[[12],[[6],[[7],[3,'format']],[3,'formatSecond']],[[5],[[7],[3,'countdown']]]]])
Z([[10],[[6],[[7],[3,'product']],[3,'priceContent']]])
Z([3,'price'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'product']],[3,'btnActionTag']],[[2,'=='],[[6],[[6],[[7],[3,'product']],[3,'btnActionTag']],[3,'buyBtn']],[1,1]]],[[2,'!'],[[6],[[7],[3,'blockInfo']],[3,'name']]]])
Z([[9],[[9],[[9],[[9],[[8],'buyBtn',[[6],[[7],[3,'product']],[3,'btnActionTag']]],[[8],'countdownTitleType',[[7],[3,'countdownTitleType']]]],[[8],'currentTime',[[7],[3,'currentTime']]]],[[8],'startTime',[[6],[[7],[3,'product']],[3,'startTime']]]],[[8],'endTime',[[6],[[7],[3,'product']],[3,'endTime']]]])
Z([3,'btn-area'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_41=true;
var x=['./pages/jd_live/components/shopBag/product/content/index.wxml','compTpl.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_41_1()
var cPZ=e_[x[0]].i
_ai(cPZ,x[1],e_,x[0],2,2)
var hQZ=_n('view')
_rz(z,hQZ,'class',0,e,s,gg)
var oRZ=_n('view')
_rz(z,oRZ,'class',1,e,s,gg)
var cSZ=_n('view')
_rz(z,cSZ,'class',2,e,s,gg)
var oTZ=_v()
_(cSZ,oTZ)
if(_oz(z,3,e,s,gg)){oTZ.wxVkey=1
var lUZ=_mz(z,'image',['class',4,'mode',1,'src',2],[],e,s,gg)
_(oTZ,lUZ)
}
var aVZ=_n('text')
_rz(z,aVZ,'class',7,e,s,gg)
var tWZ=_oz(z,8,e,s,gg)
_(aVZ,tWZ)
_(cSZ,aVZ)
oTZ.wxXCkey=1
_(oRZ,cSZ)
var eXZ=_n('view')
_rz(z,eXZ,'class',9,e,s,gg)
var bYZ=_v()
_(eXZ,bYZ)
if(_oz(z,10,e,s,gg)){bYZ.wxVkey=1
var o2Z=_v()
_(bYZ,o2Z)
var f3Z=_oz(z,12,e,s,gg)
var c4Z=_gd(x[0],f3Z,e_,d_)
if(c4Z){
var h5Z=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
o2Z.wxXCkey=3
c4Z(h5Z,h5Z,o2Z,gg)
gg.f=cur_globalf
}
else _w(f3Z,x[0],17,12)
}
var oZZ=_v()
_(eXZ,oZZ)
if(_oz(z,13,e,s,gg)){oZZ.wxVkey=1
var o6Z=_v()
_(oZZ,o6Z)
var c7Z=_oz(z,15,e,s,gg)
var o8Z=_gd(x[0],c7Z,e_,d_)
if(o8Z){
var l9Z=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
o6Z.wxXCkey=3
o8Z(l9Z,l9Z,o6Z,gg)
gg.f=cur_globalf
}
else _w(c7Z,x[0],22,12)
}
var x1Z=_v()
_(eXZ,x1Z)
if(_oz(z,16,e,s,gg)){x1Z.wxVkey=1
var a0Z=_n('view')
_rz(z,a0Z,'class',17,e,s,gg)
var tA1=_n('text')
_rz(z,tA1,'class',18,e,s,gg)
var eB1=_oz(z,19,e,s,gg)
_(tA1,eB1)
_(a0Z,tA1)
_(x1Z,a0Z)
}
bYZ.wxXCkey=1
oZZ.wxXCkey=1
x1Z.wxXCkey=1
_(oRZ,eXZ)
_(hQZ,oRZ)
var bC1=_n('view')
_rz(z,bC1,'class',20,e,s,gg)
var xE1=_n('view')
_rz(z,xE1,'class',21,e,s,gg)
var oF1=_v()
_(xE1,oF1)
if(_oz(z,22,e,s,gg)){oF1.wxVkey=1
var fG1=_n('view')
_rz(z,fG1,'class',23,e,s,gg)
var cH1=_n('view')
_rz(z,cH1,'class',24,e,s,gg)
_(fG1,cH1)
var hI1=_n('view')
_rz(z,hI1,'class',25,e,s,gg)
var oJ1=_n('text')
var cK1=_oz(z,26,e,s,gg)
_(oJ1,cK1)
_(hI1,oJ1)
_(fG1,hI1)
_(oF1,fG1)
}
var oL1=_v()
_(xE1,oL1)
var lM1=_oz(z,28,e,s,gg)
var aN1=_gd(x[0],lM1,e_,d_)
if(aN1){
var tO1=_1z(z,27,e,s,gg) || {}
var cur_globalf=gg.f
oL1.wxXCkey=3
aN1(tO1,tO1,oL1,gg)
gg.f=cur_globalf
}
else _w(lM1,x[0],38,55)
oF1.wxXCkey=1
_(bC1,xE1)
var oD1=_v()
_(bC1,oD1)
if(_oz(z,29,e,s,gg)){oD1.wxVkey=1
var eP1=_v()
_(oD1,eP1)
var bQ1=_oz(z,31,e,s,gg)
var oR1=_gd(x[0],bQ1,e_,d_)
if(oR1){
var xS1=_1z(z,30,e,s,gg) || {}
var cur_globalf=gg.f
eP1.wxXCkey=3
oR1(xS1,xS1,eP1,gg)
gg.f=cur_globalf
}
else _w(bQ1,x[0],41,10)
}
oD1.wxXCkey=1
_(hQZ,bC1)
_(r,hQZ)
cPZ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/shopBag/product/content/index.wxml'] = [$gwx83_XC_41, './pages/jd_live/components/shopBag/product/content/index.wxml'];else __wxAppCode__['pages/jd_live/components/shopBag/product/content/index.wxml'] = $gwx83_XC_41( './pages/jd_live/components/shopBag/product/content/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/shopBag/product/content/index.wxss'] = setCssToHead([".",[1],"product-item-right{box-sizing:border-box;position:relative;padding:3px 0;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:space-between;justify-content:space-between;-webkit-flex:1 0 0;flex:1 0 0}\n.",[1],"product-item-right,.",[1],"product-item-right .",[1],"product-item-info{display:-webkit-flex;display:flex;-webkit-align-items:flex-start;align-items:flex-start;-webkit-align-self:stretch;align-self:stretch}\n.",[1],"product-item-right .",[1],"product-item-info{-webkit-flex-direction:column;flex-direction:column;gap:8px}\n.",[1],"product-item-right .",[1],"product-item-extra{-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:flex-start;align-items:flex-start;gap:6px}\n.",[1],"product-item-right .",[1],"product-bottom,.",[1],"product-item-right .",[1],"product-item-extra{display:-webkit-flex;display:flex;-webkit-align-self:stretch;align-self:stretch}\n.",[1],"product-item-right .",[1],"product-bottom{-webkit-align-items:flex-end;align-items:flex-end;gap:17px}\n.",[1],"product-item-right .",[1],"product-bottom .",[1],"product-price-area{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:flex-start;align-items:flex-start;gap:2px}\n.",[1],"product-item-right .",[1],"product-bottom .",[1],"product-btn{-webkit-flex:0 0 auto;flex:0 0 auto;display:-webkit-flex;display:flex;height:28px;-webkit-justify-content:flex-end;justify-content:flex-end;-webkit-align-items:center;align-items:center}\n.",[1],"product-item-right .",[1],"tag{width:auto;height:14px;margin-right:4px;vertical-align:middle}\n.",[1],"product-item-right .",[1],"product-item-name{display:-webkit-box;overflow:hidden;font-size:14px;color:#222;word-break:break-all;-webkit-box-orient:vertical;line-height:18px}\n.",[1],"product-item-right .",[1],"product-item-name.",[1],"title-line-1{-webkit-line-clamp:1}\n.",[1],"product-item-right .",[1],"product-item-name.",[1],"title-line-2{-webkit-line-clamp:2}\n.",[1],"product-item-right .",[1],"activity{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;gap:4px;-webkit-align-self:stretch;align-self:stretch;color:#fa2c19;font-size:12px;font-style:normal;font-weight:400;line-height:12px}\n.",[1],"product-item-right .",[1],"activity .",[1],"activity-icon{width:12px;height:12px}\n.",[1],"product-item-right .",[1],"benefit-tags{display:-webkit-flex;display:flex;-webkit-align-items:flex-start;align-items:flex-start;gap:4px}\n.",[1],"product-item-right .",[1],"benefit-tags .",[1],"benefit-tag{padding:0 3px;color:#8c8c8c;font-size:10px;font-style:normal;font-weight:400;line-height:13px;border-radius:2px;border:.5px solid hsla(0,0%,54.9%,.25)}\n.",[1],"product-item-right .",[1],"benefit-tags .",[1],"benefit-tag.",[1],"self{color:#fa2c19;border-color:rgba(250,44,25,.25)}\n.",[1],"product-item-right .",[1],"benefit-rights .",[1],"coupon{position:relative;box-sizing:border-box;display:-webkit-flex;display:flex;padding-right:3px;-webkit-align-items:center;align-items:center;color:#fa2c19;font-size:10px;font-style:normal;font-weight:400;line-height:12px;height:14px}\n.",[1],"product-item-right .",[1],"benefit-rights .",[1],"coupon .",[1],"content,.",[1],"product-item-right .",[1],"benefit-rights .",[1],"coupon .",[1],"type-name{box-sizing:border-box;border:.33px solid rgba(250,44,25,.2)}\n.",[1],"product-item-right .",[1],"benefit-rights .",[1],"coupon .",[1],"type-name{padding:0 2px 0 3px;min-width:39px;height:14px;border-right-style:dashed;background-color:rgba(250,44,25,.1);text-align:center;border-radius:2px 0 0 2px}\n.",[1],"product-item-right .",[1],"benefit-rights .",[1],"coupon .",[1],"content{padding:0 4px 0 2px;border-left:none;border-radius:0 2px 2px 0}\n.",[1],"product-item-right .",[1],"benefit-rights .",[1],"coupon.",[1],"has-img .",[1],"type-name{font-size:0;border-right:none;background-color:transparent}\n.",[1],"product-item-right .",[1],"benefit-rights .",[1],"coupon.",[1],"has-img:before{content:\x22\\200b\x22;position:absolute;display:block;z-index:1;top:0;left:0;width:39px;height:14px;border-radius:2px 0 0 2px;background:0 14px/39px 78px no-repeat url(https://img12.360buyimg.com/imagetools/jfs/t1/227876/10/6607/5089/65712a19Fe2dc5fde/859aa87dab21c199.png)}\n.",[1],"product-item-right .",[1],"benefit-rights .",[1],"coupon.",[1],"live:before{background-position-y:0}\n.",[1],"product-item-right .",[1],"benefit-rights .",[1],"coupon.",[1],"flash:before{background-position-y:-16px}\n.",[1],"product-item-right .",[1],"benefit-rights .",[1],"coupon.",[1],"received:before{background-position-y:-32px}\n.",[1],"product-item-right .",[1],"benefit-rights .",[1],"coupon.",[1],"standby:before{background-position-y:-48px}\n.",[1],"product-item-right .",[1],"benefit-rights .",[1],"coupon.",[1],"out-sold .",[1],"content,.",[1],"product-item-right .",[1],"benefit-rights .",[1],"coupon.",[1],"out-sold .",[1],"type-name{color:#8c8c8c;border-color:hsla(0,0%,54.9%,.25)}\n.",[1],"product-item-right .",[1],"benefit-rights .",[1],"coupon.",[1],"out-sold:before{background-position-y:-64px}\n.",[1],"product-price-area .",[1],"product-countdown{display:-webkit-flex;display:flex;width:104px;height:16px;padding:3px 6px;-webkit-align-items:center;align-items:center;gap:4px;border-radius:16px;background:linear-gradient(90deg,rgba(253,9,72,.07),rgba(248,142,141,.01));transition:width .5s ease;overflow:hidden}\n.",[1],"product-price-area .",[1],"product-countdown .",[1],"countdown-title{width:29px;height:8px;-webkit-flex-shrink:0;flex-shrink:0;background:0 -28px/29px 28px no-repeat url(https://img10.360buyimg.com/imagetools/jfs/t1/228564/4/6523/1118/65712a19F779139ca/3973497f3156154e.png)}\n.",[1],"product-price-area .",[1],"product-countdown .",[1],"countdown-time{font-family:JDZH-Regular;font-size:10px;font-style:normal;font-weight:400;line-height:10px;color:#fb0e3e;transition:color .3s ease}\n.",[1],"product-price-area .",[1],"product-countdown.",[1],"title-type-0{padding:3px 0;width:0}\n.",[1],"product-price-area .",[1],"product-countdown.",[1],"title-type-1 .",[1],"countdown-title{background-position:0 0}\n.",[1],"product-price-area .",[1],"product-countdown.",[1],"title-type-2 .",[1],"countdown-title{background-position:0 -10px}\n.",[1],"product-price-area .",[1],"product-countdown.",[1],"title-type-3{width:48px;background:linear-gradient(90deg,rgba(0,0,0,.07),hsla(0,0%,100%,.01))}\n.",[1],"product-price-area .",[1],"product-countdown.",[1],"title-type-3 .",[1],"countdown-title{background-position:0 -20px}\n.",[1],"product-price-area .",[1],"product-countdown.",[1],"title-type-3 .",[1],"countdown-time{color:transparent}\n.",[1],"product-price-area .",[1],"product-price{gap:6px}\n.",[1],"product-price-area .",[1],"product-price,.",[1],"product-price-area .",[1],"product-price .",[1],"price-main{display:-webkit-flex;display:flex;height:20px;-webkit-align-items:baseline;align-items:baseline;-webkit-flex-wrap:wrap;flex-wrap:wrap;overflow:hidden}\n.",[1],"product-price-area .",[1],"product-price .",[1],"price-main{-webkit-flex-shrink:0;flex-shrink:0;gap:2px;color:#fa2c19;line-height:20px;max-width:100%}\n.",[1],"product-price-area .",[1],"product-price .",[1],"price{font-family:JDZH-Regular;font-size:20px;font-style:normal;font-weight:400}\n.",[1],"product-price-area .",[1],"product-price .",[1],"price .",[1],"decimal,.",[1],"product-price-area .",[1],"product-price .",[1],"price .",[1],"unit{font-size:14px}\n.",[1],"product-price-area .",[1],"product-price .",[1],"price-text{font-size:10px;font-weight:500}\n.",[1],"product-price-area .",[1],"product-price .",[1],"high-price{font-family:JDZH-Light;font-size:12px;font-style:normal;color:#8c8c8c}\n.",[1],"product-item-right .",[1],"product-btn{border-radius:6px;background:#fa2c19}\n.",[1],"product-item-right .",[1],"product-btn .",[1],"add-cart{box-sizing:border-box;display:-webkit-flex;display:flex;width:28px;height:28px;padding:7px;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;border-radius:6px 0 0 6px;background:#f6f6f6}\n.",[1],"product-item-right .",[1],"product-btn .",[1],"buy-product{display:-webkit-flex;display:flex;height:28px;padding:8px 12px;color:#f9f9f9;text-align:center;font-size:12px;font-style:normal;font-weight:500;line-height:28px}\n.",[1],"product-item-right .",[1],"product-btn .",[1],"buy-product.",[1],"disabled{background:hsla(0,0%,100%,.4)}\n.",[1],"block-sku-tips{margin-bottom:12px}\n.",[1],"block-sku-tips-text{display:inline-block;padding:3.5px 6px;background-color:#fffde9;border-radius:9px;line-height:10px;font-size:10px;color:#ff8c3e}\n.",[1],"block-sku-tips-text:before{display:block;float:left;content:\x22\x22;margin-right:2px;width:10px;height:10px;background:url(https://img13.360buyimg.com/imagetools/jfs/t1/169454/23/4656/1375/60126590Ecf00d074/26cdb7c01d8f50c0.png) 50%/contain no-repeat}\n",],undefined,{path:"./pages/jd_live/components/shopBag/product/content/index.wxss"});
}$gwx83_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_42 || [];
function gz$gwx83_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goProductDetail'])
Z(z[0])
Z([a,[3,'product-item '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'product']],[3,'explain']],[[2,'==='],[[6],[[6],[[7],[3,'product']],[3,'explain']],[3,'type']],[1,3]]],[1,'explaining'],[1,'']]])
Z([3,'product-item-left'])
Z([3,'product-item-img'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'product']],[3,'skuImg']])
Z([3,'238'])
Z([[2,'=='],[[6],[[6],[[7],[3,'product']],[3,'imgTag']],[3,'imgTagUiType']],[1,1]])
Z([3,'tag'])
Z([a,[3,'\n      '],[[6],[[6],[[7],[3,'product']],[3,'imgTag']],[3,'sort']],[3,'\n    ']])
Z([[2,'=='],[[6],[[6],[[7],[3,'product']],[3,'imgTag']],[3,'imgTagUiType']],[1,2]])
Z([3,'hot-tag'])
Z([[6],[[6],[[7],[3,'product']],[3,'imgTag']],[3,'evaluate']])
Z([3,'good-rate'])
Z([a,[[6],[[6],[[7],[3,'product']],[3,'imgTag']],[3,'evaluate']],[3,'%好评']])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'product']],[3,'skuType']],[1,25]],[[2,'!='],[[6],[[7],[3,'product']],[3,'skuStatus']],[1,0]]])
Z([a,[3,'sku-error status-'],[[6],[[7],[3,'product']],[3,'skuStatus']]])
Z([[7],[3,'showExplain']])
Z([3,'tapExplain'])
Z([a,[3,'product-item-explain type-'],[[6],[[6],[[7],[3,'product']],[3,'explain']],[3,'type']],[3,' '],[[2,'&&'],[[6],[[6],[[7],[3,'product']],[3,'explain']],[3,'askDisabled']],[1,'disabled']]])
Z([3,'explain-icon'])
Z([3,'explain-text'])
Z([a,[[6],[[6],[[7],[3,'product']],[3,'explain']],[3,'text']]])
Z([[7],[3,'blockInfo']])
Z([[7],[3,'live']])
Z([[7],[3,'product']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_42=true;
var x=['./pages/jd_live/components/shopBag/product/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_42_1()
var fU1=_mz(z,'view',['bind:godetail',0,'bindtap',1,'class',1],[],e,s,gg)
var cV1=_n('view')
_rz(z,cV1,'class',3,e,s,gg)
var oZ1=_mz(z,'jd-image',['lazyLoad',-1,'class',4,'mode',1,'src',2,'width',3],[],e,s,gg)
_(cV1,oZ1)
var hW1=_v()
_(cV1,hW1)
if(_oz(z,8,e,s,gg)){hW1.wxVkey=1
var l11=_n('view')
_rz(z,l11,'class',9,e,s,gg)
var a21=_oz(z,10,e,s,gg)
_(l11,a21)
_(hW1,l11)
}
else if(_oz(z,11,e,s,gg)){hW1.wxVkey=2
var t31=_n('view')
_rz(z,t31,'class',12,e,s,gg)
var e41=_v()
_(t31,e41)
if(_oz(z,13,e,s,gg)){e41.wxVkey=1
var b51=_n('view')
_rz(z,b51,'class',14,e,s,gg)
var o61=_oz(z,15,e,s,gg)
_(b51,o61)
_(e41,b51)
}
e41.wxXCkey=1
_(hW1,t31)
}
var oX1=_v()
_(cV1,oX1)
if(_oz(z,16,e,s,gg)){oX1.wxVkey=1
var x71=_n('view')
_rz(z,x71,'class',17,e,s,gg)
_(oX1,x71)
}
var cY1=_v()
_(cV1,cY1)
if(_oz(z,18,e,s,gg)){cY1.wxVkey=1
var o81=_mz(z,'view',['catch:tap',19,'class',1],[],e,s,gg)
var f91=_n('view')
_rz(z,f91,'class',21,e,s,gg)
_(o81,f91)
var c01=_n('view')
_rz(z,c01,'class',22,e,s,gg)
var hA2=_oz(z,23,e,s,gg)
_(c01,hA2)
_(o81,c01)
_(cY1,o81)
}
hW1.wxXCkey=1
oX1.wxXCkey=1
cY1.wxXCkey=1
_(fU1,cV1)
var oB2=_mz(z,'content',['blockInfo',24,'live',1,'product',2],[],e,s,gg)
_(fU1,oB2)
_(r,fU1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/shopBag/product/index.wxml'] = [$gwx83_XC_42, './pages/jd_live/components/shopBag/product/index.wxml'];else __wxAppCode__['pages/jd_live/components/shopBag/product/index.wxml'] = $gwx83_XC_42( './pages/jd_live/components/shopBag/product/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/shopBag/product/index.wxss'] = setCssToHead([".",[1],"product-item{position:relative;display:-webkit-flex;display:flex;padding:6px;-webkit-align-items:center;align-items:center;gap:8px;background-color:#fff;border-radius:18px;margin:0 6px 6px}\n.",[1],"explaining{background:linear-gradient(270deg,hsla(0,0%,100%,0),rgba(255,127,127,.03) 37%,rgba(255,58,58,.05))}\n.",[1],"product-item:last-child .",[1],"product-item-right{border-bottom:none}\n.",[1],"product-item-left{position:relative;-webkit-flex-shrink:0;flex-shrink:0;line-height:0}\n.",[1],"product-item-left .",[1],"product-item-img{width:119px;height:119px;border-radius:10px}\n.",[1],"product-item-left .",[1],"hot-tag{position:absolute;top:0;left:0;padding-left:42px;padding-right:16px;height:13px;color:#fff;border-radius:14px;font-size:9px;font-weight:500;line-height:13px;background-image:linear-gradient(89deg,rgba(250,33,73,.9) 60%,rgba(250,30,67,0) 95%)}\n.",[1],"product-item-left .",[1],"hot-tag:before{content:\x22\\200b\x22;display:block;position:absolute;width:37px;height:15px;left:4px;bottom:0;background:50%/contain no-repeat url(https://img11.360buyimg.com/imagetools/jfs/t1/87595/38/39848/1317/656ed65fFb20cf818/f2c94d06ebc8e49e.png)}\n.",[1],"product-item-left .",[1],"tag{position:absolute;top:0;left:0;height:15px;min-width:15px;line-height:15px;border-radius:10px 0 5px 0;padding:0 3px;box-sizing:border-box;background:rgba(0,0,0,.6);font-size:11px;font-family:JDZH-Regular,Helvetica,Arial,sans-serif;text-align:center;color:#fff}\n.",[1],"product-item-left .",[1],"sku-error{position:absolute;top:0;left:0;right:0;bottom:0;background:50%/52px 52px no-repeat}\n.",[1],"product-item-left .",[1],"sku-error.",[1],"status-1{background-image:url(https://img12.360buyimg.com/imagetools/jfs/t1/233132/27/5990/1140/65702597F9a65a457/cbcc0ded74aaeea2.png)}\n.",[1],"product-item-left .",[1],"sku-error.",[1],"status-2{background-image:url(https://img13.360buyimg.com/imagetools/jfs/t1/234116/39/6203/1033/65702597F060747d1/87ee3f0eee5635bc.png)}\n.",[1],"product-item-left .",[1],"sku-error.",[1],"status-3{background-image:url(https://img10.360buyimg.com/imagetools/jfs/t1/165088/17/39630/1141/65702597F2937a55a/bc9655da6227e259.png)}\n.",[1],"product-item-left .",[1],"product-item-explain{box-sizing:border-box;position:absolute;top:65px;left:50%;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:60px;height:20px;line-height:20px;color:#262626;background:hsla(0,0%,100%,.85);border-radius:25px;border:1px solid rgba(0,0,0,.1);padding:0 6px;white-space:nowrap;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center}\n.",[1],"product-item-left .",[1],"product-item-explain.",[1],"disabled{opacity:.5}\n.",[1],"product-item-explain .",[1],"explain-text{font-size:10px;color:#262626}\n.",[1],"type-5 .",[1],"explain-text{color:#b2b2b2}\n.",[1],"product-item-explain .",[1],"explain-icon{height:12px;width:12px;background-size:contain;background-repeat:no-repeat;margin-right:4px}\n.",[1],"type-1 .",[1],"explain-icon{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAMAAADXqc3KAAACNFBMVEX/fn7/WE5HcEz/MjJHcEz/XET/fgD/VFT/Pj5HcEz/ZjL/cl7/AAD/dmD/YlT/QkD/Vkz/fn7/VEr/XlL/ZlT/YFL/cFz/XFD/clz/TEb/SET/RkL/TEj/cFT/Vkr/XlD/TET/blr/gWj/Vk7/Tkb/Qj7/SET/Pj7/cGD/YFT/QD7/WlD/XlD/XlL/Pjz/YFL/Zlj/ZFb/bFr/Ukj/UEb/blz/RkL/VEz/cF7/XE7/RED/Ukj/Vkz/Njb/Zlb/YlT/Ukr/Zlj/VEr/Pjz/aFb/aFj/PDj/Ojb/VEr/XlD/Li7/UEj/RkL/WE7/VEr/VEz/WE7/Zmb/XFL/Zlb/UEj/YlRHcEz/QkD/Tkb/SkT/Tk7/bFr/Pj7/cFz/TET/Pjz/TEb/aFj/RkL/aFz/RkD/alj/RED/Wkz/TET/Skr/ZFT/YlL/Zlj/RED/cl7/Qj7/Vkz/XlD/Pj7/XlL/RkJHcEz/Zlb/Tkb/alr/UEr/Qj7/bFr/YlT/ZFT/QD7/UEj/PDz/TEb/cl7/RkL/Tkr/SEj/XE7/Zlb/aFb/YFL/Wk7/VEr/alr/SEL/XFz/UEj/XlL/SkL/aFT/UEj/XlD/cl7/Ukr/Vkz/aFj/Vk7/ZFb/WE7/alr/TEb/emT/YlT/Wk7/bl7/Tkr/cl7/XlL/VEz/QD7/XFD/UEj/Ukr/SkT/RkL/blz/cF7/VEr/REL/Tkj/eGL/dmD/cFz/SET/bFr/UEr/Skb/Zlb/YFL/eGT/WlBbEu2nAAAAl3RSTlMC9QAEAAoCAgQABFgCUvX95QT9pRr3/fsKWjqLhQgok3z7nRyXMPMcIpvvieUofPtQXjzlTvepPqv9Nkr3RP3d+2SJ96/5OkjRxQr5xxrbHuMERlKh+wD599cMsf31RvvTfEAofIty5fUYfs/9/Xqp9fdSOvkAYPto+fv9JlSP91D79UQwBtv1wYHRGv39CsP9SD6F+0CbfAjyhQAAAaFJREFUKBVjYEEBvErcLAxgEQgJkQxkmbpx3jxulkAQF1lCkCVvXuziJg12kCBCIjAwkCU5VkxxUzRYECEBVMXBUrG4unqzEcgwmAQ7i6NFGYsgS8ca17UuIFGoRCCLwcKtC4NZWCbNydnRLgK3I5CLJauHL8degoUhe0boHEOgoWAdbEAVNXzz9WfUsrB0zhCdoQmV4GHhlWBnkZ9VaCfMwhI0f8p8T4hRDCyJu1JZ2IuXiO/sYmDRFV++pI2LBegXBnbtWRN0WFmUGRcsD2Bl8WVcsDu9DyLhNFPImJXFv2D6bIEoFmUQxQqSANqfskiahd18psNsj0AWOSGh6X4cYAkWNpYiLxaWaTPrZ4ewsFhP957ez8KDcG5L5YrylSYsLJOXRixVgfmDJbCVRWFlxorIVpbAhBWN2yThEkCNUnMXzZ3IwhI3t3eVWiYLO8QooH/YWZJkmoEKfVaVbDdDDl2gDCjY07bk5q62QpFgCeRoZVEN5w9fnQ+OW2iwA5WDNOitd16mpY4WtSCfusUvi2kAa4BbDtbCzmJb5w4VAgDzBGOMXKm6iAAAAABJRU5ErkJggg\x3d\x3d)}\n.",[1],"type-2 .",[1],"explain-icon{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAMAAADXqc3KAAACx1BMVEVHcEz/QD7/RkL/Tjr/XlD/bVr/Vkz/ODj/fn7/VFT/aFf/dU7/RED/WE7/TkL/aFj/SkP/PDz/Pjz/alr/Zmb/cFz/OTn/W1D/Tkj/dGD/YlT/aFb/VUv/QD7/dmD/AAD/d2L/cF7/Y1T/YFL/dGD/Wk7/eGT/Q0D/dmD/eGL/PT3/blv/aln/RkH/cl7/XlH/SkT/aFj/aVf/XlL/Ylb/VEz/Ukr/Ukr/S0L/YFL/Zlr/WlD/Wk7/Ukr/WEz/XlT/blr/XFD/VEr/SET/PDz/WE7/Skb/aFj/dHT/Qj7/PDr/XFD/RkD/blr/UEj/YlL/SET/UEj/bFz/WEz/Ukz/RED/blr/Ukr/XlL/aFr/VEz/YFT/fj7/Xl7/Tkb/Skb/XFD/SkT/UEj/bFr/Wkz/Ojr/RED/TEb/alz/Ylb/ZFT/YFD/Vkz/Tkj/PDr/ZlT/Wk7/Qj7/XlD/VEr/Skb/Pj7/RED/WE7/VEr/bFr/ZFb/RED/blb/SkT/alr/RED/Pjz/XlL/aFr/ZFT/ZlT/blr/TET/Ukj/TET/YFL/QDz/blz/Tkb/SEL/SkT/UEr/SkT/blz/ZFT/TET/QD7/SkT/RED/Tkj/Tkb/alT/XlL/Pj7/aFj/SkL/XlL/Pjz/bFr/PDr/Vkz/SET/WE7/aFb/Vkz/Ukr/WEz/Vkz/YFT/VEr/TEb/ODj/alr/ZlT/Vk7/WU3/S0T/V03/UEj/Tkj/Zlb/YFL/SkD/VEr/Tkb/Vkz/WE7/SET/UEj/Pj7/cFz/REL/emT/QD7/XlL/bFr/ZFb/Vk7/Ukr/ZFT/XFD/YlT/eGL/Zlj/dGD/dmL/alr/RkL/aFj/cmD/cl7/WlD/TEb/Pjz/Ukz/YFT/Tkj/cF7/RED/Skb/Wk7/Zlb/YFL/UEr/aFr/bFz/WEz/dmD/Qj7/XlT/Vkz/QkD/TET/RkT/XFIjwLbwAAAAvHRSTlMA7SYG/Vz9BAIC8Qb5/RT5EFz9nQT9dkxW+/loifl2AoEag/ntiTKd1Vwanfn5aon9/Q7+Ov5e/RbZGF75+XYy+8MY8TLl7/sM/fu1aOk0XFpUvxZyv/kk+/P7VAQI+y71JIn5ODSRgyYs9f2p6/2Dt/ut2/toXPut84NSIPlel9XhELM8wWKlHsdq64la4yw2+15c65+9QvMMUoPLm9OB8dV082ZWsdn5j9e9TBbbWiJa8en92fHBOjLBdg21bYsAAAIpSURBVCgVRVIHT1NRGD30db0KYe+9l0CCrECBiAqKWwzWPXCPuKpx770H4p5x4kAR43qt3S3dpWVP9/wR3tea+OXmju9893y551yAjSAyUtJjYtJT2J07xU60EPFxaeFmlcocnhYXDyHtgciSnaSyBitcLkWwVZWUTUr/1WeaFbXOr2ePT6y1uuoUtkzPnSAE2oZre6fxduTuW8472KutswW6myLS6au9xQPGupl3bbX7OiMJQheLqqpEeWh6Jrp2DxiGAzPJuZh02fY5om0y8ixtrW32/SswB+fsEdq1ANWoG3wNYcKnRFNromVlwmXgqE7XSKFcwtU1ATmWEXtvWCTcwcbZuKLjripHyZBR/BxINnWPn5sj6RZrTBtCF3CHSlCmGXiZSyNZY1wHLB75feChxkfsoynD+3aGBaKM7fcFRKW7Y/7w+V/4xjsoYPJLCVUUw2yBX2gNah7NYgpL9QV4W9iif0Fjkf7H4YsbmQcVwKTHesZwGtSrFsM7CE/kz7skl8sNM2gKmLo6jKiwzLDz43mEdUl/dcjXHAKF+dOLSBp0RbNU2vwG13t6pBeOQIAzlV2nigQ0UWtCR5Zs1EksfMJhC6dUyrJkHAhZJ1P7vftkDdufUn6czQ2yPu/+pWyeNTb1989opWNcff16hzL6m2M3Yj0W0jjmpVQHdKrVnQFqpdem/6bHIuPm7eoPJKr3XM1w87DtSBAtqNH+ISH+S8grPN/nL5Kuvi6K2OcZAAAAAElFTkSuQmCC)}\n.",[1],"type-3 .",[1],"explain-icon{background-image:url(https://privatedomain.storage.jd.com/prod/miniprogram/anim/explaining_6304b559.png)}\n.",[1],"type-4 .",[1],"explain-icon{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAAGXcA1uAAAAAXNSR0IArs4c6QAABKBJREFUSA19Vk1MXFUUPuc9mBIjTaa6Amw0BqyLduPCFQwE0SIpP0FAfqqCgBqQpi5w4cK4cKELFYRoAWsU0lJIVEhpjUj46cqtq1ZsYkwlUaPVTqWd93f8zn1vhhlKezPz3rnnfOfcc+75mWHCkjd7BkisBZKe5gFl6LLon+2FkIyeMtydVJL1Id3NQswrJE21CcM49rTom2SgPSSUfr09IYOdPktbfZLPLRYaQNsxVXXpPnogtFWd8ImtVYo/2Eh//ZEEfUKBZsnwS1dw8oX0nmSwq14GO35KM2SgIzpYXcIyrkVSpS3adsLtLdcVPVwXeHm0nTI0zy7GDKGPW44feVUplM+HyAsqSHiCV9bYCBQkb7xYT0GQe0EUxc1Wkj/8cr/iQkv9bRrwJp+aLTPKr7a+a4Sfzr1l9q91xMn3/wY9xXK86Qrsl/H0NzundTUa0zyTxetpeYwc9zKiS12l/6II1RyWAaacI9LScFhaWmzD/PdmhUYdulRbfQPuFpJdcICXlq4bQNZDjlZvYFtOMas444bKJZGYJAl6SdLBgsnsU6zgIC8vbykmV2G4t4TInwC/HOpbSO4ov3d6XIHplVGQky/ALTFlAnAkj8SW1cAffLGoTMNB4gNDW3Ylfzy9HqHNKyqQUrKhNDKzaEl/2yR5yGxAB9JgeaXVFLRq8NiZMnK8n5F+k1SLXK8XCiv8yZmd23H8+7NP4Ym5UnJ9kt7WAQtguMyZBjJACO9Yyku5Q3nkgCjM/y0HoNbSJdpckMet876eAAeL4BKI32+25yiw/QgF1hHy6HEDVqHiPO8SS/0zHgVi8/nvMleco4yN6V/PX6N8+yGLKDiocUTp340lqauL44bWgEnyVxevhXmorhqCnRGDZquf4sFZSnIxXBpHMqtRHgF/v2qKMOOG1NQUUer2rwDYOwUDMVtTvL7elz46o5Bm6FuGe4rQMO+A7MY3LG8V3LG0hFCcRJ+Tbb/N7582BZoNyzlAThwfQnV/BKWIDwM65YjP4dgNiu8P03X9RjF4FeC1mRDTFhEq+Cd5ZHo0w1JCBp+Hx3zZFHdo+hJmbENOdaU19niLjggy86bc9AVzkmw5xGOzWyy9nSUkzi/QC++SqZIn59d325GXW1K46xgMOPzZ/L7dct1LX0sC8rWo+TCXYw+j8LYnkHLblLgX9O9l3BhzvZgpPn3fZRld2EB/oVA9m9zbE3nkCsLSPGHF950NiT2eWtmaGkwf6Wz80SBEHPxaTfLMwqmMhuXOUop06AAflCMCdyv0Hgb+TCF5d1l+MI4xgPYBLuUeNl/He4JS3nM5GkkqCiMFzvW28siTUfwgjBkQwwjRUzkK0Ybnzg+C1O+9l+ugeSKIJaOmZuTZmknE3ouY9LNJFHtyr+l9L8umhcn5AVdYGuJ4ii8s95kDlCFHq+rxb+Br9AHmgbJ5E2O0jy8ur4cKez+ltiaBa1MHQ8PaC5Y08berOzM7W1Wq9CB/Brxo4GdJoyTv9KFpRJN4oPAXgbp4dcMYTmtlIkgzst9SWVmCmdgAC3XgP4qoikCDZB0JV1FBS2TlLfDa2rVsvWz6f/2sBipZsiPjAAAAAElFTkSuQmCC)}\n.",[1],"type-5 .",[1],"explain-icon{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAAGXcA1uAAAAAXNSR0IArs4c6QAAA4ZJREFUSA2Nlk9IVFEUxp03o+NijKalRhRh2KI2LVqZQSFoOhYEEbQJ1I1htK1FtGhfkotUaBNUq3B0ZiFIpqu2rUoLJMrlBI0LR30z/b477zyuY1kX7pxzv/PnnnPPufdNookxNzc3lkwmZx0jQCNwSJ2v/+bz+bK4hH5Y1BKJxKKYHgNEncQxdb4HhTAl21wu55vuZLPZwwaE+HqXyWSulhnwd82DYvrMLMbA/Px8DmDVAEXieGOMChQfmCZ+d3xhygSDg4MtxkNDi6rW3Nzctbu7e6FWq00pfCeQpoKoVquznpXPKtdDAmJP7L3GNqcEEsNjUZQeiOIsi7MSOjOB8hVoyuIZ96PpFgMDAz8VGmENK7uvDvV+FCv1O1soFM6glJRIeYhaSL/g24IgOCJvEviDKJYx7G5tbe2Ik5YCgmlt6yvDhyge6+3t3RC+x6BYLB4Nw3BK3khQChPkNilFG7EBJ+PCMoFPCXWIUPPCnAGhVPEq/iIJv/eVka0i6zQjHaviTihhU2Y319AyjI77ixU1QHmYeBcbTifj74KjTq1xPua6LJVKjfkKB/DjzoBj+9GopBbVZLjCSQ7f7gw2Nzdv+ga0wQlVmlBPM0OTwa+ov0Msp6DTJujr61s3XpSd3P3FyWigKgokoWXRxqFOBVtilvv7+79bHcbZ5amU2XaUa/xqa2urg4abBL8EXOWkXC7OQIoLCwvtKH2DjZMUjoMZajEiXiM2qC/rvzKuVCqP8H4bZI8DXy/i9bi8SKfTD61BfZ09G5D3OMInOI5xjBfB3lDbZStXlJ7u040oRfNZRf8eGUwY4BxF6X4CbJMApRWmGnrf3TNDn+rg2WiW2R3hZYLpUkYJXTEOex2BHcW+CyEjSl2BtDC3KUhaWOOI2mEpwkOyPh7o/gLUK0iF7QI1GrOWcw2j9ZX3K1syH42gpHynvLSa1D6e/l9ZavUxEm5jP43j56bMp+V1qVRS0Lo63QE7bphQxTO+kaIXv0wY6vHUPAd+3dflK9Vua/nWVVPFnwlU40Mui28cdMYdMM0DR+TDdCZcF5Fy/Piy6xrz/P92kHmKOukDWbm3Cx/uwsX9joI+bW8xcC+ONkJ55ICiO9/qHHQVoHMMWOW1vbbnzbYoRKONXsK6O+HL/sGXcXzLHJtunIEBPo0+Q0NgV5gnidIVkIjVGPqCFvSPR68a/B/Hb27Q14Dj/juuAAAAAElFTkSuQmCC)}\n",],undefined,{path:"./pages/jd_live/components/shopBag/product/index.wxss"});
}$gwx83_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_43 || [];
function gz$gwx83_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'shop']],[[6],[[7],[3,'shop']],[3,'name']]])
Z([3,'product-brand'])
Z([3,'brand-shop'])
Z([a,[[6],[[7],[3,'shop']],[3,'name']]])
Z([[6],[[7],[3,'shop']],[3,'tag']])
Z([3,'tag'])
Z([a,[[6],[[7],[3,'shop']],[3,'tag']]])
Z([[6],[[7],[3,'shop']],[3,'isGoodShop']])
Z([3,'good-shop'])
Z([[2,'>'],[[6],[[7],[3,'ratingScore']],[1,0]],[1,0]])
Z([3,'rating-score'])
Z([[7],[3,'ratingScore']])
Z([a,[3,'rate-star '],[[2,'?:'],[[2,'==='],[[7],[3,'item']],[1,1]],[1,'full-star'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'>'],[[7],[3,'item']],[1,0]],[[2,'<'],[[7],[3,'item']],[1,1]]],[1,'persent-star'],[1,'']]])
Z([3,'iconfont icon-star'])
Z([3,'rate-left'])
Z([a,[3,'width: '],[[12],[[6],[[7],[3,'format']],[3,'numberToPersent']],[[5],[[7],[3,'item']]]],[3,';']])
Z(z[13])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_43=true;
var x=['./pages/jd_live/components/shopBag/shop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_43_1()
var oD2=_v()
_(r,oD2)
if(_oz(z,0,e,s,gg)){oD2.wxVkey=1
var lE2=_n('view')
_rz(z,lE2,'class',1,e,s,gg)
var bI2=_n('view')
_rz(z,bI2,'class',2,e,s,gg)
var oJ2=_oz(z,3,e,s,gg)
_(bI2,oJ2)
_(lE2,bI2)
var aF2=_v()
_(lE2,aF2)
if(_oz(z,4,e,s,gg)){aF2.wxVkey=1
var xK2=_n('view')
_rz(z,xK2,'class',5,e,s,gg)
var oL2=_oz(z,6,e,s,gg)
_(xK2,oL2)
_(aF2,xK2)
}
var tG2=_v()
_(lE2,tG2)
if(_oz(z,7,e,s,gg)){tG2.wxVkey=1
var fM2=_n('view')
_rz(z,fM2,'class',8,e,s,gg)
_(tG2,fM2)
}
var eH2=_v()
_(lE2,eH2)
if(_oz(z,9,e,s,gg)){eH2.wxVkey=1
var cN2=_n('view')
_rz(z,cN2,'class',10,e,s,gg)
var hO2=_v()
_(cN2,hO2)
var oP2=function(oR2,cQ2,lS2,gg){
var tU2=_n('view')
_rz(z,tU2,'class',12,oR2,cQ2,gg)
var eV2=_n('view')
_rz(z,eV2,'class',13,oR2,cQ2,gg)
_(tU2,eV2)
var bW2=_mz(z,'view',['class',14,'style',1],[],oR2,cQ2,gg)
var oX2=_n('view')
_rz(z,oX2,'class',16,oR2,cQ2,gg)
_(bW2,oX2)
_(tU2,bW2)
_(lS2,tU2)
return lS2
}
hO2.wxXCkey=2
_2z(z,11,oP2,e,s,gg,hO2,'item','index','')
_(eH2,cN2)
}
aF2.wxXCkey=1
tG2.wxXCkey=1
eH2.wxXCkey=1
_(oD2,lE2)
}
oD2.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/shopBag/shop/index.wxml'] = [$gwx83_XC_43, './pages/jd_live/components/shopBag/shop/index.wxml'];else __wxAppCode__['pages/jd_live/components/shopBag/shop/index.wxml'] = $gwx83_XC_43( './pages/jd_live/components/shopBag/shop/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/shopBag/shop/index.wxss'] = setCssToHead([".",[1],"product-brand{position:relative;padding:14px 12px 0;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;margin-bottom:12px}\n.",[1],"product-brand .",[1],"brand-shop{max-width:250px;font-size:14px;line-height:14px;color:#262626;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}\n.",[1],"product-brand .",[1],"tag{width:24px;height:16px;line-height:16px;background:linear-gradient(270deg,#fa5c0c,#ff3a3a);border-radius:2px;margin-left:4px;font-size:10px;color:#fff;text-align:center}\n.",[1],"product-brand .",[1],"good-shop{width:53px;height:13px;background-image:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/good-shop_f80de3ff.png);background-repeat:no-repeat;background-size:contain;margin-left:4px}\n.",[1],"product-brand .",[1],"brand-jump{position:absolute;top:",[0,49],";right:",[0,24],";width:auto;height:",[0,30],";line-height:",[0,30],";font-size:",[0,26],";color:#b2b2b2}\n.",[1],"product-brand .",[1],"brand-jump:after{position:relative;top:",[0,3.5],";display:inline-block;content:\x22\x22;width:",[0,14],";height:",[0,23],";margin-left:",[0,8],";background:url(https://img11.360buyimg.com/imagetools/jfs/t1/166074/8/3484/485/6007edb2E81206c0a/29fe2de8b92f9ad6.png) 50%/cover no-repeat}\n.",[1],"rating-score{display:-webkit-flex;display:flex;margin-left:4px}\n@font-face{font-family:iconfont;src:url(data:font/woff2;charset\x3dutf-8;base64,d09GMgABAAAAAALEAA0AAAAABqgAAAJtAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP0ZGVE0cGh4GYACCQhEICoEYgRgLCgABNgIkAxAEIAWFAgcvG7YFUZQMygayrw5MkGunzojnVuJK48G5KOaL0UZNhHwdf+fHdT3rw3j+vzHafTN/VRFNppGznaaSYUvANLGnEyohUiJJqpcwfv3W3g6UzkbSvyJDQy2d816ZMVRLltKtlmJyHDjnBDoBBzwfDrD+4+zRWEERyaOn+PSZCF+4zjG0ZVu9jOXDt/3/3eQ20feG291VogFH27JAJlCCRdMWZQFO7WUBphpyu3NzOKR9Ls8U4pDLMaGUwyQEvr0U8FOdUVo6mMcmaKLrotBQJTsmaB/bBZ/g/vx3IdM0Ex2t8uqja4H33y/0F+OFh/2HtwgADiN0dOxHYIsn2M93GJQSfmEM+469XYBMEkAaGvw8AefOGBooMI3gNLgIoACQzmnPKA6gdCYN1YUKdNXxWm4pC7q9nRJfrsEdtmbKyiNk9d1GkOkEVuj5lyJrBptreZqlJc96nk/7xqqfkxqLztd4AwjWkZj3PkOWE5RmMwAQhC9dTvwy51UZv35jjCeV/gbTGoiRESljUEK6gSpASfi3oJxGoGHWLAaAVV8EsCZEIKZdRqCZ8hiBbtpLAWXaZwET5nwVMGnadwTMOpktBOasZUeXmsER8BDLYmgW3YFu2UwV94QJm06YtOwDs277Vc05km2JTSklTlRgmQdlKzebVBGBSzgSJCSYIVA634nrSrW7QWqDf2dB44Oj8rbSZtf6maUYOJSyW2VyqUv5k9LW45zdoeYIUWGVzWzEbiXKSoPBjC3hK51STii4spv3o3Yi1WmFHkrRhqP93n0O2CbEIqJpVWW/kpuNsPmiltGKhGaHJk1ZmNUFhWhpNc0AAAAA) format(\x22woff2\x22),url(data:font/woff;charset\x3dutf-8;base64,d09GRgABAAAAAASMAA0AAAAABqgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABGRlRNAAAEcAAAABoAAAAckAFyDUdERUYAAARQAAAAHgAAAB4AKQAKT1MvMgAAAaQAAABGAAAAYDyWSM9jbWFwAAAB/AAAAD4AAAFCAA/pq2dhc3AAAARIAAAACAAAAAj//wADZ2x5ZgAAAkgAAACYAAAAmCaED+BoZWFkAAABMAAAADEAAAA2HXyPAWhoZWEAAAFkAAAAHgAAACQHggOFaG10eAAAAewAAAAQAAAAEAwA//9sb2NhAAACPAAAAAoAAAAKAEwAAG1heHAAAAGEAAAAHwAAACABDwA5bmFtZQAAAuAAAAFGAAACgl6CAQJwb3N0AAAEKAAAAB0AAAAvdXR2dnjaY2BkYGAA4r3xH+vj+W2+MnCzMIDAXb2lTTD6////NSyMzC1ALgcDE0gUAGGADLAAAAB42mNgZGBgbvjfwMDAwvD/P5BkZACKoAAWAGw6BBAAAHjaY2BkYGBgYdBlANEMDExAzAWEDAz/wXwGAA0yAUkAeNpjYGFhYJzAwMrAwNTJdIaBgaEfQjO+ZjBi5ACKMrAyM2AFAWmuKQwHnjE8Y2Bu+N/AEMN8h6EVKMyIpESBgREAa0MM4AAABAAAAAAAAAAEAAAABAD//3jaY2BgYGaAYBkGRgYQsAHyGMF8FgYFIM0ChED+M4b//yGkFDNUJQMjGwOMycDIBCSYGFABI8OwBwAwIAahAAAAAAAAAAAAAABMAAAAAf///3wEAQOEACwAAAEXHgEfAR4BBg8BDgEXExYOAS8BJiIPAQYuATcTNiYvAS4BNj8BPgE/AT4BFgI1cAcYDvsYHAIRtgoJAisEGSwV4A0eDeAVLBkEKwIJCrYRAhwY+w4YB3AKKysDXe0OEgImBCUwEbkLHQ/++xknDQt8Bwd8Cw0nGQEFDx0LuREwJQQmAhIO7RcQEHjafZDNSsNAFIXP9E9tQcSC61kVQUh/lqW7Qt25cFHXbTpJW5JMmEwLXbp15QO49TF8AJ9BcOWDeBqvCBWakMs3595zZiYALvEJhZ+njWthhVPcCVdwgli4Sv1RuEZ+Ea6jhTfhBvUP4SZu1Ei4hbZ6ZoKqnXHVKdP2rHCBkXAF53gQrlK3wjXyk3AdV3gVblB/F25iii/hFjpqiTEcDGbwrAtozLFjXSFkboaorB4YOzPzZqHnO70KbRbZjOK/qb/WPeNibJAw2nFp4k0yc0ctR1pTpjkUHNm3NPoI0KNsXLGyme4HvaP2W9qzMuLwngW2POaAqqdR83O0p6SJxBheISFr5GVvTSWkHjDWZMb9/pViGw+8j3TkbKon3NYkidW5s2sTeg4vyz1yDNHlGx2kB+XhU455nw+73UgCgtCm+AYPanCHAAB42mNgYoAALjDJyIAOWMCiTIxMLMUliUUABvwB1gAAAAAAAAH//wACAAEAAAAMAAAAFgAAAAIAAQADAAMAAQAEAAAAAgAAAAB42mNgYGBkAIKrS9Q5QPRdvaVNMBoAPW8GDgAA) format(\x22woff\x22),url(iconfont.ttf-do-not-use-local-path-./pages/jd_live/components/shopBag/shop/index.wxss\x261\x261226) format(\x22truetype\x22);font-weight:400;font-style:normal;font-display:swap}\n.",[1],"iconfont{font-family:iconfont!important;font-size:0;font-style:normal;line-height:11px;height:11px;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}\n.",[1],"icon-star:before{content:\x22\\e600\x22;font-size:11px}\n.",[1],"rate-star{position:relative;font-size:0;color:#ececec}\n.",[1],"rate-star+.",[1],"rate-star{margin-left:4px}\n.",[1],"rate-left{position:absolute;left:0;top:0;width:50%;height:100%;color:transparent;overflow:hidden}\n.",[1],"full-star,.",[1],"persent-star .",[1],"rate-left{color:#fa2c19}\n",],undefined,{path:"./pages/jd_live/components/shopBag/shop/index.wxss"});
}$gwx83_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_44 || [];
function gz$gwx83_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'live']],[3,'author']])
Z([3,'imgBox'])
Z(z[1])
Z([a,[3,'avatarBox extra-'],[[6],[[6],[[7],[3,'live']],[3,'author']],[3,'isOfficial']]])
Z([3,'avatar'])
Z([3,'headImg'])
Z([[6],[[6],[[7],[3,'live']],[3,'author']],[3,'avatar']])
Z([3,'60'])
Z([3,'author-extra-tag'])
Z([3,'textBox'])
Z([3,'anchorName'])
Z([a,[[6],[[6],[[7],[3,'live']],[3,'author']],[3,'name']]])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'live']],[3,'status']],[1,1]],[[2,'==='],[[6],[[7],[3,'live']],[3,'status']],[1,10]]],[[2,'==='],[[6],[[7],[3,'live']],[3,'status']],[1,11]]])
Z([3,'numBox'])
Z([3,'numBox-item'])
Z([a,[[2,'?:'],[[7],[3,'viewer']],[[12],[[6],[[7],[3,'format']],[3,'numberWithWan']],[[5],[[7],[3,'viewer']]]],[1,'--']],[3,'观看']])
Z([3,'follow'])
Z([a,[3,'follow-btn '],[[2,'?:'],[[7],[3,'isFollowed']],[1,'follow'],[1,'no-follow']]])
Z([a,[3,'\n    '],[[2,'?:'],[[7],[3,'isFollowed']],[1,''],[1,'关注']],[3,'\n  ']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_44=true;
var x=['./pages/jd_live/components/statusBar/anchorCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_44_1()
var oZ2=_v()
_(r,oZ2)
if(_oz(z,0,e,s,gg)){oZ2.wxVkey=1
var f12=_mz(z,'view',['class',1,'ref',1],[],e,s,gg)
var c22=_n('view')
_rz(z,c22,'class',3,e,s,gg)
var h32=_n('view')
_rz(z,h32,'class',4,e,s,gg)
var o42=_mz(z,'jfs-image',['class',5,'src',1,'width',2],[],e,s,gg)
_(h32,o42)
_(c22,h32)
var c52=_n('view')
_rz(z,c52,'class',8,e,s,gg)
_(c22,c52)
_(f12,c22)
var o62=_n('view')
_rz(z,o62,'class',9,e,s,gg)
var a82=_n('view')
_rz(z,a82,'class',10,e,s,gg)
var t92=_oz(z,11,e,s,gg)
_(a82,t92)
_(o62,a82)
var l72=_v()
_(o62,l72)
if(_oz(z,12,e,s,gg)){l72.wxVkey=1
var e02=_n('view')
_rz(z,e02,'class',13,e,s,gg)
var bA3=_n('text')
_rz(z,bA3,'class',14,e,s,gg)
var oB3=_oz(z,15,e,s,gg)
_(bA3,oB3)
_(e02,bA3)
_(l72,e02)
}
l72.wxXCkey=1
_(f12,o62)
var xC3=_mz(z,'button',['bindtap',16,'class',1],[],e,s,gg)
var oD3=_oz(z,18,e,s,gg)
_(xC3,oD3)
_(f12,xC3)
_(oZ2,f12)
}
oZ2.wxXCkey=1
oZ2.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/statusBar/anchorCard/index.wxml'] = [$gwx83_XC_44, './pages/jd_live/components/statusBar/anchorCard/index.wxml'];else __wxAppCode__['pages/jd_live/components/statusBar/anchorCard/index.wxml'] = $gwx83_XC_44( './pages/jd_live/components/statusBar/anchorCard/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/statusBar/anchorCard/index.wxss'] = setCssToHead([".",[1],"imgBox{z-index:999;display:-webkit-flex;display:flex;background-color:rgba(0,0,0,.2);border-radius:40px;height:41px}\n.",[1],"avatarBox{margin:0 3px 0 5px}\n.",[1],"avatarBox,.",[1],"avatarBox .",[1],"avatar{position:relative;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center}\n.",[1],"avatarBox .",[1],"avatar{-webkit-justify-content:center;justify-content:center;border-radius:50%;width:32px;height:32px;overflow:hidden;border:1px solid transparent}\n.",[1],"avatarBox .",[1],"avatar .",[1],"headImg{-webkit-flex:0 0 30px;flex:0 0 30px;width:30px;height:30px;border-radius:50%;border:1px solid transparent}\n.",[1],"avatarBox .",[1],"author-extra-tag{position:absolute;border-radius:12px;color:#fff;font-size:8px;white-space:nowrap;line-height:12px;padding:0 4px;bottom:0;left:50%;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"avatarBox.",[1],"extra-0 .",[1],"headImg{border-color:transparent}\n.",[1],"avatarBox.",[1],"extra-1 .",[1],"avatar{border-color:#ffd54d}\n.",[1],"avatarBox.",[1],"extra-1 .",[1],"author-extra-tag{background:linear-gradient(180deg,#ffd54d,#dca61c)}\n.",[1],"avatarBox.",[1],"extra-1 .",[1],"author-extra-tag:before{content:\x22官方号\x22}\n.",[1],"avatarBox.",[1],"extra-2 .",[1],"avatar{border-color:#f33cf3}\n.",[1],"avatarBox.",[1],"extra-2 .",[1],"author-extra-tag{background:linear-gradient(180deg,#f33cf3,#b200d8)}\n.",[1],"avatarBox.",[1],"extra-2 .",[1],"author-extra-tag:before{content:\x22明星号\x22}\n.",[1],"avatarBox.",[1],"extra-3 .",[1],"avatar{border-color:#ff5f46}\n.",[1],"avatarBox.",[1],"extra-3 .",[1],"author-extra-tag{background:linear-gradient(180deg,#ff5f46,#f70024)}\n.",[1],"avatarBox.",[1],"extra-3 .",[1],"author-extra-tag:before{content:\x22红人号\x22}\n.",[1],"avatarBox.",[1],"extra-4 .",[1],"avatar{border-color:#4896ff}\n.",[1],"avatarBox.",[1],"extra-4 .",[1],"author-extra-tag{background:linear-gradient(180deg,#4896ff,#3060ee)}\n.",[1],"avatarBox.",[1],"extra-4 .",[1],"author-extra-tag:before{content:\x22星店铺\x22}\n.",[1],"avatarBox.",[1],"extra-5 .",[1],"avatar{border-color:#ff9a36}\n.",[1],"avatarBox.",[1],"extra-5 .",[1],"author-extra-tag{background:linear-gradient(180deg,#ff9a36,#f64700)}\n.",[1],"avatarBox.",[1],"extra-5 .",[1],"author-extra-tag:before{content:\x22星钻店\x22}\n.",[1],"avatarBox.",[1],"extra-6 .",[1],"avatar{border-color:#2dc38c}\n.",[1],"avatarBox.",[1],"extra-6 .",[1],"author-extra-tag{background:linear-gradient(180deg,#2dc38c,#23a041)}\n.",[1],"avatarBox.",[1],"extra-6 .",[1],"author-extra-tag:before{content:\x22基地号\x22}\n.",[1],"textBox{-webkit-flex:1;flex:1;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;margin:0 4px 0 2px;min-width:0}\n.",[1],"textBox .",[1],"textName{width:100%;display:inline-block;vertical-align:middle}\n.",[1],"textBox .",[1],"anchorName{max-width:",[0,250],";margin-bottom:2px;font-size:13px;color:#fff;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"textBox .",[1],"anchorName .",[1],"authLogo{display:inline-block;width:62px;height:16px;margin-left:2px;line-height:16px;vertical-align:middle;background:url(https://storage.jd.com/privatedomain/prod/miniprogram/assets/account.png) no-repeat 50%;background-size:100%}\n.",[1],"textBox .",[1],"anchorName.",[1],"active{line-height:35px}\n.",[1],"textBox .",[1],"numBox{font-size:10px;color:#fff;margin-right:2px;min-width:0;overflow:hidden;text-overflow:ellipsis}\n.",[1],"textBox .",[1],"numBox,.",[1],"textBox .",[1],"numBox .",[1],"numBox-item{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center}\n.",[1],"textBox .",[1],"numBox .",[1],"numBox-item{font-family:Helvetica Neue,Helvetica,Tahoma,Monospace,sans-serif;position:relative;white-space:nowrap;vertical-align:middle}\n.",[1],"textBox .",[1],"numBox .",[1],"numBox-item~.",[1],"numBox-item{margin-left:4px}\n.",[1],"textBox .",[1],"numBox .",[1],"numBox-item~.",[1],"numBox-item:before{content:\x22|\x22;margin-right:4px}\n.",[1],"follow-btn{-webkit-flex:0 0 auto;flex:0 0 auto;width:38px;height:28px;padding:0;margin:auto 4px auto 0;font-size:11px;color:#fff;background:#fa1e43;border-radius:15px}\n.",[1],"follow{opacity:0;width:6px}\n",],undefined,{path:"./pages/jd_live/components/statusBar/anchorCard/index.wxss"});
}$gwx83_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_45 || [];
function gz$gwx83_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'liveId']])
Z([3,'idCard'])
Z([3,'id-logo'])
Z([3,'aspectFill'])
Z([3,'https://privatedomain.storage.jd.com/prod/miniprogram/assets/channel_logo_d84566ba.png'])
Z([a,[3,'ID:'],[[7],[3,'liveId']]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_45=true;
var x=['./pages/jd_live/components/statusBar/idCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_45_1()
var cF3=_v()
_(r,cF3)
if(_oz(z,0,e,s,gg)){cF3.wxVkey=1
var hG3=_n('view')
_rz(z,hG3,'class',1,e,s,gg)
var oH3=_mz(z,'image',['class',2,'mode',1,'src',2],[],e,s,gg)
_(hG3,oH3)
var cI3=_n('text')
var oJ3=_oz(z,5,e,s,gg)
_(cI3,oJ3)
_(hG3,cI3)
_(cF3,hG3)
}
cF3.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/statusBar/idCard/index.wxml'] = [$gwx83_XC_45, './pages/jd_live/components/statusBar/idCard/index.wxml'];else __wxAppCode__['pages/jd_live/components/statusBar/idCard/index.wxml'] = $gwx83_XC_45( './pages/jd_live/components/statusBar/idCard/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/statusBar/idCard/index.wxss'] = setCssToHead([".",[1],"idCard{padding:0 6px;-webkit-align-content:center;align-content:center;z-index:999;font-size:7px;color:#fff;opacity:.45;white-space:nowrap}\n.",[1],"idCard .",[1],"id-logo{width:30px;height:6px;margin-right:2px}\n",],undefined,{path:"./pages/jd_live/components/statusBar/idCard/index.wxss"});
}$gwx83_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_46 || [];
function gz$gwx83_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'card'])
Z([a,[3,'top:'],[[7],[3,'statusBarTop']],[3,'px; width: '],[[7],[3,'statusBarWidth']],[3,'px']])
Z([3,'goBack'])
Z([3,'back'])
Z([3,'https://storage.jd.com/privatedomain/prod/miniprogram/assets/nav_back_white.png'])
Z([[2,'!=='],[[6],[[7],[3,'pullFlow']],[3,'status']],[1,0]])
Z([3,'anchor-card'])
Z([[7],[3,'live']])
Z([[7],[3,'viewer']])
Z([a,[3,'idCard '],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'pullFlow']],[3,'status']],[1,0]],[[6],[[7],[3,'live']],[3,'liveId']]],[1,'noAnchor']]])
Z([[6],[[7],[3,'pullFlow']],[3,'liveId']])
Z([a,[3,'left: '],[[7],[3,'idCardLeft']],[3,'px;top: '],[[7],[3,'idCardTop']],z[1][5]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_46=true;
var x=['./pages/jd_live/components/statusBar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_46_1()
var aL3=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var eN3=_mz(z,'image',['bindtap',2,'class',1,'src',2],[],e,s,gg)
_(aL3,eN3)
var tM3=_v()
_(aL3,tM3)
if(_oz(z,5,e,s,gg)){tM3.wxVkey=1
var bO3=_mz(z,'anchor-card',['class',6,'live',1,'viewer',2],[],e,s,gg)
_(tM3,bO3)
}
var oP3=_mz(z,'id-card',['class',9,'liveId',1,'style',2],[],e,s,gg)
_(aL3,oP3)
tM3.wxXCkey=1
tM3.wxXCkey=3
_(r,aL3)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/statusBar/index.wxml'] = [$gwx83_XC_46, './pages/jd_live/components/statusBar/index.wxml'];else __wxAppCode__['pages/jd_live/components/statusBar/index.wxml'] = $gwx83_XC_46( './pages/jd_live/components/statusBar/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/statusBar/index.wxss'] = setCssToHead([".",[1],"card{position:absolute;-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;z-index:999;-webkit-flex-wrap:wrap;flex-wrap:wrap;top:0;left:0;height:41px;-webkit-flex-wrap:nowrap;flex-wrap:nowrap}\n.",[1],"back{-webkit-flex:0 0 auto;flex:0 0 auto;width:20px;height:20px;display:block;background-repeat:no-repeat;background-size:100% auto;padding:10px}\n.",[1],"anchor-card{min-width:100px}\n.",[1],"idCard{position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"noAnchor{top:auto!important;left:41px!important;-webkit-transform:translateX(0);transform:translateX(0);background:rgba(0,0,0,.3);border-radius:8px;padding:1px 0}\n",],undefined,{path:"./pages/jd_live/components/statusBar/index.wxss"});
}$gwx83_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_47 || [];
function gz$gwx83_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'top-card'])
Z([[7],[3,'liveData']])
Z([[7],[3,'pullFlowData']])
Z([3,'remain'])
Z([[7],[3,'showCountdown']])
Z([3,'countdown'])
Z([3,'countdown-time'])
Z([a,[[12],[[6],[[7],[3,'format']],[3,'getHoursInSecond']],[[5],[[7],[3,'countdown']]]]])
Z([3,'countdown-unit'])
Z([3,'时'])
Z(z[6])
Z([a,[[12],[[6],[[7],[3,'format']],[3,'getMinutesInSecond']],[[5],[[7],[3,'countdown']]]]])
Z(z[8])
Z([3,'分'])
Z(z[6])
Z([a,[[12],[[6],[[7],[3,'format']],[3,'getSecondsInSecond']],[[5],[[7],[3,'countdown']]]]])
Z(z[8])
Z([3,'秒'])
Z([3,'\n        开播\n      '])
Z([3,'time'])
Z([a,[[12],[[6],[[7],[3,'format']],[3,'formatDateByTpl']],[[5],[[5],[[6],[[7],[3,'liveData']],[3,'publishTime']]],[1,'MM月DD日 HH:mm 开播']]]])
Z([[2,'&&'],[[6],[[7],[3,'liveData']],[3,'publishTime']],[[2,'<'],[[7],[3,'countdown']],[1,60]]])
Z([3,'reloadData'])
Z([3,'btn'])
Z([3,'刷新看看\n    '])
Z([[2,'&&'],[[7],[3,'showNoticeRemind']],[[2,'>'],[[6],[[7],[3,'liveData']],[3,'publishTime']],[[7],[3,'currentTime']]]])
Z([3,'subscribe'])
Z([[4],[[5],[[5],[1,'btn']],[[2,'?:'],[[7],[3,'remindStatus']],[1,'actived'],[1,'']]]])
Z([[7],[3,'subClick']])
Z([3,'subscribe-btn'])
Z(z[28])
Z([a,[3,'\n      '],[[2,'?:'],[[7],[3,'remindStatus']],[1,'已预约'],[1,'预约']],[3,'\n    ']])
Z([[7],[3,'subsGuider']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_47=true;
var x=['./pages/jd_live/components/topCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_47_1()
var oR3=_n('view')
_rz(z,oR3,'class',0,e,s,gg)
var fS3=_mz(z,'notice-video',['liveData',1,'pullFlowData',1],[],e,s,gg)
_(oR3,fS3)
var cT3=_n('view')
_rz(z,cT3,'class',3,e,s,gg)
var oV3=_v()
_(cT3,oV3)
if(_oz(z,4,e,s,gg)){oV3.wxVkey=1
var cW3=_n('view')
_rz(z,cW3,'class',5,e,s,gg)
var oX3=_n('view')
_rz(z,oX3,'class',6,e,s,gg)
var lY3=_oz(z,7,e,s,gg)
_(oX3,lY3)
_(cW3,oX3)
var aZ3=_n('view')
_rz(z,aZ3,'class',8,e,s,gg)
var t13=_oz(z,9,e,s,gg)
_(aZ3,t13)
_(cW3,aZ3)
var e23=_n('view')
_rz(z,e23,'class',10,e,s,gg)
var b33=_oz(z,11,e,s,gg)
_(e23,b33)
_(cW3,e23)
var o43=_n('view')
_rz(z,o43,'class',12,e,s,gg)
var x53=_oz(z,13,e,s,gg)
_(o43,x53)
_(cW3,o43)
var o63=_n('view')
_rz(z,o63,'class',14,e,s,gg)
var f73=_oz(z,15,e,s,gg)
_(o63,f73)
_(cW3,o63)
var c83=_n('view')
_rz(z,c83,'class',16,e,s,gg)
var h93=_oz(z,17,e,s,gg)
_(c83,h93)
_(cW3,c83)
var o03=_oz(z,18,e,s,gg)
_(cW3,o03)
_(oV3,cW3)
}
else{oV3.wxVkey=2
var cA4=_n('view')
_rz(z,cA4,'class',19,e,s,gg)
var oB4=_oz(z,20,e,s,gg)
_(cA4,oB4)
_(oV3,cA4)
}
oV3.wxXCkey=1
var hU3=_v()
_(cT3,hU3)
if(_oz(z,21,e,s,gg)){hU3.wxVkey=1
var lC4=_mz(z,'button',['catchtap',22,'class',1],[],e,s,gg)
var aD4=_oz(z,24,e,s,gg)
_(lC4,aD4)
_(hU3,lC4)
}
else if(_oz(z,25,e,s,gg)){hU3.wxVkey=2
var tE4=_mz(z,'button',['catchtap',26,'class',1,'disabled',2,'id',3,'loading',4],[],e,s,gg)
var eF4=_oz(z,31,e,s,gg)
_(tE4,eF4)
_(hU3,tE4)
}
hU3.wxXCkey=1
_(oR3,cT3)
_(r,oR3)
var bG4=_n('subscribe-guider')
_rz(z,bG4,'props',32,e,s,gg)
_(r,bG4)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/topCard/index.wxml'] = [$gwx83_XC_47, './pages/jd_live/components/topCard/index.wxml'];else __wxAppCode__['pages/jd_live/components/topCard/index.wxml'] = $gwx83_XC_47( './pages/jd_live/components/topCard/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/topCard/index.wxss'] = setCssToHead([".",[1],"top-card{position:relative;width:",[0,750],";height:",[0,580],";text-align:center}\n.",[1],"cover-curtain,.",[1],"cover-image{width:100%;height:100%}\n.",[1],"cover-curtain{position:absolute;top:0;left:0;background-color:rgba(0,0,0,.6)}\n.",[1],"close-text{position:absolute;top:",[0,300],";left:50%;-webkit-transform:translateX(-50%);transform:translateX(-50%);font-size:",[0,28],";height:",[0,30],";line-height:",[0,30],";color:#fff}\n.",[1],"remain{position:absolute;right:0;bottom:0;left:0;z-index:9;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:space-between;justify-content:space-between;height:60px;padding:15px;background-image:linear-gradient(90deg,#ff6047,#f70024);border-radius:10px 10px 0 0}\n.",[1],"remain .",[1],"countdown,.",[1],"remain .",[1],"time{font-size:18px;line-height:1;color:#fff;letter-spacing:0;font-family:Helvetica Neue,Helvetica,Tahoma,Monospace,sans-serif}\n.",[1],"remain .",[1],"countdown{display:-webkit-flex;display:flex}\n.",[1],"remain .",[1],"countdown .",[1],"countdown-time{width:30px}\n.",[1],"remain .",[1],"countdown .",[1],"countdown-unit{font-size:12px;line-height:18px;opacity:.65}\n.",[1],"remain .",[1],"countdown .",[1],"countdown-unit:last-child{margin-right:4px}\n.",[1],"remain .",[1],"btn{min-width:74px;font-size:13px;line-height:30px;color:red;text-align:center;letter-spacing:0;background:#fff;border-radius:15px;margin:0}\n.",[1],"remain .",[1],"btn.",[1],"actived{opacity:.65}\n",],undefined,{path:"./pages/jd_live/components/topCard/index.wxss"});
}$gwx83_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_48 || [];
function gz$gwx83_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'notice-video'])
Z([[2,'&&'],[[7],[3,'showVideo']],[[6],[[7],[3,'pullFlowData']],[3,'videoUrl']]])
Z([3,'onPaused'])
Z([3,'onPlay'])
Z([3,'onPlayEnd'])
Z([3,'fill'])
Z([3,'player'])
Z([3,'video'])
Z([3,'contain'])
Z([[6],[[7],[3,'pullFlowData']],[3,'blurredImg']])
Z([[7],[3,'safeArea']])
Z([[6],[[7],[3,'pullFlowData']],[3,'videoUrl']])
Z([3,'cover-image'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'liveData']],[3,'indexImage']])
Z(z[11])
Z([3,'startPlay'])
Z([3,'play-btn'])
Z([3,'play-btn-image'])
Z(z[13])
Z([3,'https://storage.360buyimg.com/privatedomain/prod/miniprogram/assets/player_play.png'])
Z([3,'live-title'])
Z([3,'title'])
Z([a,[[6],[[7],[3,'liveData']],[3,'title']]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_48=true;
var x=['./pages/jd_live/components/topCard/noticeVideo/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_48_1()
var xI4=_n('view')
_rz(z,xI4,'class',0,e,s,gg)
var oJ4=_v()
_(xI4,oJ4)
if(_oz(z,1,e,s,gg)){oJ4.wxVkey=1
var fK4=_mz(z,'video-player',['autoPlay',-1,'bind:paused',2,'bind:play',1,'bind:playend',2,'fillMode',3,'id',4,'mode',5,'objectFit',6,'poster',7,'safeArea',8,'src',9],[],e,s,gg)
_(oJ4,fK4)
}
else{oJ4.wxVkey=2
var hM4=_mz(z,'image',['class',12,'mode',1,'src',2],[],e,s,gg)
_(oJ4,hM4)
var cL4=_v()
_(oJ4,cL4)
if(_oz(z,15,e,s,gg)){cL4.wxVkey=1
var oN4=_mz(z,'view',['bindtap',16,'class',1],[],e,s,gg)
var cO4=_mz(z,'image',['class',18,'mode',1,'src',2],[],e,s,gg)
_(oN4,cO4)
_(cL4,oN4)
}
var oP4=_n('view')
_rz(z,oP4,'class',21,e,s,gg)
var lQ4=_n('text')
_rz(z,lQ4,'class',22,e,s,gg)
var aR4=_oz(z,23,e,s,gg)
_(lQ4,aR4)
_(oP4,lQ4)
_(oJ4,oP4)
cL4.wxXCkey=1
}
oJ4.wxXCkey=1
oJ4.wxXCkey=3
_(r,xI4)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/topCard/noticeVideo/index.wxml'] = [$gwx83_XC_48, './pages/jd_live/components/topCard/noticeVideo/index.wxml'];else __wxAppCode__['pages/jd_live/components/topCard/noticeVideo/index.wxml'] = $gwx83_XC_48( './pages/jd_live/components/topCard/noticeVideo/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/topCard/noticeVideo/index.wxss'] = setCssToHead([".",[1],"notice-video{position:relative;width:",[0,750],";height:",[0,485],"}\n.",[1],"video-show{display:block}\n.",[1],"video-hide{display:none}\n.",[1],"cover-image{width:",[0,750],";height:",[0,490],"}\n.",[1],"play-btn{width:",[0,120],";height:",[0,120],";background-color:rgba(0,0,0,.4);border-radius:50%}\n.",[1],"play-btn,.",[1],"play-btn-image{position:absolute;top:50%;left:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%)}\n.",[1],"play-btn-image{width:",[0,51.3],";height:",[0,57],"}\n.",[1],"live-title{position:absolute;bottom:0;left:0;right:0;padding:10px 15px 22px;background-image:linear-gradient(180deg,transparent,rgba(0,0,0,.6));text-align:left}\n.",[1],"live-title .",[1],"title{font-size:21px;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.2)}\n.",[1],"notice-video .",[1],"video-process-bar{padding:",[0,30],"}\n",],undefined,{path:"./pages/jd_live/components/topCard/noticeVideo/index.wxss"});
}$gwx83_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_49 || [];
function gz$gwx83_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'setShareInfo'])
Z([[7],[3,'option']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_49=true;
var x=['./pages/jd_live/pages/channel/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_49_1()
var eT4=_mz(z,'channel',['bind:updateshareinfo',0,'option',1],[],e,s,gg)
_(r,eT4)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/pages/channel/index.wxml'] = [$gwx83_XC_49, './pages/jd_live/pages/channel/index.wxml'];else __wxAppCode__['pages/jd_live/pages/channel/index.wxml'] = $gwx83_XC_49( './pages/jd_live/pages/channel/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/pages/channel/index.wxss'] = setCssToHead([[2,"./pages/jd_live/static/css/reset.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/jd_live/pages/channel/index.wxss:1:243)",{path:"./pages/jd_live/pages/channel/index.wxss"});
}$gwx83_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_50 || [];
function gz$gwx83_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'pullFlow']],[3,'liveId']]]])
Z([[7],[3,'live']])
Z([[7],[3,'product']])
Z([[7],[3,'pullFlow']])
Z([[7],[3,'explainVideo']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_50=true;
var x=['./pages/jd_live/pages/explain/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_50_1()
var oV4=_v()
_(r,oV4)
if(_oz(z,0,e,s,gg)){oV4.wxVkey=1
var xW4=_mz(z,'explain',['live',1,'product',1,'pullFlow',2,'videoUrl',3],[],e,s,gg)
_(oV4,xW4)
}
oV4.wxXCkey=1
oV4.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/pages/explain/index.wxml'] = [$gwx83_XC_50, './pages/jd_live/pages/explain/index.wxml'];else __wxAppCode__['pages/jd_live/pages/explain/index.wxml'] = $gwx83_XC_50( './pages/jd_live/pages/explain/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/pages/explain/index.wxss'] = setCssToHead(["body{background-image:url(https://storage.360buyimg.com/privatedomain/prod/miniprogram/assets/bg.jpg);background-position:50% 50%;background-size:cover}\n.",[1],"bg-drop{background:linear-gradient(180deg,rgba(0,0,0,.5),transparent 15%,transparent 60%,rgba(0,0,0,.5));position:fixed;top:0;right:0;bottom:0;left:0}\n",[2,"./pages/jd_live/static/css/reset.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/jd_live/pages/explain/index.wxss:1:243)",{path:"./pages/jd_live/pages/explain/index.wxss"});
}$gwx83_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_51 || [];
function gz$gwx83_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'setShareInfo'])
Z([[7],[3,'option']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_51=true;
var x=['./pages/jd_live/pages/liveRoom/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_51_1()
var fY4=_mz(z,'liveroom',['bind:updateshareinfo',0,'option',1],[],e,s,gg)
_(r,fY4)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/pages/liveRoom/index.wxml'] = [$gwx83_XC_51, './pages/jd_live/pages/liveRoom/index.wxml'];else __wxAppCode__['pages/jd_live/pages/liveRoom/index.wxml'] = $gwx83_XC_51( './pages/jd_live/pages/liveRoom/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/pages/liveRoom/index.wxss'] = setCssToHead([[2,"./pages/jd_live/static/css/reset.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/jd_live/pages/liveRoom/index.wxss:1:243)",{path:"./pages/jd_live/pages/liveRoom/index.wxss"});
}$gwx83_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_52 || [];
function gz$gwx83_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-bar'])
Z([a,[3,'margin-top:'],[[7],[3,'barTop']],[3,'px; width: '],[[7],[3,'barWidth']],[3,'px']])
Z([3,'onTapBack'])
Z([3,'back'])
Z([3,'back-image'])
Z([3,'aspectFit'])
Z([3,'https://privatedomain.storage.jd.com/prod/miniprogram/assets/nav_back_a7891279.png'])
Z([3,'onConfirm'])
Z([3,'onInput'])
Z([3,'search'])
Z([[7],[3,'searchText']])
Z([[2,'==='],[[7],[3,'status']],[1,0]])
Z([3,'onSearch'])
Z(z[12])
Z([[2,'==='],[[7],[3,'status']],[1,1]])
Z([3,'associational-words'])
Z([[7],[3,'associationalWords']])
Z([3,'item'])
Z([3,'onTapAssociationalWordItem'])
Z([3,'associational-words-item'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([a,[3,'\n    '],[[7],[3,'item']],[3,'\n  ']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,2]],[[2,'>'],[[6],[[7],[3,'searchResult']],[3,'count']],[1,0]]])
Z([3,'search-result'])
Z([3,'onScroll'])
Z([3,'lodeMore'])
Z([[7],[3,'scrollTop']])
Z([1,false])
Z([a,[3,'height: calc(100vh - '],[[2,'+'],[[2,'+'],[[7],[3,'barTop']],[1,32]],[1,6]],[3,'px)']])
Z([[9],[[9],[[9],[[9],[[8],'title',[1,'相关直播']],[[8],'result',[[7],[3,'searchResult']]]],[[8],'isNoMore',[[7],[3,'isNoMore']]]],[[8],'mtest',[[7],[3,'mtest']]]],[[8],'keyword',[[7],[3,'searchText']]]])
Z([3,'Wrapper'])
Z([[7],[3,'showBackTopImage']])
Z([3,'backToTop'])
Z([3,'back-top'])
Z([3,'back-top-image'])
Z(z[5])
Z([3,'https://img10.360buyimg.com/imagetools/jfs/t1/170033/21/8790/1154/603dd9cfE82dc44c6/9dd3f79903ea1bd6.png'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,2]],[[7],[3,'loading']]])
Z([3,'loading'])
Z([3,'加载中...'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,2]],[[2,'==='],[[6],[[7],[3,'searchResult']],[3,'count']],[1,0]]])
Z([3,'search-result no-result'])
Z(z[28])
Z([a,z[29][1],z[29][2],z[29][3]])
Z([3,'empty'])
Z([3,'empty-image'])
Z(z[5])
Z([3,'https://privatedomain.storage.jd.com/prod/miniprogram/assets/empty-search_0703ace0.jpeg'])
Z([3,'没找到，换个关键词吧~'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,2]],[[2,'>'],[[6],[[7],[3,'defaultResult']],[3,'count']],[1,0]]])
Z([[9],[[9],[[9],[[9],[[8],'title',[1,'推荐直播']],[[8],'result',[[7],[3,'defaultResult']]]],[[8],'isNoMore',[1,true]]],[[8],'mtest',[[7],[3,'mtest']]]],[[8],'keyword',[[7],[3,'searchText']]]])
Z(z[31])
Z([[2,'==='],[[7],[3,'status']],[1,3]])
Z(z[45])
Z(z[46])
Z(z[5])
Z(z[48])
Z(z[49])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_52=true;
var x=['./pages/jd_live/pages/search/index.wxml','wrapperTpl.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_52_1()
var h14=e_[x[0]].i
_ai(h14,x[1],e_,x[0],1,1)
var t74=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var e84=_mz(z,'view',['catch:tap',2,'class',1],[],e,s,gg)
var b94=_mz(z,'image',['class',4,'mode',1,'src',2],[],e,s,gg)
_(e84,b94)
_(t74,e84)
var o04=_mz(z,'search',['bind:confirm',7,'bind:input',1,'class',2,'value',3],[],e,s,gg)
_(t74,o04)
_(r,t74)
var o24=_v()
_(r,o24)
if(_oz(z,11,e,s,gg)){o24.wxVkey=1
var xA5=_n('view')
var oB5=_n('history-word')
_rz(z,oB5,'bind:search',12,e,s,gg)
_(xA5,oB5)
var fC5=_n('hot-words')
_rz(z,fC5,'bind:search',13,e,s,gg)
_(xA5,fC5)
_(o24,xA5)
}
var c34=_v()
_(r,c34)
if(_oz(z,14,e,s,gg)){c34.wxVkey=1
var cD5=_n('view')
_rz(z,cD5,'class',15,e,s,gg)
var hE5=_v()
_(cD5,hE5)
var oF5=function(oH5,cG5,lI5,gg){
var tK5=_mz(z,'view',['catch:tap',18,'class',1,'data-idx',2,'data-item',3],[],oH5,cG5,gg)
var eL5=_oz(z,22,oH5,cG5,gg)
_(tK5,eL5)
_(lI5,tK5)
return lI5
}
hE5.wxXCkey=2
_2z(z,16,oF5,e,s,gg,hE5,'item','index','item')
_(c34,cD5)
}
var o44=_v()
_(r,o44)
if(_oz(z,23,e,s,gg)){o44.wxVkey=1
var bM5=_n('view')
_rz(z,bM5,'class',24,e,s,gg)
var oN5=_mz(z,'scroll-view',['enhanced',-1,'scrollAnchoring',-1,'scrollWithAnimation',-1,'scrollY',-1,'bind:scroll',25,'bind:scrolltolower',1,'scrollTop',2,'showScrollbar',3,'style',4],[],e,s,gg)
var fQ5=_v()
_(oN5,fQ5)
var cR5=_oz(z,31,e,s,gg)
var hS5=_gd(x[0],cR5,e_,d_)
if(hS5){
var oT5=_1z(z,30,e,s,gg) || {}
var cur_globalf=gg.f
fQ5.wxXCkey=3
hS5(oT5,oT5,fQ5,gg)
gg.f=cur_globalf
}
else _w(cR5,x[0],44,10)
var xO5=_v()
_(oN5,xO5)
if(_oz(z,32,e,s,gg)){xO5.wxVkey=1
var cU5=_mz(z,'view',['bind:tap',33,'class',1],[],e,s,gg)
var oV5=_mz(z,'image',['class',35,'mode',1,'src',2],[],e,s,gg)
_(cU5,oV5)
_(xO5,cU5)
}
var oP5=_v()
_(oN5,oP5)
if(_oz(z,38,e,s,gg)){oP5.wxVkey=1
var lW5=_n('view')
_rz(z,lW5,'class',39,e,s,gg)
var aX5=_oz(z,40,e,s,gg)
_(lW5,aX5)
_(oP5,lW5)
}
xO5.wxXCkey=1
oP5.wxXCkey=1
_(bM5,oN5)
_(o44,bM5)
}
var l54=_v()
_(r,l54)
if(_oz(z,41,e,s,gg)){l54.wxVkey=1
var tY5=_n('view')
_rz(z,tY5,'class',42,e,s,gg)
var eZ5=_mz(z,'scroll-view',['enhanced',-1,'scrollAnchoring',-1,'scrollY',-1,'showScrollbar',43,'style',1],[],e,s,gg)
var o25=_n('view')
_rz(z,o25,'class',45,e,s,gg)
var x35=_mz(z,'image',['class',46,'mode',1,'src',2],[],e,s,gg)
_(o25,x35)
var o45=_n('view')
var f55=_oz(z,49,e,s,gg)
_(o45,f55)
_(o25,o45)
_(eZ5,o25)
var b15=_v()
_(eZ5,b15)
if(_oz(z,50,e,s,gg)){b15.wxVkey=1
var c65=_v()
_(b15,c65)
var h75=_oz(z,52,e,s,gg)
var o85=_gd(x[0],h75,e_,d_)
if(o85){
var c95=_1z(z,51,e,s,gg) || {}
var cur_globalf=gg.f
c65.wxXCkey=3
o85(c95,c95,c65,gg)
gg.f=cur_globalf
}
else _w(h75,x[0],75,12)
}
b15.wxXCkey=1
_(tY5,eZ5)
_(l54,tY5)
}
var a64=_v()
_(r,a64)
if(_oz(z,53,e,s,gg)){a64.wxVkey=1
var o05=_n('view')
_rz(z,o05,'class',54,e,s,gg)
var lA6=_mz(z,'image',['class',55,'mode',1,'src',2],[],e,s,gg)
_(o05,lA6)
var aB6=_n('view')
var tC6=_oz(z,58,e,s,gg)
_(aB6,tC6)
_(o05,aB6)
_(a64,o05)
}
o24.wxXCkey=1
o24.wxXCkey=3
c34.wxXCkey=1
o44.wxXCkey=1
l54.wxXCkey=1
a64.wxXCkey=1
h14.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/pages/search/index.wxml'] = [$gwx83_XC_52, './pages/jd_live/pages/search/index.wxml'];else __wxAppCode__['pages/jd_live/pages/search/index.wxml'] = $gwx83_XC_52( './pages/jd_live/pages/search/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/pages/search/index.wxss'] = setCssToHead([".",[1],"search-bar{display:-webkit-flex;display:flex;box-sizing:border-box;height:32px;margin-bottom:6px}\n.",[1],"search-bar .",[1],"back{position:relative;margin:0;width:32px;height:32px;-webkit-flex:0 0 auto;flex:0 0 auto;line-height:32px;text-align:center}\n.",[1],"back-image{position:absolute;left:50%;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:9px;height:17px}\n.",[1],"search-bar .",[1],"search{-webkit-flex:1;flex:1;margin-right:12px}\n.",[1],"associational-words{padding:0 18px}\n.",[1],"associational-words-item{box-sizing:border-box;width:100%;height:49px;line-height:49px;font-size:12px;color:#262626;border-bottom:",[0,1]," solid #f2f2f2}\n.",[1],"search-result{background-color:#f2f2f2}\n.",[1],"back-top{position:fixed;right:20px;bottom:90px;width:40px;height:40px;border-radius:50%;background:#fff;border:1.5px solid #f2f3f3;box-shadow:0 2px 6px 0 rgba(0,0,0,.05)}\n.",[1],"back-top-image{position:absolute;left:50%;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:20px;height:20px}\n.",[1],"search-result .",[1],"search-result_title{padding:18px 12px 12px;height:18px}\n.",[1],"search-result .",[1],"search-result_title .",[1],"search-result_title_icon{position:relative;top:1px;width:16px;height:16px;display:inline-block;background-image:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/live-relative_b6d3bdf7.png);background-size:contain;background-repeat:no-repeat}\n.",[1],"search-result_content{display:-webkit-flex;display:flex;-webkit-justify-content:space-evenly;justify-content:space-evenly}\n.",[1],"first-column,.",[1],"second-column{width:45vw}\n.",[1],"search-result .",[1],"no-more-tip{width:80px;height:auto;text-align:center;margin:0 auto;padding-bottom:30px}\n.",[1],"search-result .",[1],"no-more-tip:after,.",[1],"search-result .",[1],"no-more-tip:before{content:\x22\x22;display:block;height:0;clear:both;visibility:hidden}\n.",[1],"search-result .",[1],"no-more-tip .",[1],"no-more-tip-img{width:80px;height:50px;background-image:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/no-more_373527c8.png);background-repeat:no-repeat;background-size:contain;margin-bottom:4px}\n.",[1],"search-result .",[1],"no-more-tip .",[1],"no-more-tip-text{font-size:10px;color:#ccc}\n.",[1],"empty{text-align:center;font-size:16px;color:#ccc;margin-top:20%}\n.",[1],"empty-image{width:154px;height:154px}\n.",[1],"search-result.",[1],"no-result .",[1],"empty{margin-top:0;padding-top:30px;padding-bottom:42px;border-radius:0 0 14px 14px;background-color:#fff}\n.",[1],"loading{text-align:center;font-size:12px;color:#999;margin-bottom:30px}\n",[2,"./pages/jd_live/static/css/reset.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/jd_live/pages/search/index.wxss:1:243)",{path:"./pages/jd_live/pages/search/index.wxss"});
}$gwx83_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_53 || [];
function gz$gwx83_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wx-recycle-item'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_53=true;
var x=['./pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_53_1()
var bE6=_n('view')
_rz(z,bE6,'class',0,e,s,gg)
var oF6=_n('slot')
_(bE6,oF6)
_(r,bE6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item.wxml'] = [$gwx83_XC_53, './pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item.wxml'];else __wxAppCode__['pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item.wxml'] = $gwx83_XC_53( './pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item.wxss'] = setCssToHead([".",[1],"wx-recycle-item{height:100%}\n",],undefined,{path:"./pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item.wxss"});
}$gwx83_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_54 || [];
function gz$gwx83_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_beginToScroll'])
Z([3,'wrap'])
Z([3,'content'])
Z([a,[3,'height:'],[[2,'?:'],[[7],[3,'useInPage']],[[2,'+'],[[2,'+'],[[7],[3,'totalHeight']],[[2,'?:'],[[7],[3,'hasBeforeSlotHeight']],[[7],[3,'beforeSlotHeight']],[1,0]]],[[2,'?:'],[[7],[3,'hasAfterSlotHeight']],[[7],[3,'afterSlotHeight']],[1,0]]],[[7],[3,'height']]],[3,'px;width:'],[[7],[3,'width']],[3,'px;transform:translateZ(0);-webkit-transform:translateZ(0);']])
Z([3,'_refresherabort'])
Z([3,'_refresherpulling'])
Z([3,'_refresherrefresh'])
Z([3,'_refresherrestore'])
Z([3,'_scrollViewDidScroll'])
Z([3,'_scrollToLower'])
Z([3,'_scrollToUpper'])
Z(z[2])
Z([[7],[3,'enableBackToTop']])
Z([[7],[3,'lowerThreshold']])
Z([[7],[3,'refresherBackground']])
Z([[7],[3,'refresherDefaultStyle']])
Z([[7],[3,'refresherEnabled']])
Z([[7],[3,'refresherThreshold']])
Z([[7],[3,'refresherTriggered']])
Z([[7],[3,'innerScrollIntoView']])
Z([[7],[3,'innerScrollTop']])
Z([[7],[3,'scrollWithAnimation']])
Z([1,false])
Z([[2,'?:'],[[7],[3,'useInPage']],[1,false],[[7],[3,'scrollY']]])
Z([3,'height:100%;position: relative;'])
Z([[7],[3,'throttle']])
Z([[7],[3,'upperThreshold']])
Z([a,[3,'position: absolute; top: -'],z[17],[3,'px;left:0;right:0;bottom: 100%']])
Z([3,'refresher'])
Z([3,'position: absolute;z-index:1;width:100%;left: 0;top: 0;opacity: 0;visibility: hidden;'])
Z([3,'itemsize'])
Z([3,'slot-before'])
Z([a,z[3][1],[[2,'?:'],[[7],[3,'hasBeforeSlotHeight']],[[2,'+'],[[7],[3,'beforeSlotHeight']],[1,'px']],[1,'auto']]])
Z([3,'before'])
Z([a,[3,'position:relative;width:100%;z-index:10;background: url(\x22'],[[7],[3,'placeholderImageStr']],[3,'\x22) repeat;height:'],[[7],[3,'totalHeight']],[3,'px;']])
Z([a,[3,'position: absolute;left:0;width:100%;top:'],[[7],[3,'innerBeforeHeight']],z[34][5]])
Z([3,'slot-after'])
Z([a,z[3][1],[[2,'?:'],[[7],[3,'hasAfterSlotHeight']],[[2,'+'],[[7],[3,'afterSlotHeight']],[1,'px']],[1,'auto']]])
Z([3,'after'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_54=true;
var x=['./pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_54_1()
var oH6=_mz(z,'view',['bindtouchstart',0,'class',1,'id',1,'style',2],[],e,s,gg)
var fI6=_mz(z,'scroll-view',['scrollAnchoring',-1,'bindrefresherabort',4,'bindrefresherpulling',1,'bindrefresherrefresh',2,'bindrefresherrestore',3,'bindscroll',4,'bindscrolltolower',5,'bindscrolltoupper',6,'class',7,'enableBackToTop',8,'lowerThreshold',9,'refresherBackground',10,'refresherDefaultStyle',11,'refresherEnabled',12,'refresherThreshold',13,'refresherTriggered',14,'scrollIntoView',15,'scrollTop',16,'scrollWithAnimation',17,'scrollX',18,'scrollY',19,'style',20,'throttle',21,'upperThreshold',22],[],e,s,gg)
var cJ6=_n('view')
_rz(z,cJ6,'style',27,e,s,gg)
var hK6=_n('slot')
_rz(z,hK6,'name',28,e,s,gg)
_(cJ6,hK6)
_(fI6,cJ6)
var oL6=_n('view')
_rz(z,oL6,'style',29,e,s,gg)
var cM6=_n('slot')
_rz(z,cM6,'name',30,e,s,gg)
_(oL6,cM6)
_(fI6,oL6)
var oN6=_mz(z,'view',['class',31,'style',1],[],e,s,gg)
var lO6=_n('slot')
_rz(z,lO6,'name',33,e,s,gg)
_(oN6,lO6)
_(fI6,oN6)
var aP6=_n('view')
_rz(z,aP6,'style',34,e,s,gg)
var tQ6=_n('view')
_rz(z,tQ6,'style',35,e,s,gg)
var eR6=_n('slot')
_(tQ6,eR6)
_(aP6,tQ6)
_(fI6,aP6)
var bS6=_mz(z,'view',['class',36,'style',1],[],e,s,gg)
var oT6=_n('slot')
_rz(z,oT6,'name',38,e,s,gg)
_(bS6,oT6)
_(fI6,bS6)
_(oH6,fI6)
_(r,oH6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view.wxml'] = [$gwx83_XC_54, './pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view.wxml'];else __wxAppCode__['pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view.wxml'] = $gwx83_XC_54( './pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view.wxss'] = setCssToHead([],undefined,{path:"./pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view.wxss"});
}