var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('finance-pay/pages/cashier/components/bonus-pay-type/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('finance-pay/pages/cashier/components/cashier-order-fee/index',{"usingComponents":{"pay-order-info":"../pay-order-info/index","suspend-menu":"../suspend-menu/index"}});__wxCodeSpace__.addComponentStaticConfig('finance-pay/pages/cashier/components/credit-pay-type/index',{"usingComponents":{"pay-type-cell":"../pay-type-cell/index"}});__wxCodeSpace__.addComponentStaticConfig('finance-pay/pages/cashier/components/discount-tag/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('finance-pay/pages/cashier/components/ecny-pay-type/index',{"usingComponents":{"pay-type-cell":"../pay-type-cell/index"}});__wxCodeSpace__.addComponentStaticConfig('finance-pay/pages/cashier/components/ecny-wallet/index',{"usingComponents":{"discount-tag":"../discount-tag/index"}});__wxCodeSpace__.addComponentStaticConfig('finance-pay/pages/cashier/components/mt-pay-type/index',{"usingComponents":{"pay-type-cell":"../pay-type-cell/index"}});__wxCodeSpace__.addComponentStaticConfig('finance-pay/pages/cashier/components/nopass-check-popup/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('finance-pay/pages/cashier/components/nopass-sign-popup/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('finance-pay/pages/cashier/components/pass-mt-pay/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('finance-pay/pages/cashier/components/pass-verify/index',{"usingComponents":{"pass-mt-pay":"../pass-mt-pay/index","discount-tag":"../discount-tag/index"}});__wxCodeSpace__.addComponentStaticConfig('finance-pay/pages/cashier/components/pay-order-info/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('finance-pay/pages/cashier/components/pay-type-cell/index',{"usingComponents":{"discount-tag":"../discount-tag/index"}});__wxCodeSpace__.addComponentStaticConfig('finance-pay/pages/cashier/components/pay-type/index',{"usingComponents":{"pay-type-cell":"../pay-type-cell/index"}});__wxCodeSpace__.addComponentStaticConfig('finance-pay/pages/cashier/components/risk-popup/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('finance-pay/pages/cashier/components/suspend-menu/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('finance-pay/pages/cashier/index',{"navigationBarBackgroundColor":"#f5f5f5","backgroundColorBottom":"#f5f5f5","backgroundColorTop":"#f5f5f5","navigationBarTextStyle":"black","navigationBarTitleText":"支付订单","usingComponents":{"cashier-order-fee":"./components/cashier-order-fee/index","pay-type":"./components/pay-type/index","ecny-pay-type":"./components/ecny-pay-type/index","credit-pay-type":"./components/credit-pay-type/index","mt-pay-type":"./components/mt-pay-type/index","pay-type-cell":"./components/pay-type-cell/index","bonus-pay-type":"./components/bonus-pay-type/index","ecny-wallet":"./components/ecny-wallet/index","pass-verify":"./components/pass-verify/index","nopass-check-popup":"./components/nopass-check-popup/index","nopass-sign-popup":"./components/nopass-sign-popup/index","risk-popup":"./components/risk-popup/index"}});__wxCodeSpace__.addComponentStaticConfig('finance-pay/pages/debug/index',{"navigationBarBackgroundColor":"#f5f5f5","backgroundColorBottom":"#f5f5f5","backgroundColorTop":"#f5f5f5","navigationBarTextStyle":"black","navigationBarTitleText":"DEMO 提交订单","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('finance-pay/pages/debug/result',{"navigationBarBackgroundColor":"#f5f5f5","navigationBarTextStyle":"black","navigationBarTitleText":"DEMO 支付结果页","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('finance-pay/pages/h5/index',{"navigationBarBackgroundColor":"#f5f5f5","backgroundColorBottom":"#f5f5f5","backgroundColorTop":"#f5f5f5","navigationBarTextStyle":"black","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('finance-pay/pages/promotion/components/fup-pgy-cell/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('finance-pay/pages/promotion/index',{"navigationBarBackgroundColor":"#f5f5f5","backgroundColorBottom":"#f5f5f5","backgroundColorTop":"#f5f5f5","navigationBarTextStyle":"black","usingComponents":{"fup-pgy-cell":"./components/fup-pgy-cell/index"}});__wxCodeSpace__.addComponentStaticConfig('finance-pay/pages/sign/index',{"navigationBarBackgroundColor":"#ffffff","backgroundColorBottom":"#f5f5f5","backgroundColorTop":"#f5f5f5","navigationBarTextStyle":"black","navigationBarTitleText":"微信免密支付","usingComponents":{}});/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10 || [];
__WXML_GLOBAL__.ops_set.$gwx10=z;
__WXML_GLOBAL__.ops_init.$gwx10=true;
var nv_require=function(){var nnm={"p_./finance-pay/pages/cashier/wxs/mt-pay-tools.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./finance-pay/pages/cashier/components/ecny-wallet/index.wxml']={};
f_['./finance-pay/pages/cashier/components/ecny-wallet/index.wxml']['tools'] =f_['./finance-pay/pages/cashier/wxs/mt-pay-tools.wxs'] || nv_require("p_./finance-pay/pages/cashier/wxs/mt-pay-tools.wxs");
f_['./finance-pay/pages/cashier/components/ecny-wallet/index.wxml']['tools']();

f_['./finance-pay/pages/cashier/components/pass-verify/index.wxml']={};
f_['./finance-pay/pages/cashier/components/pass-verify/index.wxml']['tools'] =f_['./finance-pay/pages/cashier/wxs/mt-pay-tools.wxs'] || nv_require("p_./finance-pay/pages/cashier/wxs/mt-pay-tools.wxs");
f_['./finance-pay/pages/cashier/components/pass-verify/index.wxml']['tools']();

f_['./finance-pay/pages/cashier/wxs/mt-pay-tools.wxs'] = nv_require("p_./finance-pay/pages/cashier/wxs/mt-pay-tools.wxs");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_getBankIcon:(function (nv_bank){nv_bank=undefined===nv_bank?({}):nv_bank;var nv_icon = nv_bank.nv_icon || ({});return((nv_bank && +nv_bank.nv_status === 1 ? nv_icon.nv_disable:nv_icon.nv_enable) || '')}),nv_cardSelected:(function (nv_selectedBankIndex,nv_bankIndex){return(Number)(nv_selectedBankIndex) === Number(nv_bankIndex)}),nv_compareFee:(function (nv_fee1,nv_fee2){return(Number)(nv_fee1 || 0) > Number(nv_fee2 || 0)}),});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx10();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/business/common-callback.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.CommonErrorLevel=void 0,exports.backMiniprogram=f,exports.backOtherMiniprogram=u,exports.callbackSDKPay=function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!s.financePay||!s.financePay.callbackSDKPay)return;s.financePay.callbackSDKPay(r,e(e({},o),{},{tradeNo:a.default.tradeno}))},exports.handleCommonError=function(r){var e=r.code,o=r.level,a=r.message;if(!o){var s=function(r){var e=new t.default("0",l.TOAST,"网络异常，请稍后重试");return(0,i.reportDetailJsError)("[js]页面内异常",{formatObj:n.default.formatError(r)},"error"),e}(r);e=s.code,o=s.level,a=s.message}var u=a;5!==o&&(u+="(".concat(e,")"));switch(o){case l.TOAST:c.showToast({icon:"none",title:u});break;case l.MODAL_EXIT:case l.EXIT:c.showModal({title:"提示",content:u,showCancel:!1,confirmText:"知道了",confirmColor:"#222222",success:function(r){r.confirm&&f()}});break;case l.MODAL:c.showModal({content:u,showCancel:!1,confirmText:"知道了",confirmColor:"#222222",success:function(r){r.confirm&&console.log("用户点击知道了")}})}},exports.redirectToCurrMiniprogram=function(r){c.redirectTo({url:r,success:function(){console.log("跳转成功")},fail:function(r){(0,i.reportDetailJsError)("收银台 redirectTo 跳转失败",{error:r},"error")}})},exports.setResultStorageSync=function(r){try{var e=a.default.merchantQueryParams.extParam,t=e?JSON.parse(e):"",s=t&&t.orderId,l=s?"".concat(s,"_").concat(r):r;c.setStorageSync("FINANCE_PAY_RESULT",JSON.stringify(o({},a.default.tradeno,l)))}catch(e){(0,i.reportDetailJsError)("setStorageSync 方法异常",{error:e,formatObj:n.default.formatError(e),key:a.default.tradeno,value:r})}};var e=require("../../@babel/runtime/helpers/objectSpread2"),o=require("../../@babel/runtime/helpers/defineProperty"),a=r(require("../common/env.js")),t=r(require("./common-error.js")),n=r(require("../common/util.js")),i=require("../common/monitor.js"),c=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-pay",{privacyMode:!1}),s=getApp(),l=exports.CommonErrorLevel={TOAST:1,MODAL_EXIT:2,MODAL:3,EXIT:4,INLINE:5,REFRESH:6};function u(r,e){c.switchTab({url:"/index/pages/mt/mt",fail:function(r){(0,i.reportDetailJsError)("收银台 switchTab 跳转失败",{error:r,payStatus:e},"error")}}),c.navigateBackMiniProgram({extraData:{tradeno:r,isPayed:e},fail:function(r){(0,i.reportDetailJsError)("收银台 navigateBackMiniProgram 跳转失败",{error:r,payStatus:e},"error")}})}function f(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:function(){};a.default.isSameMiniprogram?c.navigateBack({delta:1,success:r}):u(a.default.tradeno,!1)}
},{isPage:false,isComponent:false,currentFile:'finance-pay/business/common-callback.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/business/common-error.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../@babel/runtime/helpers/createClass"),r=require("../../@babel/runtime/helpers/classCallCheck"),t=require("../../@babel/runtime/helpers/possibleConstructorReturn"),n=require("../../@babel/runtime/helpers/getPrototypeOf"),u=require("../../@babel/runtime/helpers/inherits");var o=function(o){function l(e,u,o){var c;return r(this,l),(c=function(e,r,u){return r=n(r),t(e,function(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){return!1}}()?Reflect.construct(r,u||[],n(e).constructor):r.apply(e,u))}(this,l,[o])).name="CommonError",c.code="0",c.level=1,c.code=e,c.level=u,c}return u(l,o),e(l)}(require("../../@babel/runtime/helpers/wrapNativeSuper")(Error));exports.default=o;
},{isPage:false,isComponent:false,currentFile:'finance-pay/business/common-error.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/business/encrypt.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.encrypt=void 0;var r=require("../../@babel/runtime/helpers/objectSpread2"),a=e(require("../common/constants.js")),t=e(require("../common/env.js")),n=e(require("../common/sm2/index.js"));exports.encrypt=function(e){var c=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],d=["pay_password","verify_type","auth_json","auth_json_signature"];c.length&&(d=c);var f=[],o=r({},e),s="";for(var i in s=t.default.envRuntime===a.default.ENV_RUNTIME.test?"04a78b0cd259f77265c2cddda7a5f2088e90056df661e1620db12b575372e91e60b8d3326a4e6e8bf3dde9309624aa335257374f7e03f680f98e7f99296c2dc711":"044232533174f048e3ae6e6dc86ae8aa93720a5c12151863c1200499fa1a4bdbf78ff3c97b77168d66b61ae81a937df416554ec3e82cbc305c83a961ca970bfc2c",o)o.hasOwnProperty(i)&&""!==o[i]&&-1!==d.indexOf(i)&&(o[i]="04".concat(n.default.doEncrypt(o[i].toString(),s,1)),f.push(i));return f.length?r(r({},o),{},{encrypt_params:JSON.stringify(f),encrypt_type:3}):r({},o)};
},{isPage:false,isComponent:false,currentFile:'finance-pay/business/encrypt.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/business/subscribe.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.subscribeHandler=function(e,a){if(!e)return;var i=r.default.tmplIds;if(!i||0===i.length)return void e(a);i&&i.length>3&&(i=i.slice(0,3));var u={},c={tmplIds:i,success:function(e){u.status="success",u.subscribeMessageSuccess=e},fail:function(e){u.status="fail",u.subscribeMessageFail=e},complete:function(t){u.subscribeMessageComplete=t,r.default.setSubscribeMessage(u),e(s(s({},a),{},{subscribeMessage:u}))}};"wxde8ac0a21135c07d"===r.default.commonParams.app_id&&(c=s(s({},c),{},{_bizType:r.default.bizType,_scenesType:r.default.scenesType}));t.requestSubscribeMessage(c)};var s=require("../../@babel/runtime/helpers/objectSpread2"),r=e(require("../common/env.js")),t=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-pay",{privacyMode:!1});
},{isPage:false,isComponent:false,currentFile:'finance-pay/business/subscribe.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/ajax.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var r=e(require("./util.js")),t=e(require("../business/common-error.js")),a=require("../business/common-callback.js"),o=require("./monitor.js"),i=e(require("./env.js")),s=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-pay",{privacyMode:!1});exports.default=function(e,n){var c=!(arguments.length>2&&void 0!==arguments[2])||arguments[2];return new Promise((function(u,l){c&&s.showLoading({title:"加载中",mask:!0}),i.default&&i.default.cif&&(n.cif=i.default.cif),s.request({url:e,data:n,header:{"Content-Type":"application/x-www-form-urlencoded"},method:"POST",timeout:2e4,success:function(i){if(200===i.statusCode){var s=r.default.getProp(i,["data","status"],""),c=r.default.getProp(i,["data","data"],{}),d=r.default.getProp(i,["data","error"],{});if("success"===s)u(c);else{var f=d.code,p=void 0===f?0:f,m=d.message,v=void 0===m?"默认异常":m;(0,o.reportDetailAjaxError)("[server_api_业务报错]".concat(e,"-").concat(v,"(").concat(p,")"),{data:n,error:d},"info"),(0,o.reportMetric)("ajax_business_error_callback",{message:"".concat(v,"(").concat(p,")")}),l(d)}}else{var g=new t.default("0",a.CommonErrorLevel.TOAST,"".concat(i.statusCode,"-").concat(i.errMsg));(0,o.reportDetailAjaxError)("[server_api_http 非 200 请求]".concat(e),{data:n,error:g,message:g&&g.toString()},"info"),l(g)}},fail:function(i){var s=new t.default("0",a.CommonErrorLevel.TOAST,i.errMsg);(0,o.reportDetailAjaxError)("[server_api_fail回调]".concat(e.split("?")[0]),{data:n,error:s,message:s&&s.toString(),formatObj:r.default.formatError(i)}),(0,o.reportMetric)("ajax_wx_fail_callback",{message:s&&s.toString()}),l(s)},complete:function(){c&&s.hideLoading()}})}))};
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/ajax.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/analytics.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../@babel/runtime/helpers/defineProperty"),t=require("../../@babel/runtime/helpers/objectSpread2"),a=e(require("./env.js")),o={category:"pay",cid:"c_PJmoK"},n=function(){var e=getApp();return e&&e.lx},u=function(){return{tradeno:a.default.tradeno,tradeNo:a.default.tradeno,from:a.default.merchantQueryParams.from,app_id:a.default.merchantQueryParams.callbackAppId,app:a.default.staticData.nb_app,source:a.default.staticData.nb_source,nb_version:a.default.commonParams.nb_version,utm_source:a.default.utmSource}};module.exports={systemCheck:function(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},u=n();u&&u.systemCheck(e,t(t({},a.default.commonParams),r),o)},pageView:function(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},a=n();a&&a.pageView(e,t(t({},u()),{},{custom:t(t({},r),{},{tradeNo:u().tradeNo,utm_source:u().utm_source,nb_version:u().nb_version})}),{category:o.category})},moduleView:function(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},i=n();i&&i.moduleView(e,t(t({},u()),r),t(t({},o),a))},moduleClick:function(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=n();i&&i.moduleClick(e,t(t(t({},u()),r),{},{technology_log_version:a.default.commonParams.nb_version,priority:"normal"}),o)},setTag:function(e){var a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},o=n(),i=r({},e,t(t({},u()),a));o&&o.setTag&&o.setTag("pay",i)}};
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/analytics.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/app-login.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.login=exports.getLoginInfo=void 0;var o=getApp(),n=o.globalData&&"waimai_wxapp"===o.globalData.mpContainer;exports.getLoginInfo=function(){return n&&o.mmb?o.mmb.getLoginInfoSync()||{}:{token:o.globalData&&o.globalData.token,userId:o.globalData&&o.globalData.userId}},exports.login=function(){return n&&o.mmb?o.mmb.login():o.accountSDK?o.accountSDK.login():o.loginSdk&&o.loginSdk.getAuthInfo?o.loginSdk.getAuthInfo(!0,!0).then((function(){return o.login()})):o.login()};
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/app-login.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/constants.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../@babel/runtime/helpers/objectSpread2");exports.default=e(e(e({},{WX_JSPAY:"wxjspay",ECNY_PAY:"dcep",MT_BACKUP_PAY:"mtbackuppay",CREDIT_PAY:"creditpay",SHOW_MTPAY_EVENT:"finance-pay-show-mtpay",DATA_SWITCH_EVENT:"finance-pay-data-switch",DISABLED_BONUS_EVENT:"finance-pay-disabled-bonus",CHANGE_PAY_TYPE:"finance-pay-change-pay-type",CHANGE_BANKLIST:"finance-pay-change-banklist",ON_HIDE_EVENT:"finance-pay-on-hide"}),{STORAGE_RESULT:{default:"default",success:"success",fail:"fail",cancel:"cancel"},PAY_TYPE_FOR_BUSINESS:{wx:"wxpay",mt:"mtpay"},ENV_RUNTIME:{test:"test",staging:"staging",production:"production"},PAY_TYPE_STATUS:{normal:0,weak:1,unstable:2,exceedLimit:4},VERIFY_PARAMS:{verify_type:1,verifyNo:402,partnerid:404,risk_partnerid:404,scene:628},FIND_PASSWORD_PARAMS:{riskScene:611,scene:416},VERIFY_TYPE:{password:1,dynamicNoPassword:8}}),{},{cashierTypeForBusiness:{preposedCashier:"preposed-cashier",standardMiniprogramCashier:"standard-miniprogram-cashier",standardH5Cashier:"standard-h5-cashier",exceptionCashier:"exception-cashier"},payTypeForBusiness:{wx:"wxpay",mt:"mtpay"},payResult:{default:"default",success:"success",fail:"fail",cancel:"cancel"},envRuntime:{test:"test",staging:"staging",production:"production"}});
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/constants.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/env.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../@babel/runtime/helpers/objectSpread2"),t=require("../../@babel/runtime/helpers/classCallCheck"),s=require("../../@babel/runtime/helpers/createClass"),i=new(function(){function i(){t(this,i),this.tradeno="",this.payToken="",this.envRuntime="",this.swimlane="",this.orderNo="",this.verifyToken="",this.promotion={},this.tmplIds=[],this.bizType="",this.scenesType="",this.payResultInfo=[],this.subscribeMessage={},this.isSameMiniprogram=!1,this.payMemberId={},this.cif="",this.fromSDK="0",this.verifyResult="2",this.staticData={nb_platform:"touch",nb_platform_risk:"touch",nb_container:"miniprogram",nb_source:"miniprogram",nb_app:"weixin"},this.merchantQueryParams={callbackAppId:"",callbackPath:"",from:"",extParam:"",callbackType:"redirectTo",h5Scheme:"/index/pages/h5/h5?weburl=",rootPath:""},this.commonParams={source:"miniprogram",token:"",userid:"",openid:"",app_id:"",nb_appversion:"0.0.0",nb_os:"",nb_uuid:"empty_miniprogram",nb_location:"0_0",nb_ci:0,wxSDKVersion:"",pay_success_url:"https://i.meituan.com?placeholder=financepay",nb_version:"6.2.0",sdkVersion:"4.3.21",outer_business_data:""},this.queryUrlParams={},this.utmSource="-999"}return s(i,[{key:"setTradeNo",value:function(e){this.tradeno=e}},{key:"setCommonParams",value:function(t){this.commonParams=e(e({},this.commonParams),t)}},{key:"setQueryUrlParams",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.queryUrlParams=e}},{key:"setEnvRuntime",value:function(e){this.envRuntime=e}},{key:"setOrderNo",value:function(e){this.orderNo=e}},{key:"setPayToken",value:function(e){this.payToken=e}},{key:"setVerifyToken",value:function(e){this.verifyToken=e}},{key:"setTmplIds",value:function(e){this.tmplIds=e}},{key:"setSubscribeInfo",value:function(e){this.bizType=e.bizType,this.scenesType=e.scenesType}},{key:"setPromotion",value:function(e){this.promotion=e}},{key:"setPayResultInfo",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",s=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};this.payResultInfo={payResultStatus:e,resultSouceType:t,errorMessage:s}}},{key:"setSubscribeMessage",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.subscribeMessage=e}},{key:"setIsSameMiniprogram",value:function(e){this.isSameMiniprogram=e}},{key:"setPayMemberId",value:function(e){this.payMemberId=e}},{key:"setFromSDK",value:function(e){this.fromSDK=e}},{key:"setMerchantQueryParams",value:function(t){this.merchantQueryParams=e(e({},this.merchantQueryParams),t)}},{key:"setSwimlane",value:function(e){this.swimlane=e}},{key:"setUtmSource",value:function(e){this.utmSource=e}},{key:"setAppId",value:function(t){this.merchantQueryParams=e(e({},this.merchantQueryParams),{},{callbackAppId:t})}},{key:"setVerifyResult",value:function(e){this.verifyResult=e}},{key:"setCif",value:function(e){this.cif=e}}]),i}());exports.default=i;
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/env.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/initialize.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.init=exports.h5Init=void 0;var t=require("./monitor.js"),r=e(require("./env.js")),a=e(require("./constants.js")),n=function(e){var r,a=(r=getCurrentPages())[r.length-1].route||"";return a.indexOf("/cashier/index")>-1&&(0,t.reportDetailJsError)("[initalize]business params ".concat(a),{options:e}),e.sdkVersion?e:function(e){var t={};return Object.keys(e).forEach((function(r){t[r]=decodeURIComponent(e[r])})),t}(e)};exports.init=function(e){!function(e){var t=(e.app||getApp()).globalData.userId,a=n(e),i=a.tradeno,o=void 0===i?"":i,s=a.from,u=a.callback_app_id;r.default.setQueryUrlParams(a),r.default.setTradeNo(o),r.default.setCommonParams({tradeno:o||"",from:s,userid:t,app_id:u||r.default.commonParams.app_id||getApp().globalData.appid})}(e),(0,t.owlStart)(e.runtime===a.default.envRuntime.test)},exports.h5Init=function(e){(0,t.owlStart)(e.runtime===a.default.envRuntime.test)};
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/initialize.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/mitt.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,t={all:e=e||new Map,on:function(t,n){var i=e.get(t);i?i.push(n):e.set(t,[n])},off:function(t,n){var i=e.get(t);i&&(n?i.splice(i.indexOf(n)>>>0,1):e.set(t,[]))},emit:function(t,n){var i=e.get(t);i&&i.slice().map((function(e){e(n)})),(i=e.get("*"))&&i.slice().map((function(e){e(t,n)}))}};exports.default=t;
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/mitt.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/monitor.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.reportSpeed=exports.reportPoint=exports.reportPageLoad=exports.reportMetric=exports.reportDetailResourceError=exports.reportDetailJsError=exports.reportDetailError=exports.reportDetailAjaxError=exports.pushError=exports.owlStart=exports.owlDestroy=void 0;var e,o,t,a,n,p=require("../../@babel/runtime/helpers/objectSpread2"),s=r(require("./env.js")),i=(exports.owlStart=function(){var r=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];if(!o)try{var t=getApp(),a=t&&t.owl;o=new a.OWL({project:"com.sankuai.fspfepayresource.finance.pay",devMode:r,page:{sample:1,auto:!1},resource:{sample:1,errSample:1},error:{memory:!1},onErrorPush:function(r){return r.updateTags(p({},i()))}}),e=o&&o.newMetric(),o&&o.resetPv()}catch(r){console.error(r)}},exports.owlDestroy=function(){o&&(o=null)},function(){return{fromSDK:s.default.fromSDK,tradeno:s.default.tradeno,from:s.default.merchantQueryParams.from,app_id:s.default.merchantQueryParams.callbackAppId,app:s.default.staticData.nb_app,source:s.default.staticData.nb_source,userid:s.default.commonParams.userid,nbVersion:s.default.commonParams.nb_version,sdkVersion:s.default.commonParams.sdkVersion}}),c=exports.pushError=function(r){o&&o.error.pushError(r,!0)},l=exports.reportDetailError=function(r,e,o,t){if("function"==typeof c)try{e&&e.options&&e.options.app&&delete e.options.app,c({content:""+JSON.stringify(e),category:o,sec_category:r,level:t})}catch(r){try{c({content:""+r.stack,category:"jsError",sec_category:"monitor reportDetailError 函数出现异常",level:"error"})}catch(r){}}},u=(exports.reportDetailJsError=function(r,e){var o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"info";l(r,e,"jsError",o)},exports.reportDetailAjaxError=function(r,e){var o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"error";l(r,e,"ajaxError",o)},exports.reportDetailResourceError=function(r,e){var o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"info";l(r,e,"resourceError",o)},t=function(){e.report(),e.clearMetric()},a=1e3,n=null,function(){var r=this,e=arguments;clearTimeout(n),n=setTimeout((function(){t.apply(r,e)}),a)});exports.reportMetric=function(r){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1;e||(e=o&&o.newMetric()),e&&"string"==typeof r&&(e.setTags(p(p({},i()),t)),e.setMetric(r,a),u())},exports.reportPageLoad=function(){if(o)try{o.pageSpeed.pageLoad()}catch(r){console.log("finance pay page onload error:"+r.stack||r)}},exports.reportPoint=function(r){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null;if(o){var t={position:r};e&&(t.duration=e),o.pageSpeed.addPoint(t)}},exports.reportSpeed=function(){if(o)try{o.pageSpeed.report()}catch(r){console.log("finance pay page onUnload error:"+r.stack||r)}};
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/monitor.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/sm2/asn1.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/possibleConstructorReturn"),e=require("../../../@babel/runtime/helpers/getPrototypeOf"),r=require("../../../@babel/runtime/helpers/inherits"),n=require("../../../@babel/runtime/helpers/classCallCheck"),u=require("../../../@babel/runtime/helpers/createClass");function i(r,n,u){return n=e(n),t(r,function(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){return!1}}()?Reflect.construct(n,u||[],e(r).constructor):n.apply(r,u))}var s=require("./jsbn.js").BigInteger;var o=function(){function t(){n(this,t),this.tlv=null,this.t="00",this.l="00",this.v=""}return u(t,[{key:"getEncodedHex",value:function(){return this.tlv||(this.v=this.getValue(),this.l=this.getLength(),this.tlv=this.t+this.l+this.v),this.tlv}},{key:"getLength",value:function(){var t=this.v.length/2,e=t.toString(16);return e.length%2==1&&(e="0"+e),t<128?e:(128+e.length/2).toString(16)+e}},{key:"getValue",value:function(){return""}}]),t}(),l=function(t){function e(t){var r;return n(this,e),(r=i(this,e)).t="02",t&&(r.v=function(t){var e=t.toString(16);if("-"!==e[0])e.length%2==1?e="0"+e:e.match(/^[0-7]/)||(e="00"+e);else{var r=(e=e.substr(1)).length;r%2==1?r+=1:e.match(/^[0-7]/)||(r+=2);for(var n="",u=0;u<r;u++)n+="f";e=(e=(n=new s(n,16)).xor(t).add(s.ONE)).toString(16).replace(/^-/,"")}return e}(t)),r}return r(e,o),u(e,[{key:"getValue",value:function(){return this.v}}]),e}(),c=function(t){function e(t){var r;return n(this,e),(r=i(this,e)).t="30",r.asn1Array=t,r}return r(e,o),u(e,[{key:"getValue",value:function(){return this.v=this.asn1Array.map((function(t){return t.getEncodedHex()})).join(""),this.v}}]),e}();function a(t,e){return+t[e+2]<8?1:128&+t.substr(e+2,2)}function h(t,e){var r=a(t,e),n=t.substr(e+2,2*r);return n?(+n[0]<8?new s(n,16):new s(n.substr(2),16)).intValue():-1}function f(t,e){return e+2*(a(t,e)+1)}module.exports={encodeDer:function(t,e){var r=new l(t),n=new l(e);return new c([r,n]).getEncodedHex()},decodeDer:function(t){var e=f(t,0),r=f(t,e),n=h(t,e),u=t.substr(r,2*n),i=r+u.length,o=f(t,i),l=h(t,i),c=t.substr(o,2*l);return{r:new s(u,16),s:new s(c,16)}}};
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/sm2/asn1.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/sm2/ec.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/classCallCheck"),i=require("../../../@babel/runtime/helpers/createClass"),e=require("./jsbn.js").BigInteger,n=new e("3"),s=function(){function e(i,n){t(this,e),this.x=n,this.q=i}return i(e,[{key:"equals",value:function(t){return t===this||this.q.equals(t.q)&&this.x.equals(t.x)}},{key:"toBigInteger",value:function(){return this.x}},{key:"negate",value:function(){return new e(this.q,this.x.negate().mod(this.q))}},{key:"add",value:function(t){return new e(this.q,this.x.add(t.toBigInteger()).mod(this.q))}},{key:"subtract",value:function(t){return new e(this.q,this.x.subtract(t.toBigInteger()).mod(this.q))}},{key:"multiply",value:function(t){return new e(this.q,this.x.multiply(t.toBigInteger()).mod(this.q))}},{key:"divide",value:function(t){return new e(this.q,this.x.multiply(t.toBigInteger().modInverse(this.q)).mod(this.q))}},{key:"square",value:function(){return new e(this.q,this.x.square().mod(this.q))}}]),e}(),u=function(){function s(i,n,u,r){t(this,s),this.curve=i,this.x=n,this.y=u,this.z=null==r?e.ONE:r,this.zinv=null}return i(s,[{key:"getX",value:function(){return null===this.zinv&&(this.zinv=this.z.modInverse(this.curve.q)),this.curve.fromBigInteger(this.x.toBigInteger().multiply(this.zinv).mod(this.curve.q))}},{key:"getY",value:function(){return null===this.zinv&&(this.zinv=this.z.modInverse(this.curve.q)),this.curve.fromBigInteger(this.y.toBigInteger().multiply(this.zinv).mod(this.curve.q))}},{key:"equals",value:function(t){return t===this||(this.isInfinity()?t.isInfinity():t.isInfinity()?this.isInfinity():!!t.y.toBigInteger().multiply(this.z).subtract(this.y.toBigInteger().multiply(t.z)).mod(this.curve.q).equals(e.ZERO)&&t.x.toBigInteger().multiply(this.z).subtract(this.x.toBigInteger().multiply(t.z)).mod(this.curve.q).equals(e.ZERO))}},{key:"isInfinity",value:function(){return null===this.x&&null===this.y||this.z.equals(e.ZERO)&&!this.y.toBigInteger().equals(e.ZERO)}},{key:"negate",value:function(){return new s(this.curve,this.x,this.y.negate(),this.z)}},{key:"add",value:function(t){if(this.isInfinity())return t;if(t.isInfinity())return this;var i=this.x.toBigInteger(),n=this.y.toBigInteger(),u=this.z,r=t.x.toBigInteger(),l=t.y.toBigInteger(),h=t.z,o=this.curve.q,a=i.multiply(h).mod(o),m=r.multiply(u).mod(o),y=a.subtract(m),g=n.multiply(h).mod(o),c=l.multiply(u).mod(o),f=g.subtract(c);if(e.ZERO.equals(y))return e.ZERO.equals(f)?this.twice():this.curve.infinity;var v=a.add(m),q=u.multiply(h).mod(o),d=y.square().mod(o),I=y.multiply(d).mod(o),p=q.multiply(f.square()).subtract(v.multiply(d)).mod(o),B=y.multiply(p).mod(o),b=f.multiply(d.multiply(a).subtract(p)).subtract(g.multiply(I)).mod(o),x=I.multiply(q).mod(o);return new s(this.curve,this.curve.fromBigInteger(B),this.curve.fromBigInteger(b),x)}},{key:"twice",value:function(){if(this.isInfinity())return this;if(!this.y.toBigInteger().signum())return this.curve.infinity;var t=this.x.toBigInteger(),i=this.y.toBigInteger(),e=this.z,u=this.curve.q,r=this.curve.a.toBigInteger(),l=t.square().multiply(n).add(r.multiply(e.square())).mod(u),h=i.shiftLeft(1).multiply(e).mod(u),o=i.square().mod(u),a=o.multiply(t).multiply(e).mod(u),m=h.square().mod(u),y=l.square().subtract(a.shiftLeft(3)).mod(u),g=h.multiply(y).mod(u),c=l.multiply(a.shiftLeft(2).subtract(y)).subtract(m.shiftLeft(1).multiply(o)).mod(u),f=h.multiply(m).mod(u);return new s(this.curve,this.curve.fromBigInteger(g),this.curve.fromBigInteger(c),f)}},{key:"multiply",value:function(t){if(this.isInfinity())return this;if(!t.signum())return this.curve.infinity;for(var i=t.multiply(n),e=this.negate(),s=this,u=i.bitLength()-2;u>0;u--){s=s.twice();var r=i.testBit(u);r!==t.testBit(u)&&(s=s.add(r?this:e))}return s}}]),s}(),r=function(){function n(i,e,s){t(this,n),this.q=i,this.a=this.fromBigInteger(e),this.b=this.fromBigInteger(s),this.infinity=new u(this,null,null)}return i(n,[{key:"equals",value:function(t){return t===this||this.q.equals(t.q)&&this.a.equals(t.a)&&this.b.equals(t.b)}},{key:"fromBigInteger",value:function(t){return new s(this.q,t)}},{key:"decodePointHex",value:function(t){switch(parseInt(t.substr(0,2),16)){case 0:return this.infinity;case 2:case 3:return null;case 4:case 6:case 7:var i=(t.length-2)/2,n=t.substr(2,i),s=t.substr(i+2,i);return new u(this,this.fromBigInteger(new e(n,16)),this.fromBigInteger(new e(s,16)));default:return null}}}]),n}();module.exports={ECPointFp:u,ECCurveFp:r};
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/sm2/ec.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/sm2/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("./jsbn.js").BigInteger,r=require("./asn1.js"),a=r.encodeDer,n=r.decodeDer,o=require("./utils.js"),i=require("./sm3.js"),u=o.generateEcparam(),l=u.G,g=u.curve,d=u.n;function s(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"1234567812345678";r=o.utf8ToHex(r);var a=o.leftPad(l.curve.a.toBigInteger().toRadix(16),64),n=o.leftPad(l.curve.b.toBigInteger().toRadix(16),64),u=o.leftPad(l.getX().toBigInteger().toRadix(16),64),g=o.leftPad(l.getY().toBigInteger().toRadix(16),64);t.length>128&&(t=t.substr(2,128));var d=t.substr(0,64),s=t.substr(64,64),y=o.hexToArray(r+a+n+u+g+d+s),c=4*r.length;y.unshift(255&c),y.unshift(c>>8&255);var v=i(y);return o.arrayToHex(i(v.concat(o.hexToArray(e))))}function y(e){var r=l.multiply(new t(e,16));return"04"+o.leftPad(r.getX().toBigInteger().toString(16),64)+o.leftPad(r.getY().toBigInteger().toString(16),64)}function c(){var e=o.generateKeyPairHex(),r=g.decodePointHex(e.publicKey);return e.k=new t(e.privateKey,16),e.x1=r.getX().toBigInteger(),e}module.exports={generateKeyPairHex:o.generateKeyPairHex,doEncrypt:function(r,a){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1;r="string"==typeof r?o.hexToArray(o.utf8ToHex(r)):Array.prototype.slice.call(r),a=o.getGlobalCurve().decodePointHex(a);var u=o.generateKeyPairHex(),l=new t(u.privateKey,16),g=u.publicKey;g.length>128&&(g=g.substr(g.length-128));var d=a.multiply(l),s=o.hexToArray(o.leftPad(d.getX().toBigInteger().toRadix(16),64)),y=o.hexToArray(o.leftPad(d.getY().toBigInteger().toRadix(16),64)),c=o.arrayToHex(i([].concat(s,r,y))),v=1,f=0,x=[],h=[].concat(s,y),p=function(){x=i([].concat(e(h),[v>>24&255,v>>16&255,v>>8&255,255&v])),v++,f=0};p();for(var b=0,P=r.length;b<P;b++)f===x.length&&p(),r[b]^=255&x[f++];var T=o.arrayToHex(r);return 0===n?g+T+c:g+c+T},doDecrypt:function(r,a){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1,u=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{},l=u.output,g=void 0===l?"string":l;a=new t(a,16);var d=r.substr(128,64),s=r.substr(192);0===n&&(d=r.substr(r.length-64),s=r.substr(128,r.length-128-64));var y=o.hexToArray(s),c=o.getGlobalCurve().decodePointHex("04"+r.substr(0,128)),v=c.multiply(a),f=o.hexToArray(o.leftPad(v.getX().toBigInteger().toRadix(16),64)),x=o.hexToArray(o.leftPad(v.getY().toBigInteger().toRadix(16),64)),h=1,p=0,b=[],P=[].concat(f,x),T=function(){b=i([].concat(e(P),[h>>24&255,h>>16&255,h>>8&255,255&h])),h++,p=0};T();for(var H=0,m=y.length;H<m;H++)p===b.length&&T(),y[H]^=255&b[p++];var I=o.arrayToHex(i([].concat(f,y,x)));return I===d?"array"===g?y:o.arrayToUtf8(y):"array"===g?[]:""},doSignature:function(e,r){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},i=n.pointPool,u=n.der,l=n.hash,g=n.publicKey,v=n.userId,f="string"==typeof e?o.utf8ToHex(e):o.arrayToHex(e);l&&(f=s(f,g=g||y(r),v));var x=new t(r,16),h=new t(f,16),p=null,b=null,P=null;do{do{var T=void 0;p=(T=i&&i.length?i.pop():c()).k,b=h.add(T.x1).mod(d)}while(b.equals(t.ZERO)||b.add(p).equals(d));P=x.add(t.ONE).modInverse(d).multiply(p.subtract(b.multiply(x))).mod(d)}while(P.equals(t.ZERO));return u?a(b,P):o.leftPad(b.toString(16),64)+o.leftPad(P.toString(16),64)},doVerifySignature:function(e,r,a){var i,u,y=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{},c=y.der,v=y.hash,f=y.userId,x="string"==typeof e?o.utf8ToHex(e):o.arrayToHex(e);if(v&&(x=s(x,a,f)),c){var h=n(r);i=h.r,u=h.s}else i=new t(r.substring(0,64),16),u=new t(r.substring(64),16);var p=g.decodePointHex(a),b=new t(x,16),P=i.add(u).mod(d);if(P.equals(t.ZERO))return!1;var T=l.multiply(u).add(p.multiply(P)),H=b.add(T.getX().toBigInteger()).mod(d);return i.equals(H)},getPoint:c,verifyPublicKey:o.verifyPublicKey};
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/sm2/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/sm2/jsbn.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(function(){var t;function i(t,i,o){null!=t&&("number"==typeof t?this.fromNumber(t,i,o):null==i&&"string"!=typeof t?this.fromString(t,256):this.fromString(t,i))}function o(){return new i(null)}var r="undefined"!=typeof navigator;r&&"Microsoft Internet Explorer"==navigator.appName?(i.prototype.am=function(t,i,o,r,s,e){for(var h=32767&i,n=i>>15;--e>=0;){var f=32767&this[t],u=this[t++]>>15,p=n*f+u*h;s=((f=h*f+((32767&p)<<15)+o[r]+(1073741823&s))>>>30)+(p>>>15)+n*u+(s>>>30),o[r++]=1073741823&f}return s},t=30):r&&"Netscape"!=navigator.appName?(i.prototype.am=function(t,i,o,r,s,e){for(;--e>=0;){var h=i*this[t++]+o[r]+s;s=Math.floor(h/67108864),o[r++]=67108863&h}return s},t=26):(i.prototype.am=function(t,i,o,r,s,e){for(var h=16383&i,n=i>>14;--e>=0;){var f=16383&this[t],u=this[t++]>>14,p=n*f+u*h;s=((f=h*f+((16383&p)<<14)+o[r]+s)>>28)+(p>>14)+n*u,o[r++]=268435455&f}return s},t=28),i.prototype.DB=t,i.prototype.DM=(1<<t)-1,i.prototype.DV=1<<t;i.prototype.FV=Math.pow(2,52),i.prototype.F1=52-t,i.prototype.F2=2*t-52;var s,e,h=new Array;for(s="0".charCodeAt(0),e=0;e<=9;++e)h[s++]=e;for(s="a".charCodeAt(0),e=10;e<36;++e)h[s++]=e;for(s="A".charCodeAt(0),e=10;e<36;++e)h[s++]=e;function n(t){return"0123456789abcdefghijklmnopqrstuvwxyz".charAt(t)}function f(t,i){var o=h[t.charCodeAt(i)];return null==o?-1:o}function u(t){var i=o();return i.fromInt(t),i}function p(t){var i,o=1;return 0!=(i=t>>>16)&&(t=i,o+=16),0!=(i=t>>8)&&(t=i,o+=8),0!=(i=t>>4)&&(t=i,o+=4),0!=(i=t>>2)&&(t=i,o+=2),0!=(i=t>>1)&&(t=i,o+=1),o}function a(t){this.m=t}function c(t){this.m=t,this.mp=t.invDigit(),this.mpl=32767&this.mp,this.mph=this.mp>>15,this.um=(1<<t.DB-15)-1,this.mt2=2*t.t}function m(t,i){return t&i}function l(t,i){return t|i}function v(t,i){return t^i}function T(t,i){return t&~i}function y(t){if(0==t)return-1;var i=0;return 0==(65535&t)&&(t>>=16,i+=16),0==(255&t)&&(t>>=8,i+=8),0==(15&t)&&(t>>=4,i+=4),0==(3&t)&&(t>>=2,i+=2),0==(1&t)&&++i,i}function d(t){for(var i=0;0!=t;)t&=t-1,++i;return i}function D(){}function g(t){return t}function b(t){this.r2=o(),this.q3=o(),i.ONE.dlShiftTo(2*t.t,this.r2),this.mu=this.r2.divide(t),this.m=t}a.prototype.convert=function(t){return t.s<0||t.compareTo(this.m)>=0?t.mod(this.m):t},a.prototype.revert=function(t){return t},a.prototype.reduce=function(t){t.divRemTo(this.m,null,t)},a.prototype.mulTo=function(t,i,o){t.multiplyTo(i,o),this.reduce(o)},a.prototype.sqrTo=function(t,i){t.squareTo(i),this.reduce(i)},c.prototype.convert=function(t){var r=o();return t.abs().dlShiftTo(this.m.t,r),r.divRemTo(this.m,null,r),t.s<0&&r.compareTo(i.ZERO)>0&&this.m.subTo(r,r),r},c.prototype.revert=function(t){var i=o();return t.copyTo(i),this.reduce(i),i},c.prototype.reduce=function(t){for(;t.t<=this.mt2;)t[t.t++]=0;for(var i=0;i<this.m.t;++i){var o=32767&t[i],r=o*this.mpl+((o*this.mph+(t[i]>>15)*this.mpl&this.um)<<15)&t.DM;for(t[o=i+this.m.t]+=this.m.am(0,r,t,i,0,this.m.t);t[o]>=t.DV;)t[o]-=t.DV,t[++o]++}t.clamp(),t.drShiftTo(this.m.t,t),t.compareTo(this.m)>=0&&t.subTo(this.m,t)},c.prototype.mulTo=function(t,i,o){t.multiplyTo(i,o),this.reduce(o)},c.prototype.sqrTo=function(t,i){t.squareTo(i),this.reduce(i)},i.prototype.copyTo=function(t){for(var i=this.t-1;i>=0;--i)t[i]=this[i];t.t=this.t,t.s=this.s},i.prototype.fromInt=function(t){this.t=1,this.s=t<0?-1:0,t>0?this[0]=t:t<-1?this[0]=t+this.DV:this.t=0},i.prototype.fromString=function(t,o){var r;if(16==o)r=4;else if(8==o)r=3;else if(256==o)r=8;else if(2==o)r=1;else if(32==o)r=5;else{if(4!=o)return void this.fromRadix(t,o);r=2}this.t=0,this.s=0;for(var s=t.length,e=!1,h=0;--s>=0;){var n=8==r?255&t[s]:f(t,s);n<0?"-"==t.charAt(s)&&(e=!0):(e=!1,0==h?this[this.t++]=n:h+r>this.DB?(this[this.t-1]|=(n&(1<<this.DB-h)-1)<<h,this[this.t++]=n>>this.DB-h):this[this.t-1]|=n<<h,(h+=r)>=this.DB&&(h-=this.DB))}8==r&&0!=(128&t[0])&&(this.s=-1,h>0&&(this[this.t-1]|=(1<<this.DB-h)-1<<h)),this.clamp(),e&&i.ZERO.subTo(this,this)},i.prototype.clamp=function(){for(var t=this.s&this.DM;this.t>0&&this[this.t-1]==t;)--this.t},i.prototype.dlShiftTo=function(t,i){var o;for(o=this.t-1;o>=0;--o)i[o+t]=this[o];for(o=t-1;o>=0;--o)i[o]=0;i.t=this.t+t,i.s=this.s},i.prototype.drShiftTo=function(t,i){for(var o=t;o<this.t;++o)i[o-t]=this[o];i.t=Math.max(this.t-t,0),i.s=this.s},i.prototype.lShiftTo=function(t,i){var o,r=t%this.DB,s=this.DB-r,e=Math.floor(t/this.DB),h=this.s<<r&this.DM;for(o=this.t-1;o>=0;--o)i[o+e+1]=this[o]>>s|h,h=(this[o]&(1<<s)-1)<<r;for(o=e-1;o>=0;--o)i[o]=0;i[e]=h,i.t=this.t+e+1,i.s=this.s,i.clamp()},i.prototype.rShiftTo=function(t,i){i.s=this.s;var o=Math.floor(t/this.DB);if(o>=this.t)i.t=0;else{var r=t%this.DB,s=this.DB-r,e=(1<<r)-1;i[0]=this[o]>>r;for(var h=o+1;h<this.t;++h)i[h-o-1]|=(this[h]&e)<<s,i[h-o]=this[h]>>r;r>0&&(i[this.t-o-1]|=(this.s&e)<<s),i.t=this.t-o,i.clamp()}},i.prototype.subTo=function(t,i){for(var o=0,r=0,s=Math.min(t.t,this.t);o<s;)r+=this[o]-t[o],i[o++]=r&this.DM,r>>=this.DB;if(t.t<this.t){for(r-=t.s;o<this.t;)r+=this[o],i[o++]=r&this.DM,r>>=this.DB;r+=this.s}else{for(r+=this.s;o<t.t;)r-=t[o],i[o++]=r&this.DM,r>>=this.DB;r-=t.s}i.s=r<0?-1:0,r<-1?i[o++]=this.DV+r:r>0&&(i[o++]=r),i.t=o,i.clamp()},i.prototype.multiplyTo=function(t,o){var r=this.abs(),s=t.abs(),e=r.t;for(o.t=e+s.t;--e>=0;)o[e]=0;for(e=0;e<s.t;++e)o[e+r.t]=r.am(0,s[e],o,e,0,r.t);o.s=0,o.clamp(),this.s!=t.s&&i.ZERO.subTo(o,o)},i.prototype.squareTo=function(t){for(var i=this.abs(),o=t.t=2*i.t;--o>=0;)t[o]=0;for(o=0;o<i.t-1;++o){var r=i.am(o,i[o],t,2*o,0,1);(t[o+i.t]+=i.am(o+1,2*i[o],t,2*o+1,r,i.t-o-1))>=i.DV&&(t[o+i.t]-=i.DV,t[o+i.t+1]=1)}t.t>0&&(t[t.t-1]+=i.am(o,i[o],t,2*o,0,1)),t.s=0,t.clamp()},i.prototype.divRemTo=function(t,r,s){var e=t.abs();if(!(e.t<=0)){var h=this.abs();if(h.t<e.t)return null!=r&&r.fromInt(0),void(null!=s&&this.copyTo(s));null==s&&(s=o());var n=o(),f=this.s,u=t.s,a=this.DB-p(e[e.t-1]);a>0?(e.lShiftTo(a,n),h.lShiftTo(a,s)):(e.copyTo(n),h.copyTo(s));var c=n.t,m=n[c-1];if(0!=m){var l=m*(1<<this.F1)+(c>1?n[c-2]>>this.F2:0),v=this.FV/l,T=(1<<this.F1)/l,y=1<<this.F2,d=s.t,D=d-c,g=null==r?o():r;for(n.dlShiftTo(D,g),s.compareTo(g)>=0&&(s[s.t++]=1,s.subTo(g,s)),i.ONE.dlShiftTo(c,g),g.subTo(n,n);n.t<c;)n[n.t++]=0;for(;--D>=0;){var b=s[--d]==m?this.DM:Math.floor(s[d]*v+(s[d-1]+y)*T);if((s[d]+=n.am(0,b,s,D,0,c))<b)for(n.dlShiftTo(D,g),s.subTo(g,s);s[d]<--b;)s.subTo(g,s)}null!=r&&(s.drShiftTo(c,r),f!=u&&i.ZERO.subTo(r,r)),s.t=c,s.clamp(),a>0&&s.rShiftTo(a,s),f<0&&i.ZERO.subTo(s,s)}}},i.prototype.invDigit=function(){if(this.t<1)return 0;var t=this[0];if(0==(1&t))return 0;var i=3&t;return(i=(i=(i=(i=i*(2-(15&t)*i)&15)*(2-(255&t)*i)&255)*(2-((65535&t)*i&65535))&65535)*(2-t*i%this.DV)%this.DV)>0?this.DV-i:-i},i.prototype.isEven=function(){return 0==(this.t>0?1&this[0]:this.s)},i.prototype.exp=function(t,r){if(t>4294967295||t<1)return i.ONE;var s=o(),e=o(),h=r.convert(this),n=p(t)-1;for(h.copyTo(s);--n>=0;)if(r.sqrTo(s,e),(t&1<<n)>0)r.mulTo(e,h,s);else{var f=s;s=e,e=f}return r.revert(s)},i.prototype.toString=function(t){if(this.s<0)return"-"+this.negate().toString(t);var i;if(16==t)i=4;else if(8==t)i=3;else if(2==t)i=1;else if(32==t)i=5;else{if(4!=t)return this.toRadix(t);i=2}var o,r=(1<<i)-1,s=!1,e="",h=this.t,f=this.DB-h*this.DB%i;if(h-- >0)for(f<this.DB&&(o=this[h]>>f)>0&&(s=!0,e=n(o));h>=0;)f<i?(o=(this[h]&(1<<f)-1)<<i-f,o|=this[--h]>>(f+=this.DB-i)):(o=this[h]>>(f-=i)&r,f<=0&&(f+=this.DB,--h)),o>0&&(s=!0),s&&(e+=n(o));return s?e:"0"},i.prototype.negate=function(){var t=o();return i.ZERO.subTo(this,t),t},i.prototype.abs=function(){return this.s<0?this.negate():this},i.prototype.compareTo=function(t){var i=this.s-t.s;if(0!=i)return i;var o=this.t;if(0!=(i=o-t.t))return this.s<0?-i:i;for(;--o>=0;)if(0!=(i=this[o]-t[o]))return i;return 0},i.prototype.bitLength=function(){return this.t<=0?0:this.DB*(this.t-1)+p(this[this.t-1]^this.s&this.DM)},i.prototype.mod=function(t){var r=o();return this.abs().divRemTo(t,null,r),this.s<0&&r.compareTo(i.ZERO)>0&&t.subTo(r,r),r},i.prototype.modPowInt=function(t,i){var o;return o=t<256||i.isEven()?new a(i):new c(i),this.exp(t,o)},i.ZERO=u(0),i.ONE=u(1),D.prototype.convert=g,D.prototype.revert=g,D.prototype.mulTo=function(t,i,o){t.multiplyTo(i,o)},D.prototype.sqrTo=function(t,i){t.squareTo(i)},b.prototype.convert=function(t){if(t.s<0||t.t>2*this.m.t)return t.mod(this.m);if(t.compareTo(this.m)<0)return t;var i=o();return t.copyTo(i),this.reduce(i),i},b.prototype.revert=function(t){return t},b.prototype.reduce=function(t){for(t.drShiftTo(this.m.t-1,this.r2),t.t>this.m.t+1&&(t.t=this.m.t+1,t.clamp()),this.mu.multiplyUpperTo(this.r2,this.m.t+1,this.q3),this.m.multiplyLowerTo(this.q3,this.m.t+1,this.r2);t.compareTo(this.r2)<0;)t.dAddOffset(1,this.m.t+1);for(t.subTo(this.r2,t);t.compareTo(this.m)>=0;)t.subTo(this.m,t)},b.prototype.mulTo=function(t,i,o){t.multiplyTo(i,o),this.reduce(o)},b.prototype.sqrTo=function(t,i){t.squareTo(i),this.reduce(i)};var S,B,w,M=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997],E=(1<<26)/M[M.length-1];function R(){var t;t=(new Date).getTime(),B[w++]^=255&t,B[w++]^=t>>8&255,B[w++]^=t>>16&255,B[w++]^=t>>24&255,w>=L&&(w-=L)}if(i.prototype.chunkSize=function(t){return Math.floor(Math.LN2*this.DB/Math.log(t))},i.prototype.toRadix=function(t){if(null==t&&(t=10),0==this.signum()||t<2||t>36)return"0";var i=this.chunkSize(t),r=Math.pow(t,i),s=u(r),e=o(),h=o(),n="";for(this.divRemTo(s,e,h);e.signum()>0;)n=(r+h.intValue()).toString(t).substr(1)+n,e.divRemTo(s,e,h);return h.intValue().toString(t)+n},i.prototype.fromRadix=function(t,o){this.fromInt(0),null==o&&(o=10);for(var r=this.chunkSize(o),s=Math.pow(o,r),e=!1,h=0,n=0,u=0;u<t.length;++u){var p=f(t,u);p<0?"-"==t.charAt(u)&&0==this.signum()&&(e=!0):(n=o*n+p,++h>=r&&(this.dMultiply(s),this.dAddOffset(n,0),h=0,n=0))}h>0&&(this.dMultiply(Math.pow(o,h)),this.dAddOffset(n,0)),e&&i.ZERO.subTo(this,this)},i.prototype.fromNumber=function(t,o,r){if("number"==typeof o)if(t<2)this.fromInt(1);else for(this.fromNumber(t,r),this.testBit(t-1)||this.bitwiseTo(i.ONE.shiftLeft(t-1),l,this),this.isEven()&&this.dAddOffset(1,0);!this.isProbablePrime(o);)this.dAddOffset(2,0),this.bitLength()>t&&this.subTo(i.ONE.shiftLeft(t-1),this);else{var s=new Array,e=7&t;s.length=1+(t>>3),o.nextBytes(s),e>0?s[0]&=(1<<e)-1:s[0]=0,this.fromString(s,256)}},i.prototype.bitwiseTo=function(t,i,o){var r,s,e=Math.min(t.t,this.t);for(r=0;r<e;++r)o[r]=i(this[r],t[r]);if(t.t<this.t){for(s=t.s&this.DM,r=e;r<this.t;++r)o[r]=i(this[r],s);o.t=this.t}else{for(s=this.s&this.DM,r=e;r<t.t;++r)o[r]=i(s,t[r]);o.t=t.t}o.s=i(this.s,t.s),o.clamp()},i.prototype.changeBit=function(t,o){var r=i.ONE.shiftLeft(t);return this.bitwiseTo(r,o,r),r},i.prototype.addTo=function(t,i){for(var o=0,r=0,s=Math.min(t.t,this.t);o<s;)r+=this[o]+t[o],i[o++]=r&this.DM,r>>=this.DB;if(t.t<this.t){for(r+=t.s;o<this.t;)r+=this[o],i[o++]=r&this.DM,r>>=this.DB;r+=this.s}else{for(r+=this.s;o<t.t;)r+=t[o],i[o++]=r&this.DM,r>>=this.DB;r+=t.s}i.s=r<0?-1:0,r>0?i[o++]=r:r<-1&&(i[o++]=this.DV+r),i.t=o,i.clamp()},i.prototype.dMultiply=function(t){this[this.t]=this.am(0,t-1,this,0,0,this.t),++this.t,this.clamp()},i.prototype.dAddOffset=function(t,i){if(0!=t){for(;this.t<=i;)this[this.t++]=0;for(this[i]+=t;this[i]>=this.DV;)this[i]-=this.DV,++i>=this.t&&(this[this.t++]=0),++this[i]}},i.prototype.multiplyLowerTo=function(t,i,o){var r,s=Math.min(this.t+t.t,i);for(o.s=0,o.t=s;s>0;)o[--s]=0;for(r=o.t-this.t;s<r;++s)o[s+this.t]=this.am(0,t[s],o,s,0,this.t);for(r=Math.min(t.t,i);s<r;++s)this.am(0,t[s],o,s,0,i-s);o.clamp()},i.prototype.multiplyUpperTo=function(t,i,o){--i;var r=o.t=this.t+t.t-i;for(o.s=0;--r>=0;)o[r]=0;for(r=Math.max(i-this.t,0);r<t.t;++r)o[this.t+r-i]=this.am(i-r,t[r],o,0,0,this.t+r-i);o.clamp(),o.drShiftTo(1,o)},i.prototype.modInt=function(t){if(t<=0)return 0;var i=this.DV%t,o=this.s<0?t-1:0;if(this.t>0)if(0==i)o=this[0]%t;else for(var r=this.t-1;r>=0;--r)o=(i*o+this[r])%t;return o},i.prototype.millerRabin=function(t){var r=this.subtract(i.ONE),s=r.getLowestSetBit();if(s<=0)return!1;var e=r.shiftRight(s);(t=t+1>>1)>M.length&&(t=M.length);for(var h=o(),n=0;n<t;++n){h.fromInt(M[Math.floor(Math.random()*M.length)]);var f=h.modPow(e,this);if(0!=f.compareTo(i.ONE)&&0!=f.compareTo(r)){for(var u=1;u++<s&&0!=f.compareTo(r);)if(0==(f=f.modPowInt(2,this)).compareTo(i.ONE))return!1;if(0!=f.compareTo(r))return!1}}return!0},i.prototype.clone=function(){var t=o();return this.copyTo(t),t},i.prototype.intValue=function(){if(this.s<0){if(1==this.t)return this[0]-this.DV;if(0==this.t)return-1}else{if(1==this.t)return this[0];if(0==this.t)return 0}return(this[1]&(1<<32-this.DB)-1)<<this.DB|this[0]},i.prototype.byteValue=function(){return 0==this.t?this.s:this[0]<<24>>24},i.prototype.shortValue=function(){return 0==this.t?this.s:this[0]<<16>>16},i.prototype.signum=function(){return this.s<0?-1:this.t<=0||1==this.t&&this[0]<=0?0:1},i.prototype.toByteArray=function(){var t=this.t,i=new Array;i[0]=this.s;var o,r=this.DB-t*this.DB%8,s=0;if(t-- >0)for(r<this.DB&&(o=this[t]>>r)!=(this.s&this.DM)>>r&&(i[s++]=o|this.s<<this.DB-r);t>=0;)r<8?(o=(this[t]&(1<<r)-1)<<8-r,o|=this[--t]>>(r+=this.DB-8)):(o=this[t]>>(r-=8)&255,r<=0&&(r+=this.DB,--t)),0!=(128&o)&&(o|=-256),0==s&&(128&this.s)!=(128&o)&&++s,(s>0||o!=this.s)&&(i[s++]=o);return i},i.prototype.equals=function(t){return 0==this.compareTo(t)},i.prototype.min=function(t){return this.compareTo(t)<0?this:t},i.prototype.max=function(t){return this.compareTo(t)>0?this:t},i.prototype.and=function(t){var i=o();return this.bitwiseTo(t,m,i),i},i.prototype.or=function(t){var i=o();return this.bitwiseTo(t,l,i),i},i.prototype.xor=function(t){var i=o();return this.bitwiseTo(t,v,i),i},i.prototype.andNot=function(t){var i=o();return this.bitwiseTo(t,T,i),i},i.prototype.not=function(){for(var t=o(),i=0;i<this.t;++i)t[i]=this.DM&~this[i];return t.t=this.t,t.s=~this.s,t},i.prototype.shiftLeft=function(t){var i=o();return t<0?this.rShiftTo(-t,i):this.lShiftTo(t,i),i},i.prototype.shiftRight=function(t){var i=o();return t<0?this.lShiftTo(-t,i):this.rShiftTo(t,i),i},i.prototype.getLowestSetBit=function(){for(var t=0;t<this.t;++t)if(0!=this[t])return t*this.DB+y(this[t]);return this.s<0?this.t*this.DB:-1},i.prototype.bitCount=function(){for(var t=0,i=this.s&this.DM,o=0;o<this.t;++o)t+=d(this[o]^i);return t},i.prototype.testBit=function(t){var i=Math.floor(t/this.DB);return i>=this.t?0!=this.s:0!=(this[i]&1<<t%this.DB)},i.prototype.setBit=function(t){return this.changeBit(t,l)},i.prototype.clearBit=function(t){return this.changeBit(t,T)},i.prototype.flipBit=function(t){return this.changeBit(t,v)},i.prototype.add=function(t){var i=o();return this.addTo(t,i),i},i.prototype.subtract=function(t){var i=o();return this.subTo(t,i),i},i.prototype.multiply=function(t){var i=o();return this.multiplyTo(t,i),i},i.prototype.divide=function(t){var i=o();return this.divRemTo(t,i,null),i},i.prototype.remainder=function(t){var i=o();return this.divRemTo(t,null,i),i},i.prototype.divideAndRemainder=function(t){var i=o(),r=o();return this.divRemTo(t,i,r),new Array(i,r)},i.prototype.modPow=function(t,i){var r,s,e=t.bitLength(),h=u(1);if(e<=0)return h;r=e<18?1:e<48?3:e<144?4:e<768?5:6,s=e<8?new a(i):i.isEven()?new b(i):new c(i);var n=new Array,f=3,m=r-1,l=(1<<r)-1;if(n[1]=s.convert(this),r>1){var v=o();for(s.sqrTo(n[1],v);f<=l;)n[f]=o(),s.mulTo(v,n[f-2],n[f]),f+=2}var T,y,d=t.t-1,D=!0,g=o();for(e=p(t[d])-1;d>=0;){for(e>=m?T=t[d]>>e-m&l:(T=(t[d]&(1<<e+1)-1)<<m-e,d>0&&(T|=t[d-1]>>this.DB+e-m)),f=r;0==(1&T);)T>>=1,--f;if((e-=f)<0&&(e+=this.DB,--d),D)n[T].copyTo(h),D=!1;else{for(;f>1;)s.sqrTo(h,g),s.sqrTo(g,h),f-=2;f>0?s.sqrTo(h,g):(y=h,h=g,g=y),s.mulTo(g,n[T],h)}for(;d>=0&&0==(t[d]&1<<e);)s.sqrTo(h,g),y=h,h=g,g=y,--e<0&&(e=this.DB-1,--d)}return s.revert(h)},i.prototype.modInverse=function(t){var o=t.isEven();if(this.isEven()&&o||0==t.signum())return i.ZERO;for(var r=t.clone(),s=this.clone(),e=u(1),h=u(0),n=u(0),f=u(1);0!=r.signum();){for(;r.isEven();)r.rShiftTo(1,r),o?(e.isEven()&&h.isEven()||(e.addTo(this,e),h.subTo(t,h)),e.rShiftTo(1,e)):h.isEven()||h.subTo(t,h),h.rShiftTo(1,h);for(;s.isEven();)s.rShiftTo(1,s),o?(n.isEven()&&f.isEven()||(n.addTo(this,n),f.subTo(t,f)),n.rShiftTo(1,n)):f.isEven()||f.subTo(t,f),f.rShiftTo(1,f);r.compareTo(s)>=0?(r.subTo(s,r),o&&e.subTo(n,e),h.subTo(f,h)):(s.subTo(r,s),o&&n.subTo(e,n),f.subTo(h,f))}return 0!=s.compareTo(i.ONE)?i.ZERO:f.compareTo(t)>=0?f.subtract(t):f.signum()<0?(f.addTo(t,f),f.signum()<0?f.add(t):f):f},i.prototype.pow=function(t){return this.exp(t,new D)},i.prototype.gcd=function(t){var i=this.s<0?this.negate():this.clone(),o=t.s<0?t.negate():t.clone();if(i.compareTo(o)<0){var r=i;i=o,o=r}var s=i.getLowestSetBit(),e=o.getLowestSetBit();if(e<0)return i;for(s<e&&(e=s),e>0&&(i.rShiftTo(e,i),o.rShiftTo(e,o));i.signum()>0;)(s=i.getLowestSetBit())>0&&i.rShiftTo(s,i),(s=o.getLowestSetBit())>0&&o.rShiftTo(s,o),i.compareTo(o)>=0?(i.subTo(o,i),i.rShiftTo(1,i)):(o.subTo(i,o),o.rShiftTo(1,o));return e>0&&o.lShiftTo(e,o),o},i.prototype.isProbablePrime=function(t){var i,o=this.abs();if(1==o.t&&o[0]<=M[M.length-1]){for(i=0;i<M.length;++i)if(o[0]==M[i])return!0;return!1}if(o.isEven())return!1;for(i=1;i<M.length;){for(var r=M[i],s=i+1;s<M.length&&r<E;)r*=M[s++];for(r=o.modInt(r);i<s;)if(r%M[i++]==0)return!1}return o.millerRabin(t)},i.prototype.square=function(){var t=o();return this.squareTo(t),t},i.prototype.Barrett=b,null==B){var O;if(B=new Array,w=0,"undefined"!=typeof window&&window.crypto)if(window.crypto.getRandomValues){var A=new Uint8Array(32);for(window.crypto.getRandomValues(A),O=0;O<32;++O)B[w++]=A[O]}else if("Netscape"==navigator.appName&&navigator.appVersion<"5"){var V=window.crypto.random(32);for(O=0;O<V.length;++O)B[w++]=255&V.charCodeAt(O)}for(;w<L;)O=Math.floor(65536*Math.random()),B[w++]=O>>>8,B[w++]=255&O;w=0,R()}function q(){if(null==S){for(R(),(S=new x).init(B),w=0;w<B.length;++w)B[w]=0;w=0}return S.next()}function N(){}function x(){this.i=0,this.j=0,this.S=new Array}N.prototype.nextBytes=function(t){var i;for(i=0;i<t.length;++i)t[i]=q()},x.prototype.init=function(t){var i,o,r;for(i=0;i<256;++i)this.S[i]=i;for(o=0,i=0;i<256;++i)o=o+this.S[i]+t[i%t.length]&255,r=this.S[i],this.S[i]=this.S[o],this.S[o]=r;this.i=0,this.j=0},x.prototype.next=function(){var t;return this.i=this.i+1&255,this.j=this.j+this.S[this.i]&255,t=this.S[this.i],this.S[this.i]=this.S[this.j],this.S[this.j]=t,this.S[t+this.S[this.i]&255]};var L=256;i.SecureRandom=N,i.BigInteger=i,"undefined"!=typeof exports?exports=module.exports=i:(this.BigInteger=i,this.SecureRandom=N)}).call(void 0);
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/sm2/jsbn.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/sm2/sm3.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function r(r,n){for(var t=[],e=~~(n/8),o=n%8,u=0,c=r.length;u<c;u++)t[u]=(r[(u+e)%c]<<o&255)+(r[(u+e+1)%c]>>>8-o&255);return t}function n(r,n){for(var t=[],e=r.length-1;e>=0;e--)t[e]=255&(r[e]^n[e]);return t}function t(r,n){for(var t=[],e=r.length-1;e>=0;e--)t[e]=r[e]&n[e]&255;return t}function e(r,n){for(var t=[],e=r.length-1;e>=0;e--)t[e]=255&(r[e]|n[e]);return t}function o(r,n){for(var t=[],e=0,o=r.length-1;o>=0;o--){var u=r[o]+n[o]+e;u>255?(e=1,t[o]=255&u):(e=0,t[o]=255&u)}return t}function u(t){return n(n(t,r(t,9)),r(t,17))}function c(r,o,u,c){return c>=0&&c<=15?n(n(r,o),u):e(e(t(r,o),t(r,u)),t(o,u))}function a(r,o,u,c){return c>=0&&c<=15?n(n(r,o),u):e(t(r,o),t(function(r){for(var n=[],t=r.length-1;t>=0;t--)n[t]=255&~r[t];return n}(r),u))}function f(t,e){for(var f,i=[],l=[],s=0;s<16;s++){var v=4*s;i.push(e.slice(v,v+4))}for(var h=16;h<68;h++)i.push(n(n((f=n(n(i[h-16],i[h-9]),r(i[h-3],15)),n(n(f,r(f,15)),r(f,23))),r(i[h-13],7)),i[h-6]));for(var g=0;g<64;g++)l.push(n(i[g],i[g+4]));for(var p,b,I,d,m=[121,204,69,25],w=[122,135,157,138],x=t.slice(0,4),y=t.slice(4,8),A=t.slice(8,12),S=t.slice(12,16),j=t.slice(16,20),k=t.slice(20,24),q=t.slice(24,28),z=t.slice(28,32),B=0;B<64;B++){var C=B>=0&&B<=15?m:w;b=n(p=r(o(o(r(x,12),j),r(C,B)),7),r(x,12)),I=o(o(o(c(x,y,A,B),S),b),l[B]),d=o(o(o(a(j,k,q,B),z),p),i[B]),S=A,A=r(y,9),y=x,x=I,z=q,q=r(k,19),k=j,j=u(d)}return n([].concat(x,y,A,S,j,k,q,z),t)}module.exports=function(r){var n=8*r.length,t=n%512;t=t>=448?512-t%448-1:448-t-1;for(var e=new Array((t-7)/8),o=0,u=e.length;o<u;o++)e[o]=0;var c=[];n=n.toString(2);for(var a=7;a>=0;a--)if(n.length>8){var i=n.length-8;c[a]=parseInt(n.substr(i),2),n=n.substr(0,i)}else n.length>0?(c[a]=parseInt(n,2),n=""):c[a]=0;for(var l=[].concat(r,[128],e,c),s=l.length/64,v=[115,128,22,111,73,20,178,185,23,36,66,215,218,138,6,0,169,111,48,188,22,49,56,170,227,141,238,77,176,251,14,78],h=0;h<s;h++){var g=64*h;v=f(v,l.slice(g,g+64))}return v};
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/sm2/sm3.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/sm2/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var F=require("./jsbn.js"),e=F.BigInteger,r=F.SecureRandom,n=require("./ec.js").ECCurveFp,t=new r,o=g(),a=o.curve,u=o.G,i=o.n;function g(){var F=new e("FFFFFFFEFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF00000000FFFFFFFFFFFFFFFF",16),r=new e("FFFFFFFEFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF00000000FFFFFFFFFFFFFFFC",16),t=new e("28E9FA9E9D9F5E344D5A9E4BCF6509A7F39789F515AB8F92DDBCBD414D940E93",16),o=new n(F,r,t),a=o.decodePointHex("0432C4AE2C1F1981195F9904466A39C9948FE30BBFF2660BE1715A4589334C74C7BC3736A2F4F6779C59BDCEE36B692153D0A9877CC62A474002DF32E52139F0A0");return{curve:o,G:a,n:new e("FFFFFFFEFFFFFFFFFFFFFFFFFFFFFFFF7203DF6B21C6052B53BBF40939D54123",16)}}function c(F,e){return F.length>=e?F:new Array(e-F.length+1).join("0")+F}module.exports={getGlobalCurve:function(){return a},generateEcparam:g,generateKeyPairHex:function(F,r,n){var o=(F?new e(F,r,n):new e(i.bitLength(),t)).mod(i.subtract(e.ONE)).add(e.ONE),a=c(o.toString(16),64),g=u.multiply(o);return{privateKey:a,publicKey:"04"+c(g.getX().toBigInteger().toString(16),64)+c(g.getY().toBigInteger().toString(16),64)}},utf8ToHex:function(F){for(var e=(F=unescape(encodeURIComponent(F))).length,r=[],n=0;n<e;n++)r[n>>>2]|=(255&F.charCodeAt(n))<<24-n%4*8;for(var t=[],o=0;o<e;o++){var a=r[o>>>2]>>>24-o%4*8&255;t.push((a>>>4).toString(16)),t.push((15&a).toString(16))}return t.join("")},leftPad:c,arrayToHex:function(F){return F.map((function(F){return 1===(F=F.toString(16)).length?"0"+F:F})).join("")},arrayToUtf8:function(F){for(var e=[],r=0,n=0;n<2*F.length;n+=2)e[n>>>3]|=parseInt(F[r],10)<<24-n%8*4,r++;try{for(var t=[],o=0;o<F.length;o++){var a=e[o>>>2]>>>24-o%4*8&255;t.push(String.fromCharCode(a))}return decodeURIComponent(escape(t.join("")))}catch(F){throw new Error("Malformed UTF-8 data")}},hexToArray:function(F){var e=[],r=F.length;r%2!=0&&(F=c(F,r+1)),r=F.length;for(var n=0;n<r;n+=2)e.push(parseInt(F.substr(n,2),16));return e},verifyPublicKey:function(F){var e=a.decodePointHex(F);if(!e)return!1;var r=e.getX();return e.getY().square().equals(r.multiply(r.square()).add(r.multiply(a.a)).add(a.b))}};
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/sm2/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../@babel/runtime/helpers/createForOfIteratorHelper"),n=require("../../@babel/runtime/helpers/objectSpread2"),r=require("../../@babel/runtime/helpers/typeof"),a=require("../../@babel/runtime/helpers/classCallCheck"),i=require("../../@babel/runtime/helpers/createClass"),o=e(require("./constants.js")),u=e(require("./env.js")),c=getApp(),l=function(){function e(){a(this,e)}return i(e,[{key:"getProp",value:function(e,t,n){var r=null==e?void 0:this.getItem(e,t);return void 0===r?n:r}},{key:"getItem",value:function(e,t){for(var n=t.length,r=0;null!=e&&r<n;)e=e[t[r++]];return r&&r===n?e:void 0}},{key:"isObject",value:function(e){return null!==e&&"object"===r(e)}},{key:"isValidObject",value:function(e){return this.isObject(e)&&void 0!==e&&Object.keys(e).length>0}},{key:"formatError",value:function(e){return e&&this.isObject(e)?n({name:e.name||"",message:e.message||""},e):{raw_error:e}}},{key:"stringify",value:function(e){return Object.keys(e).map((function(t){return t+"="+encodeURIComponent(e[t]||"")})).join("&")}},{key:"urlParse",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",n={},r=e.indexOf("?"),a=e.substr(r+1);if(-1!=r){var i,o=a.split("&"),u=t(o);try{for(u.s();!(i=u.n()).done;){var c=i.value,l=c.split("=");n[l[0]]=l[1]}}catch(e){u.e(e)}finally{u.f()}}return n}},{key:"getOrigin",value:function(e){var t="https://npay.meituan.com";if((e=e||u.default.envRuntime)===o.default.ENV_RUNTIME.test){var n=u.default.swimlane?"".concat(u.default.swimlane,"-sl-"):"";t="http://".concat(n,"stable.pay.test.sankuai.com")}else e===o.default.ENV_RUNTIME.staging&&(t="https://stable-pay.st.meituan.com");return t}},{key:"atob",value:function(e){for(var t,n,r,a,i,o,u="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",c="",l=0;l<e.length;)t=u.indexOf(e.charAt(l++))<<2|(a=u.indexOf(e.charAt(l++)))>>4,n=(15&a)<<4|(i=u.indexOf(e.charAt(l++)))>>2,r=(3&i)<<6|(o=u.indexOf(e.charAt(l++))),c+=String.fromCharCode(t),64!=i&&(c+=String.fromCharCode(n)),64!=o&&(c+=String.fromCharCode(r));return c}},{key:"getFingerPrint",value:function(){return new Promise((function(e,t){try{c.finger.then((function(t){t.finger.g((function(t){e(t||"")}))})).catch((function(e){t(e)}))}catch(e){t(e)}}))}},{key:"formatVerifyUrl",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=getApp().globalData,n="".concat(u.default.merchantQueryParams.rootPath||"","/finance-pay/pages/h5/index"),r=t.uuid,a=t.location,i=void 0===a?{}:a,o="".concat(i.orig_latitude||i.latitude||0,"_").concat(i.orig_longitude||i.longitude||0),c=e.url;return("publicVerify"===e.action||"jumpAndPay"===e.action||e.toastBeforeVerify)&&(c="".concat(this.getOrigin(),"/passverify-web/index-wx.html?nb_uuid=").concat(r,"&latlng=").concat(o,"&hideHeader=true&action=").concat(e.action||"publicVerify"),e.publicVerifyData&&(c+="&publicVerifyData=".concat(encodeURIComponent(JSON.stringify(e.publicVerifyData)))),"jumpAndPay"===e.action&&e.url&&(c+="&riskUrl=".concat(encodeURIComponent(e.url)))),/^http/.test(c)?(c+=-1===c.indexOf("?")?"?token=".concat(t.token):"&token=".concat(t.token),"".concat(n,"?weburl=").concat(encodeURIComponent(c))):c}}]),e}();exports.default=new l;
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/pages/cashier/components/countdown-class/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../../../@babel/runtime/helpers/classCallCheck"),e=require("../../../../../@babel/runtime/helpers/createClass"),o=function(){function o(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:function(){},c=arguments.length>3&&void 0!==arguments[3]?arguments[3]:function(){};t(this,o),this.totalTime=0,this.startTime=0,this.countdownTimer=0,this.timeoutCallback=void 0,this.countCallback=void 0,this.totalTime=1e3*(i-e),this.startTime=Date.now(),this.timeoutCallback=a,this.countCallback=c,this.init()}return e(o,[{key:"init",value:function(){this.clock(0)}},{key:"clock",value:function(t){var e=this;this.countdownTimer=setTimeout((function(){var t=Date.now()-e.startTime,o=e.totalTime-t;o<=0?e.timeoutCallback():(e.countCallback(e.getText(o)),e.clock(1e3-t%1e3))}),t)}},{key:"getText",value:function(t){var e=t;e/=1e3;var o=Math.floor(e%60),i=Math.floor(e/60%60),a=Math.floor(e/3600%60),c="".concat(Math.floor(a/10)).concat(Math.floor(a%10),":");return"".concat(a>0?c:"").concat(Math.floor(i/10)).concat(i%10,":").concat(Math.floor(o/10)).concat(o%10)}},{key:"clearTimer",value:function(){clearTimeout(this.countdownTimer)}}]),o}();exports.default=o;
},{isPage:false,isComponent:false,currentFile:'finance-pay/pages/cashier/components/countdown-class/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/pages/cashier/components/ecny-pay-class/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var r=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../../@babel/runtime/helpers/classCallCheck"),i=require("../../../../../@babel/runtime/helpers/createClass"),a=require("../../../../business/encrypt.js"),s=e(require("../../../../common/ajax.js")),n=e(require("../../../../common/env.js")),u=e(require("../../../../common/constants.js")),c=e(require("../../../../common/util.js")),o=u.default.VERIFY_PARAMS,l=function(){function e(){t(this,e),this.payFail=function(){},this.paySuccess=function(){}}return i(e,[{key:"startPay",value:function(e,t,i){var u=this;this.paySuccess=t,this.payFail=i;var l=(0,a.encrypt)(e);(0,s.default)("".concat(c.default.getOrigin(),"/qdbverify/publicverify"),r(r(r(r({},n.default.commonParams),n.default.staticData),l),{},{orderNo:n.default.orderNo,verify_type:o.verify_type,verifyNo:o.verifyNo,scene:o.scene,partnerid:o.partnerid,risk_partnerid:o.risk_partnerid})).then((function(e){u.paySuccess(e)})).catch((function(e){u.payFail(e)}))}}]),e}();exports.default=new l;
},{isPage:false,isComponent:false,currentFile:'finance-pay/pages/cashier/components/ecny-pay-class/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/pages/cashier/components/mt-pay-class/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var a=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../../@babel/runtime/helpers/classCallCheck"),r=require("../../../../../@babel/runtime/helpers/createClass"),s=e(require("../../../../common/mitt.js")),i=e(require("../../../../common/ajax.js")),o=e(require("../../../../common/env.js")),n=e(require("../../../../common/util.js")),y=require("../../../../business/encrypt.js"),l=require("../../../../common/monitor.js"),u=e(require("../../../../common/constants.js")),c=require("../../../../business/common-callback.js"),h=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-pay",{privacyMode:!1}),f=u.default.CREDIT_PAY,d=u.default.VERIFY_TYPE,m=function(){function e(){t(this,e),this.startPayParams={},this.cashierType="wallet",this.riskpayUrl="",this.payOrderNo="",this.verifyToken="",this.resetThrottle=function(){},this.paySuccess=function(){},this.startPaySuccessCallback=function(){},this.startPayFailCallback=function(){}}return r(e,[{key:"setCashierType",value:function(e){this.cashierType=e}},{key:"setVerifyToken",value:function(e){this.verifyToken=e}},{key:"getMTPayCommonParams",value:function(){return a(a(a({},o.default.commonParams),o.default.staticData),{},{tradeno:o.default.tradeno,pay_token:o.default.payToken,sdk_version:o.default.commonParams.sdkVersion})}},{key:"setStartPayParams",value:function(e){var t=this.startPayParams;this.startPayParams=a(a(a({},this.getMTPayCommonParams()),t),e)}},{key:"resetStartPayParams",value:function(){this.startPayParams={}}},{key:"initMTPay",value:function(e,a,t){this.addRiskPayListener(),this.resetThrottle=t,this.paySuccess=a,this.resetStartPayParams(),this.gohellopay(e)}},{key:"gohellopay",value:function(e){var t=this,r=a(a({},this.getMTPayCommonParams()),{},{cashier_type:this.cashierType},e),s="".concat(n.default.getOrigin(),"/cashier/gohellopay");o.default.payMemberId&&(s="".concat(s,"?member_id=").concat(o.default.payMemberId)),(0,i.default)(s,r).then((function(e){t.handleGohellopayResponse(e)})).catch((function(e){(0,c.handleCommonError)(e),t.resetThrottle()}))}},{key:"handleGohellopayResponse",value:function(e){var a=e.pay_type,t={};try{t=JSON.parse(n.default.atob(e.url))}catch(a){(0,l.reportDetailJsError)("收银台 gohellopay JSON.parse 转换失败",{error:n.default.formatError(a),url:e.url},"error")}var r=t.submit_url||t.launch_url;switch(delete t.submit_url,delete t.launch_url,this.setStartPayParams(t),a){case f:this.startPay(r)}}},{key:"startPay",value:function(e,t){var r=this,s=arguments.length>2&&void 0!==arguments[2]?arguments[2]:function(){},o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:function(){};this.startPayFailCallback=o,this.startPaySuccessCallback=s;var l=t&&t.isRiskPay;t&&t.isRiskPay&&delete t.isRiskPay;var u=this.startPayParams.verify_type,h=this.startPayParams.loading_text,f=n.default.getOrigin()+e,m=(0,y.encrypt)(a(a({},this.startPayParams),t));(0,i.default)(f,m).then((function(e){u===d.dynamicNoPassword&&h&&!l?r.toastLoadingText(h).then((function(){r.handleStartPayResponse(e)})):r.handleStartPayResponse(e)})).catch((function(e){"965001"!==e.code&&(0,c.handleCommonError)(e),r.startPayFailCallback(e),r.resetThrottle()}))}},{key:"handleStartPayResponse",value:function(e){return e&&e.riskVerifyData?(e.riskVerifyData.riskVerifyToken&&this.setVerifyToken(e.riskVerifyData.riskVerifyToken),e.payOrderNo&&(this.payOrderNo=e.payOrderNo),this.resetThrottle(),this.riskpayUrl=e.submit_url,2===e.riskVerifyData.navigateType&&(h.showToast({title:e.riskVerifyData.verifyData.toastBeforeVerify,mask:!0,duration:2e3,icon:"none"}),setTimeout((function(){h.navigateTo({url:n.default.formatVerifyUrl(e.riskVerifyData.verifyData)})}),2e3)),void s.default.emit("risk-verify",e.riskVerifyData)):(e&&e.payOrderNo&&(this.payOrderNo=e.payOrderNo),e&&e.is_payed?(this.startPaySuccessCallback(),void this.paySuccess(e)):(e&&(e.outer_params||e.attach_params)&&(this.setStartPayParams(e.outer_params),this.setStartPayParams(e.attach_params)),void(e&&e.cashdesk_info&&(e.cashdesk_info.verify_type===d.password||e.cashdesk_info.verify_type===d.dynamicNoPassword)&&(this.resetThrottle(),s.default.emit("show-mtpay-password",{show:!0,cashdeskInfo:e.cashdesk_info})))))}},{key:"toastLoadingText",value:function(e){return new Promise((function(a){h.showToast({icon:"none",title:e,complete:function(){setTimeout(a,1200)}})}))}},{key:"addRiskPayListener",value:function(){var e=this;this.riskpayUrl="",this.payOrderNo="";var t={riskVerifyFlag:1};s.default.off("risk-pay"),s.default.on("risk-pay",(function(r){e.payOrderNo&&(t.verify_pay_order_id=e.payOrderNo),(e.verifyToken||r.verifyToken)&&(t.verify_token=e.verifyToken||r.verifyToken),e.startPay(e.riskpayUrl,a(a(a({},t),r),{},{isRiskPay:1}))}))}}]),e}();exports.default=new m;
},{isPage:false,isComponent:false,currentFile:'finance-pay/pages/cashier/components/mt-pay-class/index.js'});$gwx10_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_0 || [];
function gz$gwx10_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_0=true;
var x=['./finance-pay/pages/cashier/components/bonus-pay-type/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/bonus-pay-type/index.wxml'] = [$gwx10_XC_0, './finance-pay/pages/cashier/components/bonus-pay-type/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/bonus-pay-type/index.wxml'] = $gwx10_XC_0( './finance-pay/pages/cashier/components/bonus-pay-type/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/bonus-pay-type/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/bonus-pay-type/index.js";define("finance-pay/pages/cashier/components/bonus-pay-type/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../common/mitt.js")),s=e(require("../../../../common/util.js")),i=require("../../../../common/analytics.js"),u=e(require("../../../../common/constants.js")),o=u.default.DATA_SWITCH_EVENT,n=u.default.DISABLED_BONUS_EVENT,a=u.default.MT_BACKUP_PAY,r=u.default.ECNY_PAY;Component({properties:{selectedPayType:String,bonus:{type:Object,observer:function(){var e=this.properties.selectedPayType,t=s.default.isValidObject(this.properties.bonus),u=t&&this.properties.bonus.bonusReduce<=0||e===a||e===r,o=!u&&this.properties.bonus.bonusUseSwitch,n=this.properties.bonus.bonusReduce;this.setData({disabled:u,hasBonus:t,bonusReduce:Number.parseFloat(n).toFixed(2)}),u||this.setData({originBonusUseSwitch:o}),this.properties.bonus.bonusUseSwitch!==o&&this.setData({"bonus.bonusUseSwitch":o}),this.emitBonusSwitch(o),t&&(0,i.moduleView)("b_pay_mgniab9u_mv",{switchValue:o})}}},data:{hasBonus:!1,disabled:!1,originBonusUseSwitch:!1,bonusReduce:""},attached:function(){this.bonusDisabledListener()},methods:{switchBonus:function(e){var t=e.detail.value;this.setData({originBonusUseSwitch:t}),this.emitBonusSwitch(t),(0,i.moduleClick)("b_pay_mgniab9u_mc",{switchValue:t})},emitBonusSwitch:function(e){t.default.emit(o,{switchStatus:e})},bonusDisabledListener:function(){var e=this;t.default.on(n,(function(t){t&&e.data.hasBonus?(e.setData({disabled:!0,"bonus.bonusUseSwitch":!1}),e.emitBonusSwitch(!1)):e.data.hasBonus&&e.setData({disabled:!1,"bonus.bonusUseSwitch":e.data.originBonusUseSwitch})}))}},detached:function(){t.default.off(n)}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/components/bonus-pay-type/index.js'});require("finance-pay/pages/cashier/components/bonus-pay-type/index.js");$gwx10_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_1 || [];
function gz$gwx10_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order'])
Z([[6],[[7],[3,'orderData']],[3,'showTotalFee']])
Z([[7],[3,'showOrderInfoSuspend']])
Z([3,'订单详情'])
Z([[7],[3,'orderInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_1=true;
var x=['./finance-pay/pages/cashier/components/cashier-order-fee/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_1_1()
var xC=_n('view')
_rz(z,xC,'class',0,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,1,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,2,e,s,gg)){fE.wxVkey=1
var cF=_n('suspend-menu')
_rz(z,cF,'title',3,e,s,gg)
var hG=_n('pay-order-info')
_rz(z,hG,'orderInfo',4,e,s,gg)
_(cF,hG)
_(fE,cF)
}
oD.wxXCkey=1
fE.wxXCkey=1
fE.wxXCkey=3
_(r,xC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/cashier-order-fee/index.wxml'] = [$gwx10_XC_1, './finance-pay/pages/cashier/components/cashier-order-fee/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/cashier-order-fee/index.wxml'] = $gwx10_XC_1( './finance-pay/pages/cashier/components/cashier-order-fee/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/cashier-order-fee/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/cashier-order-fee/index.js";define("finance-pay/pages/cashier/components/cashier-order-fee/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,o=t(require("../../../../common/mitt.js")),r=t(require("../../../../common/util.js")),s=t(require("../countdown-class/index.js")),a=require("../../../../business/common-callback.js"),i=require("../../../../common/monitor.js"),n=t(require("../../../../common/constants.js")),u=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-pay",{privacyMode:!1}),d=n.default.STORAGE_RESULT,c=n.default.ON_HIDE_EVENT,l=n.default.PAY_TYPE_FOR_BUSINESS;Component({properties:{orderData:{type:Object,observer:"getOrderData"}},data:{timeout:!1,clock:"00:00:00",orderTitleArrow:!1,orderInfo:{},showOrderInfoSuspend:!1,shouldShowModal:!0,finalFee:"",total_fee:""},pageLifetimes:{show:function(){this.setData({shouldShowModal:!0})},hide:function(){this.setData({shouldShowModal:!1})}},attached:function(){this.onHideListener(),this.onOrderSuccessListener()},detached:function(){o.default.off(c),o.default.off("on-order-success"),e&&(e.clearTimer(),e=null)},methods:{getOrderData:function(){var t=this.properties.orderData.order_info;this.setData({finalFee:Number.parseFloat(this.properties.orderData.final_fee||0).toFixed(2),totalFee:Number.parseFloat(this.properties.orderData.total_fee).toFixed(2)}),r.default.isValidObject(t)&&this.setData({orderInfo:t,orderTitleArrow:!0});var o=this.properties.orderData,a=o.current_time,i=void 0===a?0:a,n=o.expire_time,u=void 0===n?0:n;u&&!e&&(e=new s.default(i,u,this.countDownTimeout.bind(this),this.onCountDown.bind(this)))},showOrderInfoModal:function(){this.data.orderTitleArrow&&this.setData({showOrderInfoSuspend:!0})},countDownTimeout:function(){var e=this;this.setData({timeout:!0}),this.data.shouldShowModal&&(u.showModal({title:"支付超时",content:"订单已取消，请重新下单",showCancel:!1,confirmText:"知道了",confirmColor:"#222222",success:function(t){t.confirm&&(e.resetResultStorageSync(),(0,a.backMiniprogram)())}}),this.triggerEvent("updateresult",{payResultStatus:d.fail,resultSouceType:l.mt,errorMessage:{message:"支付超时, 订单已取消，请重新下单（前端）"}}),(0,i.reportDetailJsError)("收银台支付超时",{data:"支付超时"}))},onCountDown:function(e){this.setData({clock:e})},onOrderSuccessListener:function(){var e=this;o.default.on("on-order-success",(function(){e.setData({shouldShowModal:!1})}))},onHideListener:function(){var e=this;o.default.on(c,(function(){e.setData({showOrderInfoSuspend:!1})}))},resetResultStorageSync:function(){this.data.alreadySucceed?this.triggerEvent("updateresult",{payResultStatus:d.success,resultSouceType:l.wx}):this.triggerEvent("updateresult",{payResultStatus:d.fail,resultSouceType:l.mt,errorMessage:{message:"支付超时, 订单已取消，请重新下单（前端）"}})}}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/components/cashier-order-fee/index.js'});require("finance-pay/pages/cashier/components/cashier-order-fee/index.js");$gwx10_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_2 || [];
function gz$gwx10_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'selectPayTypeFun'])
Z([a,[3,'pay-info '],[[2,'?:'],[[7],[3,'isUnusableStatus']],[1,'pay-info-unusable'],[1,'']]])
Z([[7],[3,'creditPayInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_2=true;
var x=['./finance-pay/pages/cashier/components/credit-pay-type/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_2_1()
var cI=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oJ=_n('pay-type-cell')
_rz(z,oJ,'payInfo',2,e,s,gg)
_(cI,oJ)
_(r,cI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/credit-pay-type/index.wxml'] = [$gwx10_XC_2, './finance-pay/pages/cashier/components/credit-pay-type/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/credit-pay-type/index.wxml'] = $gwx10_XC_2( './finance-pay/pages/cashier/components/credit-pay-type/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/credit-pay-type/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/credit-pay-type/index.js";define("finance-pay/pages/cashier/components/credit-pay-type/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../common/mitt.js")),a=e(require("../../../../common/constants.js")),s=a.default.CHANGE_PAY_TYPE,i=a.default.PAY_TYPE_STATUS;Component({properties:{payInfo:{type:Object,observer:"getCreditPayInfo"},selected:Boolean},data:{creditPayInfo:{},isUnusableStatus:!1},methods:{getCreditPayInfo:function(){var e=this.properties.payInfo,t=e.icon,a=e.name,s=e.exceed_desc,n=e.status_info,o=e.status,r=e.pay_type,u=n;o===i.exceedLimit&&(u=s);var c=!1,d=t.enable;o!==i.weak&&o!==i.exceedLimit||(d=t.disable,c=!0),this.setUnstableStatus(c),this.setData({creditPayInfo:{name:a,iconUrl:d,payInfoDesc:u,payType:r}})},setUnstableStatus:function(e){this.setData({isUnusableStatus:e})},selectPayTypeFun:function(){this.data.isUnusableStatus||t.default.emit(s,this.data.creditPayInfo.payType)}}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/components/credit-pay-type/index.js'});require("finance-pay/pages/cashier/components/credit-pay-type/index.js");$gwx10_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_3 || [];
function gz$gwx10_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'labelIndex'])
Z([3,'label'])
Z([[7],[3,'bottomLabels']])
Z(z[0])
Z([[2,'==='],[[6],[[7],[3,'label']],[3,'style']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_3=true;
var x=['./finance-pay/pages/cashier/components/discount-tag/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_3_1()
var aL=_v()
_(r,aL)
var tM=function(bO,eN,oP,gg){
var oR=_v()
_(oP,oR)
if(_oz(z,4,bO,eN,gg)){oR.wxVkey=1
}
oR.wxXCkey=1
return oP
}
aL.wxXCkey=2
_2z(z,2,tM,e,s,gg,aL,'label','labelIndex','labelIndex')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/discount-tag/index.wxml'] = [$gwx10_XC_3, './finance-pay/pages/cashier/components/discount-tag/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/discount-tag/index.wxml'] = $gwx10_XC_3( './finance-pay/pages/cashier/components/discount-tag/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/discount-tag/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/discount-tag/index.js";define("finance-pay/pages/cashier/components/discount-tag/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{discountTagInfo:{type:Object,observer:"getBottomlabels"}},data:{bottomLabels:[]},methods:{getBottomlabels:function(){this.setData({bottomLabels:this.properties.discountTagInfo&&this.properties.discountTagInfo.slice(0,3)||[]})}}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/components/discount-tag/index.js'});require("finance-pay/pages/cashier/components/discount-tag/index.js");$gwx10_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_4 || [];
function gz$gwx10_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'pay-info '],[[2,'?:'],[[7],[3,'isUnusableStatus']],[1,'pay-info-unusable'],[1,'']]])
Z([3,'pay-info-head'])
Z([[7],[3,'ecnyPayInfo']])
Z([[7],[3,'isUnusableStatus']])
Z([[2,'!'],[[7],[3,'isUnusableStatus']]])
Z([3,'bankIndex'])
Z([3,'bank'])
Z([[6],[[7],[3,'ecnyPayInfo']],[3,'banklist']])
Z(z[5])
Z([3,'selectPayTypeFun'])
Z([3,'pay-info-banklist-item'])
Z([[7],[3,'bankIndex']])
Z([[7],[3,'bank']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_4=true;
var x=['./finance-pay/pages/cashier/components/ecny-pay-type/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_4_1()
var cT=_n('view')
_rz(z,cT,'class',0,e,s,gg)
var oV=_n('view')
_rz(z,oV,'class',1,e,s,gg)
var oX=_n('pay-type-cell')
_rz(z,oX,'payInfo',2,e,s,gg)
_(oV,oX)
var cW=_v()
_(oV,cW)
if(_oz(z,3,e,s,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
_(cT,oV)
var hU=_v()
_(cT,hU)
if(_oz(z,4,e,s,gg)){hU.wxVkey=1
var lY=_v()
_(hU,lY)
var aZ=function(e2,t1,b3,gg){
var x5=_mz(z,'view',['bindtap',9,'class',1,'data-index',2],[],e2,t1,gg)
var o6=_n('pay-type-cell')
_rz(z,o6,'payInfo',12,e2,t1,gg)
_(x5,o6)
_(b3,x5)
return b3
}
lY.wxXCkey=4
_2z(z,7,aZ,e,s,gg,lY,'bank','bankIndex','bankIndex')
}
hU.wxXCkey=1
hU.wxXCkey=3
_(r,cT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/ecny-pay-type/index.wxml'] = [$gwx10_XC_4, './finance-pay/pages/cashier/components/ecny-pay-type/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/ecny-pay-type/index.wxml'] = $gwx10_XC_4( './finance-pay/pages/cashier/components/ecny-pay-type/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/ecny-pay-type/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/ecny-pay-type/index.js";define("finance-pay/pages/cashier/components/ecny-pay-type/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../common/mitt.js")),a=require("../../../../common/monitor.js"),n=e(require("../../../../common/constants.js")),s=n.default.CHANGE_BANKLIST,i=n.default.PAY_TYPE_STATUS;Component({properties:{banklist:{type:Array},selectedBankIndex:{type:Number},payInfo:{type:Object,observer:"getECNYPayInfo"},selected:{type:Boolean}},data:{ecnyPayInfo:{},isUnusableStatus:!1},ready:function(){(0,a.reportMetric)("show_ecny_pay")},methods:{getECNYPayInfo:function(){var e=this.properties.payInfo,t=e.icon,a=e.name,n=e.exceed_desc,s=e.status_info,o=e.status,r=e.pay_type,u=e.banklist,y=s;o===i.exceedLimit&&(y=n);var c=!1,p=t.enable;o!==i.weak&&o!==i.exceedLimit||(p=t.disable,c=!0),this.setUnstableStatus(c),this.setData({ecnyPayInfo:{name:a,iconUrl:p,payInfoDesc:y,payType:r,banklist:u}})},setUnstableStatus:function(e){this.setData({isUnusableStatus:e})},selectPayTypeFun:function(e){this.data.isUnusableStatus||t.default.emit(s,{payType:this.data.ecnyPayInfo.payType,bankIndex:e.currentTarget.dataset.index})}}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/components/ecny-pay-type/index.js'});require("finance-pay/pages/cashier/components/ecny-pay-type/index.js");$gwx10_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_5 || [];
function gz$gwx10_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'bankIndex'])
Z([3,'bank'])
Z([[7],[3,'banklist']])
Z(z[1])
Z([3,'selectBank'])
Z([[2,'?:'],[[12],[[6],[[7],[3,'tools']],[3,'cardSelected']],[[5],[[5],[[7],[3,'selectedBankIndex']]],[[7],[3,'bankIndex']]]],[1,'wallet-item checked'],[1,'wallet-item']])
Z([[7],[3,'bankIndex']])
Z([[12],[[6],[[7],[3,'tools']],[3,'getBankIcon']],[[5],[[7],[3,'bank']]]])
Z([[2,'&&'],[[6],[[7],[3,'bank']],[3,'bottomlabels']],[[6],[[6],[[7],[3,'bank']],[3,'bottomlabels']],[3,'length']]])
Z([[6],[[7],[3,'bank']],[3,'bottomlabels']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_5=true;
var x=['./finance-pay/pages/cashier/components/ecny-wallet/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_5_1()
var c8=_n('scroll-view')
_rz(z,c8,'scrollY',0,e,s,gg)
var h9=_v()
_(c8,h9)
var o0=function(oBB,cAB,lCB,gg){
var tEB=_mz(z,'view',['bindtap',5,'class',1,'data-index',2],[],oBB,cAB,gg)
var bGB=_n('image')
_rz(z,bGB,'src',8,oBB,cAB,gg)
_(tEB,bGB)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,9,oBB,cAB,gg)){eFB.wxVkey=1
var oHB=_n('discount-tag')
_rz(z,oHB,'discountTagInfo',10,oBB,cAB,gg)
_(eFB,oHB)
}
eFB.wxXCkey=1
eFB.wxXCkey=3
_(lCB,tEB)
return lCB
}
h9.wxXCkey=4
_2z(z,3,o0,e,s,gg,h9,'bank','bankIndex','bankIndex')
_(r,c8)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/ecny-wallet/index.wxml'] = [$gwx10_XC_5, './finance-pay/pages/cashier/components/ecny-wallet/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/ecny-wallet/index.wxml'] = $gwx10_XC_5( './finance-pay/pages/cashier/components/ecny-wallet/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/ecny-wallet/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/ecny-wallet/index.js";define("finance-pay/pages/cashier/components/ecny-wallet/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../common/util.js"));Component({properties:{originalFee:{type:Number,value:0},ecnyWalletInfo:{type:Object,value:{}},showECNYWallet:{type:Boolean,value:!1},selectedBankIndex:{type:Number,value:0}},data:{totalFee:0,banklist:[],selectedBank:{},transformWallet:!1},ready:function(){this.setSelectedBank(),this.setFee(),this.setData({transformWallet:this.properties.showECNYWallet})},methods:{submitECNYPay:function(){this.triggerEvent("submitECNYPay")},showPassVerify:function(){this.triggerEvent("showPassVerify")},closeECNYWallet:function(){this.triggerEvent("closeECNYWallet")},getBankIcon:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return t&&1==+t.status?e.default.getProp(t,["icon","disable"],""):e.default.getProp(t,["icon","enable"],"")},selectBank:function(t){var a=t.currentTarget.dataset.index,s=e.default.getProp(this.properties,["ecnyWalletInfo","banklist"],[]);this.setData({selectedBank:s[a]}),this.setFee(),this.closeECNYWallet(),this.triggerEvent("setSelectedBank",{selectedBankIndex:a,selectedBank:this.data.selectedBank})},setSelectedBank:function(){var t=e.default.getProp(this.properties,["ecnyWalletInfo","banklist"],[]);this.setData({selectedBank:t[this.properties.selectedBankIndex]})},setFee:function(){var t=e.default.getProp(this.properties,["ecnyWalletInfo","banklist"],[]),a=e.default.getProp(this.data,["selectedBank","discounts","no_balance","reduce"],0),s=this.properties.originalFee||0,n=0;n=s-a>0?(s-a).toFixed(2):0,this.setData({banklist:t,totalFee:n}),this.triggerEvent("setECNYOrderInfo",{ecnyOrderInfo:{totalFee:n}})}}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/components/ecny-wallet/index.js'});require("finance-pay/pages/cashier/components/ecny-wallet/index.js");$gwx10_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_6 || [];
function gz$gwx10_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'selectPayTypeFun'])
Z([3,'pay-info'])
Z([[7],[3,'mtPayInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_6=true;
var x=['./finance-pay/pages/cashier/components/mt-pay-type/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_6_1()
var oJB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var fKB=_n('pay-type-cell')
_rz(z,fKB,'payInfo',2,e,s,gg)
_(oJB,fKB)
_(r,oJB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/mt-pay-type/index.wxml'] = [$gwx10_XC_6, './finance-pay/pages/cashier/components/mt-pay-type/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/mt-pay-type/index.wxml'] = $gwx10_XC_6( './finance-pay/pages/cashier/components/mt-pay-type/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/mt-pay-type/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/mt-pay-type/index.js";define("finance-pay/pages/cashier/components/mt-pay-type/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../common/mitt.js")),o=require("../../../../common/monitor.js"),a=e(require("../../../../common/constants.js")).default.CHANGE_PAY_TYPE;Component({properties:{payInfo:{type:Object,observer:"getMtPayInfo"},selected:Boolean},data:{mtPayInfo:{}},ready:function(){(0,o.reportMetric)("show_mt_pay"),(0,o.reportDetailJsError)("展示美团支付")},methods:{getMtPayInfo:function(){var e=this.properties.payInfo,t=e.icon,o=e.name,a=e.status_info,n=e.pay_type;this.setData({mtPayInfo:{name:o,iconUrl:t.enable,payInfoDesc:a,payType:n}})},selectPayTypeFun:function(){t.default.emit(a,this.data.mtPayInfo.payType)}}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/components/mt-pay-type/index.js'});require("finance-pay/pages/cashier/components/mt-pay-type/index.js");$gwx10_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_7 || [];
function gz$gwx10_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hidePopup'])
Z([3,'background: transparent;'])
Z([3,'background: rgba(0, 0, 0, 0.6);'])
Z([[7],[3,'show']])
Z([3,'cashier-nopass-informed-image'])
Z([3,'widthFix'])
Z([3,'https://s3.meituan.net/static-prod01/com.sankuai.fspfepayresource.icashier-files/wx-pay.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_7=true;
var x=['./finance-pay/pages/cashier/components/nopass-check-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_7_1()
var hMB=_mz(z,'page-container',['bind:afterleave',0,'customStyle',1,'overlayStyle',1,'show',2],[],e,s,gg)
var oNB=_mz(z,'image',['class',4,'mode',1,'src',2],[],e,s,gg)
_(hMB,oNB)
_(r,hMB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/nopass-check-popup/index.wxml'] = [$gwx10_XC_7, './finance-pay/pages/cashier/components/nopass-check-popup/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/nopass-check-popup/index.wxml'] = $gwx10_XC_7( './finance-pay/pages/cashier/components/nopass-check-popup/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/nopass-check-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/nopass-check-popup/index.js";define("finance-pay/pages/cashier/components/nopass-check-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{popData:{type:Object},show:{type:Boolean}},methods:{beforePopClick:function(){this.triggerEvent("rBtnClick")},hidePopup:function(){this.triggerEvent("hidePopup")}}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/components/nopass-check-popup/index.js'});require("finance-pay/pages/cashier/components/nopass-check-popup/index.js");$gwx10_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_8 || [];
function gz$gwx10_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeNoPassPopup'])
Z([3,'background: transparent;'])
Z([3,'background: rgba(0, 0, 0, 0.6);'])
Z([[7],[3,'show']])
Z([3,'cashier-nopass-sign-container'])
Z(z[0])
Z([3,'cashier-nopass-sign-close'])
Z([3,'heightFix'])
Z([3,'https://p0.meituan.net/travelcube/3b8518710edb17d5308ea79aeb1d1983648.png'])
Z([[6],[[7],[3,'popData']],[3,'service_info_list']])
Z(z[7])
Z([[6],[[7],[3,'item']],[3,'service_process_pic_link']])
Z([[6],[[7],[3,'popData']],[3,'lbtnText']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_8=true;
var x=['./finance-pay/pages/cashier/components/nopass-sign-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_8_1()
var oPB=_mz(z,'page-container',['bind:afterleave',0,'customStyle',1,'overlayStyle',1,'show',2],[],e,s,gg)
var lQB=_n('view')
_rz(z,lQB,'class',4,e,s,gg)
var tSB=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
var eTB=_mz(z,'image',['mode',7,'src',1],[],e,s,gg)
_(tSB,eTB)
_(lQB,tSB)
var bUB=_v()
_(lQB,bUB)
var oVB=function(oXB,xWB,fYB,gg){
var h1B=_mz(z,'image',['mode',10,'src',1],[],oXB,xWB,gg)
_(fYB,h1B)
return fYB
}
bUB.wxXCkey=4
_2z(z,9,oVB,e,s,gg,bUB,'item','index','')
var aRB=_v()
_(lQB,aRB)
if(_oz(z,12,e,s,gg)){aRB.wxVkey=1
}
aRB.wxXCkey=1
_(oPB,lQB)
_(r,oPB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/nopass-sign-popup/index.wxml'] = [$gwx10_XC_8, './finance-pay/pages/cashier/components/nopass-sign-popup/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/nopass-sign-popup/index.wxml'] = $gwx10_XC_8( './finance-pay/pages/cashier/components/nopass-sign-popup/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/nopass-sign-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/nopass-sign-popup/index.js";define("finance-pay/pages/cashier/components/nopass-sign-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{popData:{type:Object},show:{type:Boolean}},methods:{closeNoPassPopup:function(){this.triggerEvent("closeNoPassPopup")},beforePopClick:function(){this.triggerEvent("rBtnClick")},cancelAndPay:function(){this.triggerEvent("lBtnClick")}}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/components/nopass-sign-popup/index.js'});require("finance-pay/pages/cashier/components/nopass-sign-popup/index.js");$gwx10_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_9 || [];
function gz$gwx10_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[6],[[7],[3,'transInfo']],[3,'icon']],[3,'enable']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'transInfo']],[3,'bonusUseSwitch']],[[7],[3,'transInfo']]],[[6],[[7],[3,'transInfo']],[3,'labels']]],[[6],[[6],[[7],[3,'transInfo']],[3,'labels']],[3,'length']]])
Z([3,'labelIndex'])
Z([3,'label'])
Z([[7],[3,'bottomlabels']])
Z(z[2])
Z([[2,'&&'],[[6],[[7],[3,'label']],[3,'content']],[[2,'==='],[[6],[[7],[3,'label']],[3,'style']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_9=true;
var x=['./finance-pay/pages/cashier/components/pass-mt-pay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_9_1()
var o4B=_n('image')
_rz(z,o4B,'src',0,e,s,gg)
_(r,o4B)
var c3B=_v()
_(r,c3B)
if(_oz(z,1,e,s,gg)){c3B.wxVkey=1
var l5B=_v()
_(c3B,l5B)
var a6B=function(e8B,t7B,b9B,gg){
var xAC=_v()
_(b9B,xAC)
if(_oz(z,6,e8B,t7B,gg)){xAC.wxVkey=1
}
xAC.wxXCkey=1
return b9B
}
l5B.wxXCkey=2
_2z(z,4,a6B,e,s,gg,l5B,'label','labelIndex','labelIndex')
}
c3B.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/pass-mt-pay/index.wxml'] = [$gwx10_XC_9, './finance-pay/pages/cashier/components/pass-mt-pay/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/pass-mt-pay/index.wxml'] = $gwx10_XC_9( './finance-pay/pages/cashier/components/pass-mt-pay/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/pass-mt-pay/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/pass-mt-pay/index.js";define("finance-pay/pages/cashier/components/pass-mt-pay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{transInfo:{type:Object,observer:"getBottomlabels"}},data:{bottomlabels:[]},methods:{getBottomlabels:function(){this.setData({bottomlabels:this.properties.transInfo&&this.properties.transInfo.labels&&this.properties.transInfo.labels.slice(0,3)||[]})}}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/components/pass-mt-pay/index.js'});require("finance-pay/pages/cashier/components/pass-mt-pay/index.js");$gwx10_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_10 || [];
function gz$gwx10_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'modal-front '],[[2,'?:'],[[7],[3,'transformModal']],[1,'transform-modal'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'cashdeskInfo']],[3,'verify_type']],[1,8]],[1,'no-password-modal'],[1,'']]])
Z([[12],[[6],[[7],[3,'tools']],[3,'compareFee']],[[5],[[5],[[7],[3,'showOriginalFee']]],[[7],[3,'showFinalFee']]]])
Z([[2,'==='],[[7],[3,'payType']],[[6],[[7],[3,'constants']],[3,'ECNY_PAY']]])
Z([3,'showECNYWallet'])
Z([3,'wallet-item'])
Z([3,'item-bank-info'])
Z([[12],[[6],[[7],[3,'tools']],[3,'getBankIcon']],[[5],[[7],[3,'selectedBank']]]])
Z([[2,'>'],[[7],[3,'bankLength']],[1,1]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'selectedBank']],[[6],[[7],[3,'selectedBank']],[3,'bottomlabels']]],[[6],[[6],[[7],[3,'selectedBank']],[3,'bottomlabels']],[3,'length']]])
Z([[6],[[7],[3,'selectedBank']],[3,'bottomlabels']])
Z([[2,'==='],[[7],[3,'payType']],[[6],[[7],[3,'constants']],[3,'CREDIT_PAY']]])
Z([[7],[3,'transInfo']])
Z([[2,'==='],[[6],[[7],[3,'cashdeskInfo']],[3,'verify_type']],[1,8]])
Z([[2,'!=='],[[6],[[7],[3,'cashdeskInfo']],[3,'verify_type']],[1,8]])
Z([3,'showKeyboard'])
Z([[7],[3,'inputLength']])
Z([3,'index'])
Z([[2,'>='],[[6],[[7],[3,'password']],[3,'length']],[[2,'+'],[[7],[3,'index']],[1,1]]])
Z(z[13])
Z(z[14])
Z([a,[3,'keyboard-wrap '],[[2,'?:'],[[7],[3,'transformKeyboard']],[1,'transform-keyboard'],[1,'']]])
Z([[2,'!'],[[7],[3,'inputFocus']]])
Z([3,'https://p1.meituan.net/pay/cf68119a3812a4e0c966dc8436d52efa2076.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_10=true;
var x=['./finance-pay/pages/cashier/components/pass-verify/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_10_1()
var fCC=_n('view')
var cDC=_n('view')
_rz(z,cDC,'class',0,e,s,gg)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,1,e,s,gg)){hEC.wxVkey=1
}
var oFC=_v()
_(cDC,oFC)
if(_oz(z,2,e,s,gg)){oFC.wxVkey=1
var tKC=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var bMC=_n('view')
_rz(z,bMC,'class',5,e,s,gg)
var xOC=_n('image')
_rz(z,xOC,'src',6,e,s,gg)
_(bMC,xOC)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,7,e,s,gg)){oNC.wxVkey=1
}
oNC.wxXCkey=1
_(tKC,bMC)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,8,e,s,gg)){eLC.wxVkey=1
var oPC=_n('discount-tag')
_rz(z,oPC,'discountTagInfo',9,e,s,gg)
_(eLC,oPC)
}
eLC.wxXCkey=1
eLC.wxXCkey=3
_(oFC,tKC)
}
var cGC=_v()
_(cDC,cGC)
if(_oz(z,10,e,s,gg)){cGC.wxVkey=1
var fQC=_n('pass-mt-pay')
_rz(z,fQC,'transInfo',11,e,s,gg)
_(cGC,fQC)
}
var oHC=_v()
_(cDC,oHC)
if(_oz(z,12,e,s,gg)){oHC.wxVkey=1
}
var lIC=_v()
_(cDC,lIC)
if(_oz(z,13,e,s,gg)){lIC.wxVkey=1
var cRC=_n('view')
_rz(z,cRC,'catchtap',14,e,s,gg)
var hSC=_v()
_(cRC,hSC)
var oTC=function(oVC,cUC,lWC,gg){
var tYC=_v()
_(lWC,tYC)
if(_oz(z,17,oVC,cUC,gg)){tYC.wxVkey=1
}
tYC.wxXCkey=1
return lWC
}
hSC.wxXCkey=2
_2z(z,15,oTC,e,s,gg,hSC,'item','index','index')
_(lIC,cRC)
}
var aJC=_v()
_(cDC,aJC)
if(_oz(z,18,e,s,gg)){aJC.wxVkey=1
}
hEC.wxXCkey=1
oFC.wxXCkey=1
oFC.wxXCkey=3
cGC.wxXCkey=1
cGC.wxXCkey=3
oHC.wxXCkey=1
lIC.wxXCkey=1
aJC.wxXCkey=1
_(fCC,cDC)
var eZC=_mz(z,'view',['catchtap',19,'class',1,'hidden',2],[],e,s,gg)
var b1C=_n('image')
_rz(z,b1C,'src',22,e,s,gg)
_(eZC,b1C)
_(fCC,eZC)
_(r,fCC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/pass-verify/index.wxml'] = [$gwx10_XC_10, './finance-pay/pages/cashier/components/pass-verify/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/pass-verify/index.wxml'] = $gwx10_XC_10( './finance-pay/pages/cashier/components/pass-verify/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/pass-verify/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/pass-verify/index.js";define("finance-pay/pages/cashier/components/pass-verify/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../@babel/runtime/helpers/objectSpread2"),a=e(require("../../../../common/sm2/index.js")),r=e(require("../../../../common/env.js")),s=e(require("../../../../common/util.js")),i=e(require("../../../../common/constants.js")),o=require("../../../../common/monitor.js"),n=require("../../../../business/common-callback.js"),c=e(require("../mt-pay-class/index.js")),u=e(require("../ecny-pay-class/index.js")),l=e(require("../../../../common/mitt.js")),f=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-pay",{privacyMode:!1}),d=i.default.VERIFY_PARAMS,p=i.default.FIND_PASSWORD_PARAMS,h=i.default.ENV_RUNTIME,m=i.default.ECNY_PAY,y=i.default.CREDIT_PAY,v=[];Component({properties:{bankLength:{type:Number,value:0},payType:{type:String,value:""},originalFee:{type:Number,value:{}},finalFee:{type:Number,value:{}},cashdeskInfo:{type:Object,value:{}},transInfo:{type:Object,value:{}},ecnyOrderInfo:{type:Object,value:{}},selectedBank:{type:Object,value:{}},inputLength:{type:Number,value:6},keynumber:{type:String,value:"1234567890"},showPassVerify:{type:Boolean,value:!1}},data:{constants:i.default,showErrorTip:!1,errorMessage:"",inputFocus:!0,password:"",numberval:[],transformModal:!1,transformKeyboard:!1,showFinalFee:0},attached:function(){var e=this,t=0;this.properties.payType===m?t=this.properties.ecnyOrderInfo.totalFee:this.properties.payType===y&&(t=this.properties.finalFee),this.setData({showFinalFee:Number.parseFloat(t||0).toFixed(2),showOriginalFee:Number.parseFloat(this.properties.originalFee||0).toFixed(2)}),l.default.off("close-verify-modal"),l.default.on("close-verify-modal",(function(){e.closePassVerify()}))},ready:function(){this.setData({transformKeyboard:this.properties.showPassVerify,transformModal:this.properties.showPassVerify})},methods:{closePassVerify:function(){var e=this;this.setData({transformKeyboard:!1}),setTimeout((function(){e.triggerEvent("closePassVerify"),v=[]}),120)},getBankIcon:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e&&1==+e.status?s.default.getProp(e,["icon","disable"],""):s.default.getProp(e,["icon","enable"],"")},findPassword:function(){var e=t(t({close_miniprogram_webview:1,riskScene:p.riskScene,scene:p.scene},r.default.commonParams),r.default.staticData);delete e.nb_fingerprint;var a=s.default.getOrigin(),i="".concat(a,"/resource/iwallet/verify.html?").concat(s.default.stringify(e)),o="".concat(r.default.merchantQueryParams.rootPath||"","/finance-pay/pages/h5/index?f_token=1&weburl=").concat(encodeURIComponent(i));f.navigateTo({url:o})},showECNYWallet:function(){this.triggerEvent("showECNYWallet")},formSubmit:function(){var e=this,t=this.properties.payType,a=this.properties.cashdeskInfo;if(t===y){var s=a.submit_url,i={verify_type:a.verify_type};this.data.password&&(i.pay_password=this.data.password),c.default.startPay(s,i,(function(){e.closePassVerify()}),(function(t){e.verifyFailed(t)}))}else if(t===m){var n={pay_password:this.data.password};u.default.startPay(n,(function(t){t.payToken&&(r.default.setVerifyToken(t.payToken),e.verifySuccess())}),(function(t){e.verifyFailed(t,!0)}))}else(0,o.reportDetailJsError)("[异常流程节点]未知支付方式弹密码验证弹窗")},encrypt:function(e){var s=[],i="";for(var o in i=r.default.envRuntime===h.test?"04a78b0cd259f77265c2cddda7a5f2088e90056df661e1620db12b575372e91e60b8d3326a4e6e8bf3dde9309624aa335257374f7e03f680f98e7f99296c2dc711":"044232533174f048e3ae6e6dc86ae8aa93720a5c12151863c1200499fa1a4bdbf78ff3c97b77168d66b61ae81a937df416554ec3e82cbc305c83a961ca970bfc2c",e)e.hasOwnProperty(o)&&""!==e[o]&&(e[o]="04".concat(a.default.doEncrypt(e[o],i,1)),s.push(o));return t(t({},e),{},{encrypt_params:JSON.stringify(s),encrypt_type:3})},verifySuccess:function(){this.closePassVerify(),this.triggerEvent("verifySuccess")},verifyFailed:function(e,t){this.clearPassword(),+e.level===n.CommonErrorLevel.INLINE?this.showError(e.message):118013==+e.code||965001==+e.code?this.showError("密码错误次数过多，请找回密码后重试"):120051==+e.code?this.setPassword():t?(this.hideError(),f.showToast({title:e.message||"服务器忙，请稍后再试",icon:"none",duration:2e3})):this.closePassVerify()},setPassword:function(){f.showModal({title:"提示",content:"为了您的账户安全，请设置美团支付密码（非微信支付密码）",confirmText:"去设置",showCancel:!0,success:function(e){if(e.confirm){var a=t(t({scene:p.scene,verifyNo:d.verifyNo,partnerId:d.partnerid,close_miniprogram_webview:1,closeWebview:1,nb_nav_back:1,merchantNo:"",tradeno:r.default.tradeno},r.default.commonParams),r.default.staticData);delete a.nb_fingerprint;var i=s.default.getOrigin(),o="".concat(i,"/resource/pass-verify/setting.html?").concat(s.default.stringify(a)),n="".concat(r.default.merchantQueryParams.rootPath||"","/finance-pay/pages/h5/index?f_token=1&weburl=").concat(encodeURIComponent(o));f.navigateTo({url:n})}}})},showError:function(e){this.setData({errorMessage:e||"",showErrorTip:!0})},hideError:function(){this.setData({errorMessage:"",showErrorTip:!1})},keyboadrTap:function(e){var t=e.target.dataset.value;switch(t){case"delete":v.pop(),this.setData({numberval:v,password:v.join("")}),this.triggerEvent("delete");break;case"cancle":this.triggerEvent("cancle"),v=[],this.setData({password:""});break;case"submit":if(""==this.data.password)return f.showToast({title:"数据为空"}),!0;this.triggerEvent("submit",this.data.password),v=[],this.setData({password:""});break;default:v.push(t);var a=v.join("").replace(/^\./g,"").replace(".","#").replace(/\./g,"").replace("#",".").replace("X","*").replace(/\X/g,"").replace("*","x");this.setData({numberval:v,password:a}),a.length>=this.data.inputLength&&(this.setData({password:this.data.password.substr(0,this.data.inputLength)}),this.inputComplete())}},showKeyboard:function(){this.setData({inputFocus:!0})},hideKeyboard:function(){this.setData({inputFocus:!1})},inputComplete:function(){var e=this;setTimeout((function(){f.showLoading({title:"加载中",mask:!0}),e.clearErrorMessage(),e.formSubmit()}),200)},clearPassword:function(){v=[],this.setData({password:""})},clearErrorMessage:function(){this.setData({errorMessage:""})}}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/components/pass-verify/index.js'});require("finance-pay/pages/cashier/components/pass-verify/index.js");$gwx10_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_11 || [];
function gz$gwx10_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'block'])
Z([[6],[[7],[3,'orderInfo']],[3,'block']])
Z([a,[3,'block-'],[[7],[3,'index']]])
Z([[6],[[7],[3,'block']],[3,'content']])
Z([a,[3,'content-'],z[2][2]])
Z([[6],[[7],[3,'item']],[3,'item_value']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_11=true;
var x=['./finance-pay/pages/cashier/components/pay-order-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_11_1()
var x3C=_v()
_(r,x3C)
var o4C=function(c6C,f5C,h7C,gg){
var c9C=_v()
_(h7C,c9C)
var o0C=function(aBD,lAD,tCD,gg){
var bED=_v()
_(tCD,bED)
if(_oz(z,5,aBD,lAD,gg)){bED.wxVkey=1
}
bED.wxXCkey=1
return tCD
}
c9C.wxXCkey=2
_2z(z,3,o0C,c6C,f5C,gg,c9C,'item','index','content-{{index}}')
return h7C
}
x3C.wxXCkey=2
_2z(z,1,o4C,e,s,gg,x3C,'block','index','block-{{index}}')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/pay-order-info/index.wxml'] = [$gwx10_XC_11, './finance-pay/pages/cashier/components/pay-order-info/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/pay-order-info/index.wxml'] = $gwx10_XC_11( './finance-pay/pages/cashier/components/pay-order-info/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/pay-order-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/pay-order-info/index.js";define("finance-pay/pages/cashier/components/pay-order-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{orderInfo:{type:Object}}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/components/pay-order-info/index.js'});require("finance-pay/pages/cashier/components/pay-order-info/index.js");$gwx10_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_12 || [];
function gz$gwx10_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pay-info-left-wrapper'])
Z([3,'pay-info-image'])
Z([[6],[[7],[3,'payInfo']],[3,'iconUrl']])
Z([[2,'&&'],[[6],[[7],[3,'payInfo']],[3,'bottomlabels']],[[6],[[6],[[7],[3,'payInfo']],[3,'bottomlabels']],[3,'length']]])
Z([[6],[[7],[3,'payInfo']],[3,'bottomlabels']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_12=true;
var x=['./finance-pay/pages/cashier/components/pay-type-cell/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_12_1()
var xGD=_n('view')
_rz(z,xGD,'class',0,e,s,gg)
var fID=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(xGD,fID)
var oHD=_v()
_(xGD,oHD)
if(_oz(z,3,e,s,gg)){oHD.wxVkey=1
var cJD=_n('discount-tag')
_rz(z,cJD,'discountTagInfo',4,e,s,gg)
_(oHD,cJD)
}
oHD.wxXCkey=1
oHD.wxXCkey=3
_(r,xGD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/pay-type-cell/index.wxml'] = [$gwx10_XC_12, './finance-pay/pages/cashier/components/pay-type-cell/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/pay-type-cell/index.wxml'] = $gwx10_XC_12( './finance-pay/pages/cashier/components/pay-type-cell/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/pay-type-cell/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/pay-type-cell/index.js";define("finance-pay/pages/cashier/components/pay-type-cell/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{payInfo:{type:Object}}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/components/pay-type-cell/index.js'});require("finance-pay/pages/cashier/components/pay-type-cell/index.js");$gwx10_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_13 || [];
function gz$gwx10_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPayInfo']])
Z([3,'selectPayTypeFun'])
Z([[2,'?:'],[[7],[3,'isUnusableStatus']],[1,'pay-info pay-info-unusable'],[1,'pay-info']])
Z([[7],[3,'wxPayInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_13=true;
var x=['./finance-pay/pages/cashier/components/pay-type/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_13_1()
var oLD=_v()
_(r,oLD)
if(_oz(z,0,e,s,gg)){oLD.wxVkey=1
var cMD=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var oND=_n('pay-type-cell')
_rz(z,oND,'payInfo',3,e,s,gg)
_(cMD,oND)
_(oLD,cMD)
}
oLD.wxXCkey=1
oLD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/pay-type/index.wxml'] = [$gwx10_XC_13, './finance-pay/pages/cashier/components/pay-type/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/pay-type/index.wxml'] = $gwx10_XC_13( './finance-pay/pages/cashier/components/pay-type/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/pay-type/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/pay-type/index.js";define("finance-pay/pages/cashier/components/pay-type/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../common/mitt.js")),s=require("../../../../common/monitor.js"),a=e(require("../../../../common/util.js")),o=e(require("../../../../common/constants.js")),n=o.default.SHOW_MTPAY_EVENT,i=o.default.WX_JSPAY,r=o.default.CHANGE_PAY_TYPE,u=1,l=4;Component({properties:{payInfo:{type:Object,observer:"getPayInfo"},selected:{type:Boolean}},data:{wxPayInfo:{},showPayInfo:!1,isUnusableStatus:!1},methods:{getPayInfo:function(){if(a.default.isValidObject(this.properties.payInfo)){var e=this.properties.payInfo,t=e.icon,s=void 0===t?{}:t,o=e.name,n=e.exceed_desc,i=e.status_info,r=e.status,f=i;r===l&&(f=n);var p=s.enable,c=!1;r!==u&&r!==l||(p=s.disable,c=!0),this.setData({wxPayInfo:{iconUrl:p,name:o,payInfoDesc:f},showPayInfo:!0}),this.setUnstableStatus(c)}},setUnstableStatus:function(e){this.setData({isUnusableStatus:e}),t.default.emit(n,{show:e,selected:e,wxUsable:!e}),e&&(0,s.reportDetailJsError)("收银台首页支付方式不可用，请立刻处理",{payInfo:this.properties.payInfo})},selectPayTypeFun:function(){this.data.isUnusableStatus||t.default.emit(r,i)}}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/components/pay-type/index.js'});require("finance-pay/pages/cashier/components/pay-type/index.js");$gwx10_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_14 || [];
function gz$gwx10_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'crp-container'])
Z([[6],[[7],[3,'popupData']],[3,'icon']])
Z([3,'crp-icon'])
Z(z[1])
Z([[2,'==='],[[6],[[7],[3,'buttonList']],[3,'length']],[1,1]])
Z([3,'hideModal'])
Z([3,'crp-close'])
Z([3,'https://p0.meituan.net/travelcube/43e4ef28e09ec772cce538367828c4b6325.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_14=true;
var x=['./finance-pay/pages/cashier/components/risk-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_14_1()
var aPD=_n('view')
_rz(z,aPD,'class',0,e,s,gg)
var tQD=_v()
_(aPD,tQD)
if(_oz(z,1,e,s,gg)){tQD.wxVkey=1
var bSD=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(tQD,bSD)
}
var eRD=_v()
_(aPD,eRD)
if(_oz(z,4,e,s,gg)){eRD.wxVkey=1
var oTD=_mz(z,'image',['bindtap',5,'class',1,'src',2],[],e,s,gg)
_(eRD,oTD)
}
tQD.wxXCkey=1
tQD.wxXCkey=3
eRD.wxXCkey=1
eRD.wxXCkey=3
_(r,aPD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/risk-popup/index.wxml'] = [$gwx10_XC_14, './finance-pay/pages/cashier/components/risk-popup/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/risk-popup/index.wxml'] = $gwx10_XC_14( './finance-pay/pages/cashier/components/risk-popup/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/risk-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/risk-popup/index.js";define("finance-pay/pages/cashier/components/risk-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../@babel/runtime/helpers/defineProperty"),a=require("../../../../../@babel/runtime/helpers/objectSpread2"),i=e(require("../../../../common/mitt.js")),r=e(require("../../../../common/util.js")),o=require("../../../../common/analytics.js"),n=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-pay",{privacyMode:!1});Component({properties:{popupData:{type:Object},payOrderNo:{type:String},selectedPayType:{type:String}},data:{buttonList:[],lxParams:{}},attached:function(){var e=this,t=this.properties.popupData.buttonList;this.setData({buttonList:t,lxParams:{pay_type:this.properties.selectedPayType,entry:"-999",pop_scene:"-999",pay_order_id:this.properties.payOrderNo,source_type:"1",virtual_order_id:"-999"}},(function(){t.forEach((function(t,a){t.cdtime&&e.countdown(t,a)})),(0,o.moduleView)("b_pay_htzirx3b_mv",e.data.lxParams)}))},methods:{hideModal:function(){i.default.emit("risk-popup-hide")},buttonClick:function(e){var t=e.target.dataset.button,p=t.action;if(!t.cdtime)switch((0,o.moduleClick)("b_pay_htzirx3b_mc",a(a({},this.data.lxParams),{},{button_name:t.content})),this.hideModal(),p){case"close":break;case"pay":i.default.emit("risk-pay",{});break;case"jump":case"publicVerify":case"jumpAndPay":n.navigateTo({url:r.default.formatVerifyUrl(t)})}},countdown:function(e,a){var i=this;setTimeout((function(){i.setData(t({},"buttonList[".concat(a,"].cdtime"),e.cdtime-1)),e.cdtime&&i.countdown(e,a)}),1e3)}}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/components/risk-popup/index.js'});require("finance-pay/pages/cashier/components/risk-popup/index.js");$gwx10_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_15 || [];
function gz$gwx10_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'suspend-menu-box'])
Z([[7],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_15=true;
var x=['./finance-pay/pages/cashier/components/suspend-menu/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_15_1()
var oVD=_n('view')
_rz(z,oVD,'class',0,e,s,gg)
var fWD=_v()
_(oVD,fWD)
if(_oz(z,1,e,s,gg)){fWD.wxVkey=1
}
var cXD=_n('slot')
_(oVD,cXD)
fWD.wxXCkey=1
_(r,oVD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/suspend-menu/index.wxml'] = [$gwx10_XC_15, './finance-pay/pages/cashier/components/suspend-menu/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/suspend-menu/index.wxml'] = $gwx10_XC_15( './finance-pay/pages/cashier/components/suspend-menu/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/suspend-menu/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/suspend-menu/index.js";define("finance-pay/pages/cashier/components/suspend-menu/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../common/mitt.js")),r=e(require("../../../../common/constants.js"));Component({properties:{title:{type:String}},methods:{hideSuspend:function(){t.default.emit(r.default.ON_HIDE_EVENT)}}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/components/suspend-menu/index.js'});require("finance-pay/pages/cashier/components/suspend-menu/index.js");$gwx10_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_16 || [];
function gz$gwx10_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPage']])
Z([3,'mt-pay-container'])
Z([[7],[3,'alreadySucceed']])
Z([3,'triggerSetPayResultInfo'])
Z([[7],[3,'orderData']])
Z([3,'pay-type-container'])
Z([[7],[3,'wxPayInfo']])
Z([[2,'==='],[[7],[3,'selectedPayType']],[[6],[[7],[3,'constants']],[3,'WX_JSPAY']]])
Z([[7],[3,'showECNYPay']])
Z([[7],[3,'ecnyPayInfo']])
Z([[2,'==='],[[7],[3,'selectedPayType']],[[6],[[7],[3,'constants']],[3,'ECNY_PAY']]])
Z([[7],[3,'selectedBankIndex']])
Z([[7],[3,'showCreditPay']])
Z([[7],[3,'creditPayInfo']])
Z([[2,'==='],[[7],[3,'selectedPayType']],[[6],[[7],[3,'constants']],[3,'CREDIT_PAY']]])
Z([[7],[3,'showMTPay']])
Z([[7],[3,'mtPayInfo']])
Z([[2,'==='],[[7],[3,'selectedPayType']],[[6],[[7],[3,'constants']],[3,'MT_BACKUP_PAY']]])
Z([[7],[3,'bonus']])
Z([[7],[3,'selectedPayType']])
Z([[2,'||'],[[7],[3,'showECNYWallet']],[[7],[3,'showPassVerify']]])
Z([3,'modal'])
Z([[7],[3,'showECNYWallet']])
Z([3,'triggerCloseECNYWallet'])
Z([3,'triggerSetECNYOrderInfo'])
Z([3,'triggerSetSelectedBank'])
Z([3,'triggerShowPassVerify'])
Z([[7],[3,'ecnyWalletInfo']])
Z([[7],[3,'originTotalFee']])
Z(z[11])
Z(z[22])
Z([[7],[3,'showPassVerify']])
Z([[7],[3,'bankLength']])
Z([3,'triggerClosePassVerify'])
Z([3,'triggerShowECNYWallet'])
Z([3,'triggerVerifySuccess'])
Z([[7],[3,'cashdeskInfo']])
Z([[7],[3,'ecnyOrderInfo']])
Z([[6],[[7],[3,'orderData']],[3,'final_fee']])
Z(z[28])
Z(z[19])
Z([[7],[3,'selectedBank']])
Z(z[31])
Z([[7],[3,'transInfo']])
Z([[7],[3,'showBeforePop']])
Z([3,'hidePopup'])
Z([3,'beforePopClick'])
Z([[7],[3,'popData']])
Z(z[44])
Z([[7],[3,'showNopassSignPopup']])
Z(z[45])
Z([3,'cancelAndPay'])
Z(z[46])
Z(z[47])
Z(z[49])
Z([[7],[3,'showRiskPopup']])
Z([[7],[3,'payOrderNo']])
Z([[6],[[7],[3,'riskVerifyData']],[3,'popupData']])
Z(z[19])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_16=true;
var x=['./finance-pay/pages/cashier/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_16_1()
var oZD=_v()
_(r,oZD)
if(_oz(z,0,e,s,gg)){oZD.wxVkey=1
var c1D=_n('view')
_rz(z,c1D,'class',1,e,s,gg)
var e6D=_mz(z,'cashier-order-fee',['alreadySucceed',2,'bind:updateresult',1,'orderData',2],[],e,s,gg)
_(c1D,e6D)
var b7D=_n('view')
_rz(z,b7D,'class',5,e,s,gg)
var fAE=_mz(z,'pay-type',['payInfo',6,'selected',1],[],e,s,gg)
_(b7D,fAE)
var o8D=_v()
_(b7D,o8D)
if(_oz(z,8,e,s,gg)){o8D.wxVkey=1
var cBE=_mz(z,'ecny-pay-type',['payInfo',9,'selected',1,'selectedBankIndex',2],[],e,s,gg)
_(o8D,cBE)
}
var x9D=_v()
_(b7D,x9D)
if(_oz(z,12,e,s,gg)){x9D.wxVkey=1
var hCE=_mz(z,'credit-pay-type',['payInfo',13,'selected',1],[],e,s,gg)
_(x9D,hCE)
}
var o0D=_v()
_(b7D,o0D)
if(_oz(z,15,e,s,gg)){o0D.wxVkey=1
var oDE=_mz(z,'mt-pay-type',['payInfo',16,'selected',1],[],e,s,gg)
_(o0D,oDE)
}
var cEE=_mz(z,'bonus-pay-type',['bonus',18,'selectedPayType',1],[],e,s,gg)
_(b7D,cEE)
o8D.wxXCkey=1
o8D.wxXCkey=3
x9D.wxXCkey=1
x9D.wxXCkey=3
o0D.wxXCkey=1
o0D.wxXCkey=3
_(c1D,b7D)
var o2D=_v()
_(c1D,o2D)
if(_oz(z,20,e,s,gg)){o2D.wxVkey=1
var oFE=_n('view')
_rz(z,oFE,'class',21,e,s,gg)
var lGE=_v()
_(oFE,lGE)
if(_oz(z,22,e,s,gg)){lGE.wxVkey=1
var tIE=_mz(z,'ecny-wallet',['bind:closeECNYWallet',23,'bind:setECNYOrderInfo',1,'bind:setSelectedBank',2,'bind:showPassVerify',3,'ecnyWalletInfo',4,'originalFee',5,'selectedBankIndex',6,'showECNYWallet',7],[],e,s,gg)
_(lGE,tIE)
}
var aHE=_v()
_(oFE,aHE)
if(_oz(z,31,e,s,gg)){aHE.wxVkey=1
var eJE=_mz(z,'pass-verify',['bankLength',32,'bind:closePassVerify',1,'bind:showECNYWallet',2,'bind:verifySuccess',3,'cashdeskInfo',4,'ecnyOrderInfo',5,'finalFee',6,'originalFee',7,'payType',8,'selectedBank',9,'showPassVerify',10,'transInfo',11],[],e,s,gg)
_(aHE,eJE)
}
lGE.wxXCkey=1
lGE.wxXCkey=3
aHE.wxXCkey=1
aHE.wxXCkey=3
_(o2D,oFE)
}
var l3D=_v()
_(c1D,l3D)
if(_oz(z,44,e,s,gg)){l3D.wxVkey=1
var bKE=_mz(z,'nopass-check-popup',['bind:hidePopup',45,'bind:rBtnClick',1,'popData',2,'show',3],[],e,s,gg)
_(l3D,bKE)
}
var a4D=_v()
_(c1D,a4D)
if(_oz(z,49,e,s,gg)){a4D.wxVkey=1
var oLE=_mz(z,'nopass-sign-popup',['bind:closeNoPassPopup',50,'bind:lBtnClick',1,'bind:rBtnClick',2,'popData',3,'show',4],[],e,s,gg)
_(a4D,oLE)
}
var t5D=_v()
_(c1D,t5D)
if(_oz(z,55,e,s,gg)){t5D.wxVkey=1
var xME=_mz(z,'risk-popup',['payOrderNo',56,'popupData',1,'selectedPayType',2],[],e,s,gg)
_(t5D,xME)
}
o2D.wxXCkey=1
o2D.wxXCkey=3
l3D.wxXCkey=1
l3D.wxXCkey=3
a4D.wxXCkey=1
a4D.wxXCkey=3
t5D.wxXCkey=1
t5D.wxXCkey=3
_(oZD,c1D)
}
oZD.wxXCkey=1
oZD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/index.wxml'] = [$gwx10_XC_16, './finance-pay/pages/cashier/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/index.wxml'] = $gwx10_XC_16( './finance-pay/pages/cashier/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/index.js";define("finance-pay/pages/cashier/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../@babel/runtime/helpers/objectSpread2"),t=e(require("../../common/mitt.js")),r=require("../../common/initialize.js"),o=e(require("../../common/ajax.js")),s=e(require("../../common/env.js")),i=e(require("../../common/util.js")),n=e(require("./components/mt-pay-class/index.js")),c=require("../../common/analytics.js"),d=require("../../business/common-callback.js"),l=require("../../common/monitor.js"),u=e(require("../../common/constants.js")),p=require("../../business/subscribe.js"),f=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-pay",{privacyMode:!1}),y=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,h=getApp(),m="staging"===s.default.envRuntime,_="cashier-start",P="cashier-fetch-success",g="cashier-fetch-success-session",b="cashier-submit-btn",T="cashier-directpay-success",w="cashier-pay-success",v="cashier-pay-fail",k="pay_result",D="cashier_onready",S="show_ECNY",C="show_credit_pay",I=u.default.SHOW_MTPAY_EVENT,M=u.default.WX_JSPAY,E=u.default.ECNY_PAY,x=u.default.MT_BACKUP_PAY,N=u.default.DATA_SWITCH_EVENT,V=u.default.DISABLED_BONUS_EVENT,A=u.default.CHANGE_PAY_TYPE,R=u.default.CHANGE_BANKLIST,q=u.default.STORAGE_RESULT,B=u.default.PAY_TYPE_FOR_BUSINESS,O=u.default.PAY_TYPE_STATUS,U=u.default.CREDIT_PAY;y({data:{constants:u.default,ttiStartTime:0,originTotalFee:0,orderData:{},bonus:{},bonusUseSwitch:!1,selectedPayType:M,showPage:!1,manualChangePayType:!1,eventSwitchResponse:!1,wxPayInfo:{},wxUsable:!0,degradeMode:!1,showMTPay:!1,cashdeskInfo:{},transInfo:{},mtPayInfo:{name:"美团支付",status:0,pay_type:x,status_info:"",icon:{disable:"https://p0.meituan.net/pay/f541441e59a1a2bf7974214486ce74671164.png",enable:"https://p1.meituan.net/pay/18c284e4fda1d48765e5d4a22f694dab1766.png"}},alreadySucceed:!1,showECNYPay:!1,showECNYWallet:!1,showCreditPay:!1,creditPayInfo:{},ecnyPayInfo:{},ecnyWalletInfo:{},bankLength:0,showPassVerify:!1,selectedBank:{},ecnyOrderInfo:{},showBeforePop:!1,showNopassSignPopup:!1,pop_window:{},popData:{},hasClickBeforePop:!1,popupAlreadyPop:!1,selectedBankIndex:-1,livePay:"0",riskVerifyData:{},showRiskPopup:!1,payOrderNo:"",pageUnload:!1},pageCustomData:{payResultStatus:"",resultSouceType:"",errorMessage:{},speedStartTime:0,hasReported:!1,throttlePayBtn:!1,standardParam:"",callICashier:!1,pop_scene:1},onShow:function(){var e=this;if(this.data.hasClickBeforePop){var a=f.getStorageSync("passwordFreeSignSuccess");f.removeStorageSync("passwordFreeSignSuccess");var r=0;a?this.setData({"wxPayInfo.no_password_status":!0}):(f.showToast({title:"未查询到开通结果或开通失败，将正常使用验密支付",icon:"none",duration:3e3,mask:!0}),r=3e3),setTimeout((function(){e.requestThirdDirectpay()}),r),this.setData({hasClickBeforePop:!1})}s.default.verifyToken&&(t.default.emit("risk-pay",{verifyToken:s.default.verifyToken}),s.default.setVerifyToken("")),"1"===s.default.verifyResult&&(t.default.emit("risk-pay"),s.default.setVerifyResult("2"))},onLoad:function(e){var a=e.fromSDK||"0";(0,r.init)(e),(0,l.reportMetric)("miniprogram_cashier_onload_start",{fromSDK:a}),(0,c.systemCheck)("b_pay_77f1ad4y_sc",{entry:a}),this.setData({ttiStartTime:Date.now(),livePay:e.live_pay},(function(){(0,l.reportMetric)("miniprogram_cashier_onload_end",{fromSDK:a})})),(0,l.reportPageLoad)(),(0,l.reportMetric)(_),this.pageCustomData.speedStartTime=this.data.ttiStartTime||Date.now(),this.removeResultStorageSync(),i.default.getFingerPrint().then((function(e){s.default.setCommonParams({nb_fingerprint:e})})).catch((function(e){(0,l.reportDetailJsError)("收银台 finger print 格式化异常",{error:i.default.formatError(e)})})),this.setCommonParams(),this.initQueryParams(e),this.checkParams(e),s.default.setSubscribeMessage(),s.default.setPayResultInfo(),s.default.setPromotion(),this.fetchPageData()},onReady:function(){(0,l.reportMetric)(D),(0,c.systemCheck)("b_pay_9vinmi13_sc",{entry:s.default.fromSDK,duration:Date.now()-this.pageCustomData.speedStartTime})},onUnload:function(){this.setData({pageUnload:!0}),t.default.all.forEach((function(e,a){t.default.off(a)}));var e=s.default.payResultInfo,r=e.payResultStatus,o=e.resultSouceType,i=void 0===o?"":o,n=e.errorMessage;r||(r=q.default),(0,d.setResultStorageSync)(r);var c=Object.keys(s.default.promotion||{}).length>0;if(!this.pageCustomData.callICashier&&!c){var u=s.default.subscribeMessage,p=a(a({},n),{},{resultSouceType:i,cashierType:"standard-miniprogram-cashier"});Object.keys(u).length>0&&(p.subscribeMessage=u),(0,d.callbackSDKPay)(r,p),(0,l.owlDestroy)()}},setCommonParams:function(){var e=h.globalData,a=e.userId,t=e.openId,r=e.uuid,o=e.cityId,i=e.token,n=e.appid,c=e.location,d=void 0===c?{}:c,l=e.sysInfo,u=void 0===l?{}:l,p=e.mt_localCity,f=void 0===p?{}:p,y=e.mtpayCityId;s.default.setCommonParams({token:i,userid:a||"",openid:t,app_id:n,nb_uuid:r,nb_ci:y||f&&f.id||o||"",nb_location:d?"".concat(d.orig_latitude||d.latitude||0,"_").concat(d.orig_longitude||d.longitude||0):"0_0",nb_appversion:u&&u.version,nb_os:u&&u.platform,wxSDKVersion:u&&u.SDKVersion,outer_business_data:s.default.queryUrlParams.ext_param||""})},initQueryParams:function(e){var a={};Object.keys(e).forEach((function(t){a[t]=decodeURIComponent(e[t])})),e.callback_app_id===s.default.commonParams.app_id&&s.default.setIsSameMiniprogram(!0),"1"!==a.fromSDK&&(h.financePay={}),s.default.setSwimlane(a.swimlane),s.default.setTradeNo(a.tradeno),s.default.setPayToken(a.pay_token),s.default.setMerchantQueryParams({callbackAppId:a.callback_app_id,callbackPath:a.callback_path,from:a.from,extParam:a.ext_param||"",h5Scheme:a.h5_scheme||"/index/pages/h5/h5?weburl=",callbackType:a.callback_type||"redirectTo",rootPath:a.root_path||s.default.merchantQueryParams.rootPath}),s.default.setEnvRuntime(a.runtime||"production"),s.default.setFromSDK(a.fromSDK||"0");var t=a.tmplIds||"";if(t)try{s.default.setTmplIds(JSON.parse(t)),s.default.setSubscribeInfo({bizType:a.bizType||"",scenesType:a.scenesType||""})}catch(e){(0,l.reportDetailJsError)("tmplIds 入参异常",{queryUrlParams:a})}try{this.pageCustomData.standardParam=a.standardParam;var r=JSON.parse(a.standardParam||"{}");s.default.setPayMemberId(r.payMemberId||""),s.default.setCif(r.cif||"")}catch(e){(0,l.reportDetailJsError)("业务入参 standardParam 通过 JSON.parse 转换失败",{error:i.default.formatError(e)},"error")}},fetchPageData:function(){var e=this,t="".concat(i.default.getOrigin(),"/cashier/dispatcher");s.default.payMemberId&&(t="".concat(t,"?member_id=").concat(s.default.payMemberId)),s.default.commonParams.token&&s.default.commonParams.openid||this.setCommonParams(),(0,o.default)(t,a(a(a({},s.default.commonParams),s.default.staticData),{},{tradeno:s.default.tradeno,pay_token:s.default.payToken})).then((function(a){if(!e.data.pageUnload){e.addEventListeners();var t=a.cashier_info,r=a.cashier_type,o=a.pop_window,s=void 0===o?{}:o,i=t[r]||{},d=i.subject,u=i.total_fee,p=i.expire_time,f=i.current_time,y=i.order_info,h=i.pay_info,m=i.bonus,_=void 0===m?{}:m;e.setData({bonus:_,showPage:!0,originTotalFee:u,bonusUseSwitch:_.bonusUseSwitch,pop_window:s,orderData:{subject:d,total_fee:u,final_fee:u,expire_time:p,current_time:f,order_info:y}},(function(){e.reportTTIPoint()})),e.reportPageView(h),s&&"beforePay"===s.pop_scene&&(7===s.type?(e.setData({popData:s.pop_detail_info,showBeforePop:!0}),(0,c.moduleView)("b_pay_mqiifhpz_mv")):2===s.type&&1===h.length&&e.filterPayInfoArray(h,M).length),n.default.setCashierType(r),e.filterWxjspay(h),e.filterECNYPay(h),e.filterCreditPay(h),e.autoDirectpayFun(h,_),e.pageCustomData.hasReported||(e.pageCustomData.hasReported=!0,(0,l.reportMetric)(g)),(0,l.reportMetric)(P)}})).catch((function(a){e.callbackSpecialStorage(a.code,a.message),(0,d.handleCommonError)(a)}))},reportTTIPoint:function(){(0,l.reportPoint)(20,Date.now()-this.pageCustomData.speedStartTime)},filterWxjspay:function(e){var a=e.filter((function(e){return e.pay_type===M}));a.length>0?(this.setData({wxPayInfo:a[0]}),this.data.selectedPayType===M&&this.data.wxPayInfo.no_password_status&&(0,c.moduleView)("b_pay_2axvq77o_mv")):(t.default.emit(I,{show:!0,selected:!0,wxUsable:!1}),(0,l.reportDetailAjaxError)("收银台首页未下发微信支付,请尽快排查",{payInfo:e}))},filterECNYPay:function(e){var a=e.filter((function(e){return e.pay_type===E}));if(a.length>0){var t=a[0]||{},r=t.banklist_page||{},o=r.banklist||[],s=o.find((function(e){return e.selected}))||o[0],n=i.default.getProp(s,["discounts","no_balance","reduce"],0),c=0;c=this.data.originTotalFee-n>0?(this.data.originTotalFee-n).toFixed(2):0,this.setData({showECNYPay:!0,ecnyWalletInfo:r,selectedBank:s,bankLength:o.length,ecnyPayInfo:{name:t.name||"",status:t.status||-1,pay_type:t.pay_type||"",status_info:t.status_info||"",exceed_desc:t.exceed_desc||"",icon:t.icon||"",banklist:o},ecnyOrderInfo:{totalFee:c}}),(0,l.reportMetric)(S)}},filterCreditPay:function(e){var a=e.filter((function(e){return e.pay_type===U}));if(a.length>0){var t=a[0]||{};this.setData({showCreditPay:!0,creditPayInfo:t}),(0,l.reportMetric)(C)}},addEventListeners:function(){this.bonusSwitchListener(),this.showMTPayListener(),this.changePayTypeListener(),this.showMTPayPasswordVerifyListener(),this.changeBankListListener(),this.riskVerifyListener()},showMTPayListener:function(){var e=this;t.default.on(I,(function(a){e.setData({showMTPay:a.show,wxUsable:a.wxUsable}),a.show&&a.selected&&t.default.emit(A,x)}))},changePayTypeListener:function(){var e=this;t.default.on(A,(function(a){e.setData({selectedPayType:a,manualChangePayType:!0,"orderData.showTotalFee":!1,"orderData.total_fee":e.data.originTotalFee,"orderData.final_fee":e.data.originTotalFee},(function(){t.default.emit(V,a===x||a===E)}))}))},changeBankListListener:function(){var e=this;t.default.on(R,(function(a){var r=a.payType,o=a.bankIndex,s=i.default.getProp(e.data,["ecnyWalletInfo","banklist"],[]),n=i.default.getProp(s[o],["discounts","no_balance","reduce"],0),c=0;c=e.data.originTotalFee-n>0?(e.data.originTotalFee-n).toFixed(2):0;var d=Number(e.data.originTotalFee)!==Number(c);e.setData({selectedPayType:r,selectedBankIndex:o,selectedBank:s[o],"orderData.showTotalFee":d,"orderData.final_fee":c,ecnyOrderInfo:{totalFee:c}}),t.default.emit(V,r===E)}))},bonusSwitchListener:function(){var e=this;t.default.on(N,(function(a){var t=Math.round(100*(e.data.originTotalFee-e.data.bonus.bonusReduce))/100;t<=.01&&(t=.01);var r=a.switchStatus?t:e.data.originTotalFee,o=e.data.originTotalFee!==r;e.setData({eventSwitchResponse:!0,bonusUseSwitch:a.switchStatus}),e.data.selectedPayType!==E&&e.setData({"orderData.showTotalFee":o,"orderData.final_fee":r})}))},showMTPayPasswordVerifyListener:function(){var e=this;t.default.on("show-mtpay-password",(function(t){e.setData({showPassVerify:t.show,cashdeskInfo:t.cashdeskInfo,transInfo:a(a({},i.default.getProp(t.cashdeskInfo,["trans_info"],{})),{},{bonusUseSwitch:e.data.bonusUseSwitch})})}))},autoDirectpayFun:function(e,a){var t=e.length,r=this.filterPayInfoArray(e,M),o=1===t&&1===r.length,s=i.default.isValidObject(a),n=!(s&&a.bonusReduce<=0)&&a.bonusUseSwitch,c=!0;0===this.filterPayInfoArray(e,E).length&&(c=!1);var d=!0;0===this.filterPayInfoArray(e,U).length&&(d=!1),this.data.degradeMode||this.data.showBeforePop||this.data.showNopassSignPopup||!(o&&!s||o&&s&&n||t>1&&1===r.length&&!c&&!d)||this.submitPay()},filterPayInfoArray:function(e,a){return e.filter((function(e){return e.pay_type===a&&(e.status===O.normal||e.status===O.unstable)}))},triggerCloseECNYWallet:function(){this.setData({showECNYWallet:!1})},triggerShowPassVerify:function(){this.setData({showPassVerify:!0,showECNYWallet:!1})},triggerClosePassVerify:function(){this.setData({showPassVerify:!1})},triggerSetSelectedBank:function(e){var a=this;t.default.emit(R,{payType:this.data.selectedPayType,bankIndex:e.detail.selectedBankIndex}),this.setData({showECNYWallet:!1}),f.showLoading({title:"加载中"}),setTimeout((function(){f.hideLoading(),a.triggerShowPassVerify(),a.requestThirdDirectpay()}),300)},triggerSetECNYOrderInfo:function(e){this.setData({ecnyOrderInfo:e.detail.ecnyOrderInfo})},triggerShowECNYWallet:function(){i.default.getProp(this.data,["ecnyWalletInfo","banklist"],[]).length<2||this.setData({showECNYWallet:!0,showPassVerify:!1})},triggerVerifySuccess:function(){this.requestThirdDirectpay(s.default.verifyToken)},submitPay:function(){(0,c.moduleClick)("b_pay_oy0os0td_mc"),(0,c.moduleClick)("b_5l4Io");var e=this.data.selectedPayType;this.hidePopup(),e===x?this.degradeToICashier():e===U?this.requestMTPay():e===M&&this.data.pop_window&&2===this.data.pop_window.type&&!this.data.popupAlreadyPop?(this.pageCustomData.pop_scene=2,this.showNopassSignPopup()):this.requestThirdDirectpay()},requestMTPay:function(){var e=this,a=this.data.selectedPayType;if(!this.pageCustomData.throttlePayBtn){this.pageCustomData.throttlePayBtn=!0,(0,l.reportMetric)(b,{payType:this.data.selectedPayType});var t={pay_type:a,ext_param:s.default.merchantQueryParams.extParam,outer_business_data:s.default.merchantQueryParams.extParam};this.data.bonusUseSwitch&&(t.bonus_reduce_switchs=1,t.payExtendParams=JSON.stringify({bonus_reduce_switchs:1})),n.default.initMTPay(t,(function(a){e.showPassVerify&&e.setData({showPassVerify:!1}),e.paySuccessAction(a)}),(function(){e.resetThrottle()}))}},requestThirdDirectpay:function(){var e=this,r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!this.pageCustomData.throttlePayBtn){this.pageCustomData.throttlePayBtn=!0;var u=a(a(a(a({},s.default.commonParams),s.default.staticData),n),{},{tradeno:s.default.tradeno,pay_token:s.default.payToken,pay_type:this.data.selectedPayType});if("1"===this.data.livePay&&(u.ext_param=JSON.stringify({live_pay:"1"})),this.data.selectedPayType===M&&(u.no_password_status=this.data.wxPayInfo.no_password_status?"true":"false",this.data.wxPayInfo.no_password_status&&((0,c.setTag)("c_PJmoK",{bid:"b_pay_2axvq77o_mc"}),(0,c.moduleClick)("b_pay_2axvq77o_mc"))),this.data.selectedPayType===E){var p=i.default.getProp(this.data,["selectedBank","card_info","token_id"],"");u.token_id=p,r&&(u.verify_token=r,u.cashticket_code=i.default.getProp(this.data.selectedBank,["discounts","no_balance","cashticket_code"],""),u.campaign_id=i.default.getProp(this.data.selectedBank,["discounts","no_balance","campaign_id"],""))}this.data.bonusUseSwitch&&(u.bonus_reduce=this.data.bonus.bonusReduce.toString()),this.data.payOrderNo&&(u.verify_pay_order_id=this.data.payOrderNo),r&&(u.verify_token=r);var y="".concat(i.default.getOrigin(),"/cashier/directpay");s.default.payMemberId&&(y="".concat(y,"?member_id=").concat(s.default.payMemberId)),s.default.commonParams.token&&s.default.commonParams.openid||this.setCommonParams(),(0,o.default)(y,u).then((function(a){if(!e.data.pageUnload){if(e.data.selectedPayType===E)e.resetThrottle(),r?e.paySuccessAction(a):e.callECNYPay(a);else if(e.data.selectedPayType===M){if(a&&a.riskVerifyData){var o={riskVerifyFlag:"1"};return a.riskVerifyData.riskVerifyToken&&(o.verify_token=a.riskVerifyData.riskVerifyToken),e.resetThrottle(),e.data.payOrderNo=a.payOrderNo||"",t.default.off("risk-pay"),t.default.on("risk-pay",(function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.requestThirdDirectpay(a.verifyToken||"",o)})),void(2===a.riskVerifyData.navigateType?(f.showToast({title:a.riskVerifyData.verifyData.toastBeforeVerify,mask:!0,duration:2e3,icon:"none"}),setTimeout((function(){f.navigateTo({url:i.default.formatVerifyUrl(a.riskVerifyData.verifyData)})}),2e3)):(e.setData({payOrderNo:e.data.payOrderNo}),t.default.emit("risk-verify",a.riskVerifyData)))}if(e.data.wxPayInfo.no_password_status&&!a.no_password_pay_status)return f.showToast({title:"因网络原因，部分订单需输入密码",icon:"none",duration:2e3,mask:!0}),(0,c.moduleView)("b_pay_5356q2ri_mv"),void setTimeout((function(){e.callWXPayment(a)}),2e3);e.callWXPayment(a)}(0,c.systemCheck)("b_pay_gh8rhzi0_sc"),(e.data.selectedPayType===M||e.data.selectedPayType===E&&r)&&(0,l.reportMetric)(T,{payType:e.data.selectedPayType})}})).catch((function(a){e.resetThrottle(),e.callbackSpecialStorage(a.code,a.message),(0,d.handleCommonError)(a),a.level!==d.CommonErrorLevel.MODAL_EXIT&&a.level!==d.CommonErrorLevel.EXIT&&e.data.selectedPayType===M&&e.failToShowMTPay()})),(0,l.reportMetric)(b,{payType:this.data.selectedPayType})}},callECNYPay:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=i.default.urlParse(e.verify_url).orderNo||"";s.default.setOrderNo(a),this.triggerShowPassVerify()},callWXPayment:function(){var e=this,a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if("alipaywap"!==a.pay_type){var t={};try{t=JSON.parse(a.url)}catch(e){return void(0,l.reportDetailJsError)("收银台 directpay JSON.parse 转换失败",{error:i.default.formatError(e),url:a.url},"error")}delete t.appId,t.success=function(){a.promotion?e.paySuccessAction(a):(0,p.subscribeHandler)(e.paySuccessAction,a)},t.fail=function(a){(0,l.reportMetric)(v,a),"requestPayment:fail:cancel"===a.errMsg||"requestPayment:fail cancel"===a.errMsg||"requestPayment:fail user close qrcode"===a.errMsg?(s.default.setPayResultInfo(q.cancel,B.wx,a),(0,l.reportMetric)(k,{result:"cancel"})):(e.failToShowMTPay(),s.default.setPayResultInfo(q.fail,B.wx,a),(0,l.reportMetric)(k,{result:"fail"}),(0,l.reportDetailJsError)("收银台支付失败",{error:a}))},t.complete=function(){e.resetThrottle()},"1"===this.data.livePay?f.requestOrderPayment(t):f.requestPayment(t)}else a.promotion?this.paySuccessAction(a):(0,p.subscribeHandler)(this.paySuccessAction,a)},paySuccessAction:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};(0,c.moduleClick)("b_293fe8or"),(0,l.reportMetric)(w,{payType:this.data.selectedPayType}),(0,l.reportMetric)(k,{result:"success",payType:this.data.selectedPayType}),t.default.emit("on-order-success"),this.submitCallback(e)},resetThrottle:function(){this.pageCustomData.throttlePayBtn=!1},failToShowMTPay:function(){t.default.emit(I,{show:!0,selected:!1,wxUsable:!0}),this.setData({degradeMode:!0})},submitCallback:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(this.setData({alreadySucceed:!0}),s.default.setPayResultInfo(q.success,B.wx),e.promotion){s.default.setPromotion(e.promotion);var a="".concat(s.default.merchantQueryParams.rootPath||"","/finance-pay/pages/promotion/index?tradeno=").concat(s.default.tradeno,"&timestamp=").concat((new Date).getTime());return(0,c.systemCheck)("b_pay_miniprogram_payed_dialog_start_sc"),void(0,d.redirectToCurrMiniprogram)(a)}"navigateBack"!==s.default.merchantQueryParams.callbackType?s.default.isSameMiniprogram?(0,d.redirectToCurrMiniprogram)(s.default.merchantQueryParams.callbackPath):(0,d.backOtherMiniprogram)(s.default.tradeno,!0):(0,d.backMiniprogram)()},checkParams:function(e){["tradeno","pay_token","callback_app_id","callback_path","from"].forEach((function(a){e[a]||(m&&f.showModal({content:"接入参数错误 ".concat(a," 字段未传"),confirmText:"知道了",showCancel:!1}),(0,l.reportDetailJsError)("接入参数错误 ".concat(a," 未传"),{params:e}))}))},degradeToICashier:function(){if(!this.pageCustomData.throttlePayBtn){this.pageCustomData.throttlePayBtn=!0,(0,l.reportMetric)(b,{payType:x});var e={auth:"v2",token:s.default.commonParams.token,tradeno:s.default.tradeno,pay_token:s.default.payToken,pay_success_url:s.default.merchantQueryParams.callbackPath,nb_app:s.default.staticData.nb_app,nb_location:s.default.commonParams.nb_location,nb_ci:s.default.commonParams.nb_ci,openid:s.default.commonParams.openid,app_id:s.default.commonParams.app_id,nb_uuid:s.default.commonParams.nb_uuid,ext_param:s.default.merchantQueryParams.extParam,outer_business_data:s.default.merchantQueryParams.extParam,degrade_ext_param:this.pageCustomData.standardParam,degradeFromMiniprogramSDK:1,callback_type:s.default.merchantQueryParams.callbackType},a={tradeno:s.default.tradeno,from:s.default.merchantQueryParams.from,icashier:"1"},t=i.default.getOrigin(),r="".concat(t,"/i/cashier/show/index?").concat(i.default.stringify(e));this.pageCustomData.callICashier=!0;var o="/finance-pay/pages/h5/index?weburl=".concat(encodeURIComponent(r),"&").concat(i.default.stringify(a));s.default.merchantQueryParams.rootPath&&(o="".concat(s.default.merchantQueryParams.rootPath).concat(o)),(0,d.redirectToCurrMiniprogram)(o)}},removeResultStorageSync:function(){f.removeStorageSync("FINANCE_PAY_RESULT")},callbackSpecialStorage:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";"117003"===e?s.default.setPayResultInfo(q.success,B.mt):s.default.setPayResultInfo(q.fail,B.mt,{message:"".concat(a,"(").concat(e,")")})},triggerSetPayResultInfo:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};s.default.setPayResultInfo(e.detail.payResultStatus,e.detail.resultSouceType,e.detail.errorMessage)},reportPageView:function(e){var a="-999";e&&e.length&&(a=(a=e.reduce((function(e,a){return e+"|".concat(a.pay_type)}),"")).replace(/\|/,"")),(0,c.pageView)("c_PJmoK",{credit_style:"-999",merchant_no:"-999",mtcreditpay_status:"-999",open_source:"-999",sub_type:"0",pay_type:this.data.selectedPayType,sub_pay_type:a})},hidePopup:function(){this.data.showNopassSignPopup&&(0,c.moduleClick)("b_pay_t95w3p9t_mc",{pop_scene:this.pageCustomData.pop_scene}),this.setData({showBeforePop:!1,showNopassSignPopup:!1})},beforePopClick:function(){var e=this;if(this.data.showNopassSignPopup){this.setData({hasClickBeforePop:!0}),(0,c.setTag)("c_PJmoK",{bid:"b_pay_ib1chjo6_mc",pop_scene:this.pageCustomData.pop_scene}),(0,c.moduleClick)("b_pay_ib1chjo6_mc",{pop_scene:this.pageCustomData.pop_scene}),this.hidePopup();var a=setTimeout((function(){clearTimeout(a),f.navigateTo({url:e.data.popData.redirect_url})}),100)}else(0,c.moduleClick)("b_pay_6objva15_mc"),this.submitPay()},cancelAndPay:function(){(0,c.moduleClick)("b_pay_yhgtopz3_mc",{pop_scene:this.pageCustomData.pop_scene}),this.hidePopup(),this.requestThirdDirectpay()},showNopassSignPopup:function(){(0,c.moduleView)("b_pay_zau2i017_mv",{pop_scene:this.pageCustomData.pop_scene}),this.setData({popData:this.data.pop_window.pop_detail_info,showNopassSignPopup:!0,popupAlreadyPop:!0})},riskVerifyListener:function(){var e=this;t.default.on("risk-verify",(function(a){t.default.emit("close-verify-modal"),e.setData({riskVerifyData:a,showRiskPopup:1===a.navigateType})})),t.default.on("risk-popup-hide",(function(){e.setData({showRiskPopup:!1})}))}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/index.js'});require("finance-pay/pages/cashier/index.js");$gwx10_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_17 || [];
function gz$gwx10_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'orderForm'])
Z([3,'radioGroupChange'])
Z([3,'radioGroup'])
Z([3,'true'])
Z([3,'sdk'])
Z([3,'page'])
Z([3,'sign'])
Z([3,'runtimeChange'])
Z([3,'demo-value'])
Z([3,'selector'])
Z([3,'runtime'])
Z([[6],[[7],[3,'staticData']],[3,'runtimeList']])
Z([[6],[[7],[3,'inputData']],[3,'runtime']])
Z([3,'productTypeChange'])
Z(z[8])
Z(z[9])
Z([3,'productType'])
Z([[6],[[7],[3,'staticData']],[3,'productType']])
Z([[6],[[7],[3,'inputData']],[3,'productType']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_17=true;
var x=['./finance-pay/pages/debug/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_17_1()
var fOE=_n('form')
_rz(z,fOE,'bindsubmit',0,e,s,gg)
var cPE=_mz(z,'radio-group',['bindchange',1,'name',1],[],e,s,gg)
var hQE=_mz(z,'radio',['checked',3,'value',1],[],e,s,gg)
_(cPE,hQE)
var oRE=_n('radio')
_rz(z,oRE,'value',5,e,s,gg)
_(cPE,oRE)
var cSE=_n('radio')
_rz(z,cSE,'value',6,e,s,gg)
_(cPE,cSE)
_(fOE,cPE)
var oTE=_mz(z,'picker',['bindchange',7,'class',1,'mode',2,'name',3,'range',4,'value',5],[],e,s,gg)
_(fOE,oTE)
var lUE=_mz(z,'picker',['bindchange',13,'class',1,'mode',2,'name',3,'range',4,'value',5],[],e,s,gg)
_(fOE,lUE)
_(r,fOE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/debug/index.wxml'] = [$gwx10_XC_17, './finance-pay/pages/debug/index.wxml'];else __wxAppCode__['finance-pay/pages/debug/index.wxml'] = $gwx10_XC_17( './finance-pay/pages/debug/index.wxml' );
	;__wxRoute = "finance-pay/pages/debug/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/debug/index.js";define("finance-pay/pages/debug/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/objectSpread2"),e=a(require("../../../npm/@fdfe/mp-cashier/dist/index.js")),n=a(require("../../common/ajax.js")),i=a(require("../../common/util.js")),r=require("../../business/common-callback.js"),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-pay",{privacyMode:!1}),c=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,u=getApp();c({data:{inputData:{runtime:0,productType:"0",productName:"测试订单",payFeeCent:"2",expireTime:0,sellerId:"11000002029894",callback_type:"redirectTo",callback_path:"/finance-pay/pages/debug/result",callback_app_id:"wxde8ac0a21135c07d",from:"demo_test",h5_scheme:"",ext_param:"",outer_business_data:"",tradeno:"",pay_token:"",extraInfo:"",tmplIds:"oiy8aKLjwuhOMLGOtIy-fqA0aN4PI8KIFWhNot3GSLU",swimlane:"qiuxiru-mnnwc",root_path:"",payType:"wxjspay",planId:"12",live_pay:""},staticData:{riskParam:'{"partner":10}',productDesc:"test",subSellerName:"子商户名称-测试",orderTitle:"订单展示标题",productUrl:"",noLogin:0,noLoginUserId:0,distAccountInfo:"",poiId:"",orderInfo:"",dealInfo:"",nb_app:"weixin",runtimeList:["test","staging","production"],productType:["普通支付","合单支付"],signIphPayMerchantNo:0x95f429d32c2000},loginData:{}},onLoad:function(){var a=this;u.mtpay=e.default.mtpay,getApp().login().then((function(){var t=u.globalData,e=t.userId,n=t.openId,i=t.appid,r=t.uuid,o=t.cityId,c=t.token,s=t.location,p=void 0===s?{}:s,d=t.sysInfo,l=void 0===d?{}:d,m=p.orig_latitude,y=p.latitude,h=p.orig_longitude,f=p.longitude;a.setData({loginData:{token:c,userid:e,openId:n,appId:i,nb_uuid:r,nb_ci:o,nb_location:"".concat(m||y||0,"_").concat(h||f||0),wxSDKVersion:l.SDKVersion,system:l.system}})}))},orderForm:function(a){var e=a.detail.value;this.setData({inputData:e});var n=t(t(t({},this.data.inputData),this.data.loginData),this.data.staticData);if(n.sellerId||delete n.sellerId,"page"===e.radioGroup)this.enterFinancePayPage(n);else if("sdk"===e.radioGroup){var i=u.mtpay&&u.mtpay.requestFinancePaySDKInfo()||"";this.enterFinancePaySDK(t(t({},i),n))}else"sign"===e.radioGroup&&o.navigateTo({url:"../sign/index?lanch_sign=1&runtime=".concat(this.data.staticData.runtimeList[this.data.inputData.runtime],"&swimlane=").concat(this.data.inputData.swimlane)})},enterFinancePayPage:function(a){var e=this,c=this.data.staticData.runtimeList[this.data.inputData.runtime];(0,n.default)("".concat(i.default.getOrigin(c),"/demo/genorder"),t({},a)).then((function(a){e.setData({"inputData.tradeno":a.tradeNo,"inputData.pay_token":a.payToken,"inputData.callback_path":"".concat(e.data.inputData.callback_path,"?tradeno=").concat(a.tradeNo,"&runtime=").concat(e.data.staticData.runtimeList[e.data.inputData.runtime])},(function(){var a=e.data.inputData.tmplIds,n=[];a&&(n=a.split(","));var r=t(t({},e.data.inputData),{},{runtime:c,tmplIds:JSON.stringify(n)});o.navigateTo({url:"../cashier/index?".concat(i.default.stringify(r))})}))})).catch((function(a){(0,r.handleCommonError)(a)}))},enterFinancePaySDK:function(a){var e=this,o=this.data.staticData.runtimeList[this.data.inputData.runtime],c="".concat(i.default.getOrigin(o),"/demo/").concat("0"===this.data.inputData.productType?"quickpay":"mergequickpay");(0,n.default)(c,t({},a)).then((function(a){var n=a.tradeNo,i=a.payToken,r=a.productInfo;e.setData({"inputData.tradeno":n,"inputData.pay_token":i,"inputData.callback_path":"".concat(e.data.inputData.callback_path,"?tradeno=").concat(n,"&runtime=").concat(o)},(function(){var a=e.data.inputData.tmplIds,n=[];a&&(n=a.split(","));var i=t(t({},e.data.inputData),{},{runtime:o,tmplIds:JSON.stringify(n),productInfo:r,bizType:"cashier_bizType",scenesType:"cashier_scenesType",success:function(){return console.log(":::Pay Success Callback.")},fail:function(){return console.log(":::Pay Fail Callback.")},cancel:function(){return console.log(":::Pay Cancel Callback.")}});u.mtpay.requestFinancePayment(i)}))})).catch((function(a){(0,r.handleCommonError)(a)}))},runtimeChange:function(a){var t=a.detail.value;this.setData({"inputData.runtime":t})},productTypeChange:function(a){var t=a.detail.value;this.setData({"inputData.productType":t})}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/debug/index.js'});require("finance-pay/pages/debug/index.js");$gwx10_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_18 || [];
function gz$gwx10_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_18=true;
var x=['./finance-pay/pages/debug/result.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_18_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/debug/result.wxml'] = [$gwx10_XC_18, './finance-pay/pages/debug/result.wxml'];else __wxAppCode__['finance-pay/pages/debug/result.wxml'] = $gwx10_XC_18( './finance-pay/pages/debug/result.wxml' );
	;__wxRoute = "finance-pay/pages/debug/result";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/debug/result.js";define("finance-pay/pages/debug/result.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../common/initialize.js");(0,require("../../../npm/@mtfe/archer/dist/es6/index.js").page)({onLoad:function(e){(0,i.init)(e)}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/debug/result.js'});require("finance-pay/pages/debug/result.js");$gwx10_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_19 || [];
function gz$gwx10_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_19=true;
var x=['./finance-pay/pages/h5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_19_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/h5/index.wxml'] = [$gwx10_XC_19, './finance-pay/pages/h5/index.wxml'];else __wxAppCode__['finance-pay/pages/h5/index.wxml'] = $gwx10_XC_19( './finance-pay/pages/h5/index.wxml' );
	;__wxRoute = "finance-pay/pages/h5/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/h5/index.js";define("finance-pay/pages/h5/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../common/initialize.js"),s=e(require("../../common/env.js"));(0,require("../../../npm/@mtfe/archer/dist/es6/index.js").page)({data:{weburl:"",icashier:!1},customPageData:{hasMessage:!1},onLoad:function(e){(0,t.h5Init)(e);var a=decodeURIComponent(e.weburl);this.setData({weburl:a,icashier:!!e.icashier})},handleWebviewMessage:function(e){var a=e.detail.data,t=a&&a.length&&a[a.length-1];console.log("webviewData::: ",a),t.payResultStatus&&(this.customPageData.hasMessage=!0,this.callbackSDKPay(t.payResultStatus,{cashierType:"standard-h5-cashier",resultSouceType:t.resultSouceType,message:t.message||""})),"publicVerify"===t.action&&0===t.code&&t.result.payToken&&s.default.setVerifyToken(t.result.payToken),"jumpAndPay"===t.action&&0===t.code&&t.result.resultData&&s.default.setVerifyResult(t.result.resultData)},onUnload:function(){!this.customPageData.hasMessage&&this.data.icashier&&(this.callbackSDKPay("cancel",{cashierType:"standard-h5-cashier",resultSouceType:"mtpay"}),this.setData({icashier:!1}))},callbackSDKPay:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=getApp();i.financePay&&i.financePay.callbackSDKPay&&i.financePay.callbackSDKPay(e,a(a({},t),{},{tradeNo:s.default.tradeno}))}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/h5/index.js'});require("finance-pay/pages/h5/index.js");$gwx10_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_20 || [];
function gz$gwx10_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([3,'c_fup-box'])
Z([3,'c_fup-icon'])
Z([3,'aspectFit'])
Z([[6],[[7],[3,'materials']],[3,'icon']])
Z([[6],[[7],[3,'materials']],[3,'tag']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_20=true;
var x=['./finance-pay/pages/promotion/components/fup-pgy-cell/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_20_1()
var bYE=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var x1E=_mz(z,'image',['class',2,'mode',1,'src',2],[],e,s,gg)
_(bYE,x1E)
var oZE=_v()
_(bYE,oZE)
if(_oz(z,5,e,s,gg)){oZE.wxVkey=1
}
oZE.wxXCkey=1
_(r,bYE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/promotion/components/fup-pgy-cell/index.wxml'] = [$gwx10_XC_20, './finance-pay/pages/promotion/components/fup-pgy-cell/index.wxml'];else __wxAppCode__['finance-pay/pages/promotion/components/fup-pgy-cell/index.wxml'] = $gwx10_XC_20( './finance-pay/pages/promotion/components/fup-pgy-cell/index.wxml' );
	;__wxRoute = "finance-pay/pages/promotion/components/fup-pgy-cell/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/promotion/components/fup-pgy-cell/index.js";define("finance-pay/pages/promotion/components/fup-pgy-cell/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../../@babel/runtime/helpers/slicedToArray"),i=e(require("../../../../common/env.js")),n=require("../../../../common/monitor.js"),o=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-pay",{privacyMode:!1}),p=getApp(),u=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=p.globalData,r=t.mpContainer,a=t.appName,i=t.waimai_ctype,n="default";"group"===a?n="mt":"waimai_wxapp"===r?n="wm":"pinhaofan_wxapp"===i&&(n="phf");var o=e[n];return"function"==typeof o?o():o};Component({properties:{info:{type:Array,value:[]}},data:{materials:{},titles:[]},attached:function(){var e=this.data.info?this.data.info[0]:null;if(e&&e.materials){var t=e.materials,r=t.title,i=t.highlight,n=[];if(i&&r.indexOf(i)>-1){var o=r.split(i),p=a(o,2),u=p[0],l=p[1];u&&n.push({value:u,type:"normal"}),n.push({value:i,type:"primary"}),l&&n.push({value:l,type:"normal"})}else n.push({value:r,type:"normal"});this.setData({materials:e.materials,titles:n})}},pageLifetimes:{show:function(){this.reportMv()}},methods:{pgy:function(){var e=this;return r(t().mark((function r(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",new Promise((function(t,r){if(e.stat)t(e.stat);else{var a=u({mt:"../../../../../fup-wallet/pgy.js",wm:"../../../../../../fup-wallet/wallet/pgy.js",phf:"../../../../../../async-packages/pay-fup/wallet/pgy.js"});require(a,(function(r){var a=r.CommonStatManager;e.stat=new a,e.stat.init(e.data.info,"12878",i.default.merchantQueryParams.from,{},{},{category:"pay",cid:"c_pay_szt8xg33"}),t(e.stat)}),(function(e){var t=e.errMsg;(0,n.reportDetailJsError)("fup-pgy-cell-pgy",{error:t},"error"),r(t)}))}})));case 1:case"end":return t.stop()}}),r)})))()},reportMv:function(){var e=this;this.pgy().then((function(t){t.moduleShow(0,{biz_id:e.data.materials.bizId||"-999"},{bid:"b_pay_dwmetmvz_mv"})})).catch((function(){}))},reportMc:function(){var e=this;this.pgy().then((function(t){t.moduleClick(0,{biz_id:e.data.materials.bizId||"-999"},!0,{bid:"b_pay_mlcl0980_mc"})})).catch((function(){}))},onClick:function(){this.reportMc();var e,t=this.data.materials,r=t.jumptype,a=t.url,i=t.bizId;switch(r){case"1":e=u({mt:"/index/pages/h5/h5?f_token=1&f_userId=1&weburl=".concat(encodeURIComponent(a)),wm:"/pages/web-view/web-view?type=DIRECT&onHideRemain=true&wxapp_force_login=1&webviewUrl=".concat(encodeURIComponent(a)),phf:"/pages/web-view/web-view?needLogin=1&webviewUrl=".concat(encodeURIComponent(a)),default:function(){(0,n.reportDetailJsError)("fup-pgy-cell-route",{error:"未知小程序H5跳转路径:bizId="+i},"error")}});break;case"2":e=a;break;default:(0,n.reportDetailJsError)("fup-pgy-cell-route",{error:"未知跳转类型:"+r},"error")}e&&o.navigateTo({url:e,fail:function(e){(0,n.reportDetailJsError)("fup-pgy-cell-route",e,"error")}})}}});
},{isPage:false,isComponent:true,currentFile:'finance-pay/pages/promotion/components/fup-pgy-cell/index.js'});require("finance-pay/pages/promotion/components/fup-pgy-cell/index.js");$gwx10_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_21 || [];
function gz$gwx10_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'c_r-scroll'])
Z([3,'icon'])
Z([3,'https://p0.meituan.net/scarlett/efb836ecbee465b7933485609f2df2553989.png'])
Z([[7],[3,'payType']])
Z([[7],[3,'haveDiscount']])
Z([[2,'&&'],[[7],[3,'haveDiscount']],[[7],[3,'showDiscountDetail']]])
Z([[7],[3,'showWallet']])
Z([[7],[3,'walletSpaceMaterial']])
Z([[7],[3,'showPeace']])
Z([3,'signWXPasswordFree'])
Z([3,'peace-mini-program-img'])
Z([3,'widthFix'])
Z([[6],[[7],[3,'peaceMiniProgram']],[3,'resourcesUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_21=true;
var x=['./finance-pay/pages/promotion/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_21_1()
var f3E=_n('view')
_rz(z,f3E,'class',0,e,s,gg)
var l9E=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(f3E,l9E)
var c4E=_v()
_(f3E,c4E)
if(_oz(z,3,e,s,gg)){c4E.wxVkey=1
}
var h5E=_v()
_(f3E,h5E)
if(_oz(z,4,e,s,gg)){h5E.wxVkey=1
}
var o6E=_v()
_(f3E,o6E)
if(_oz(z,5,e,s,gg)){o6E.wxVkey=1
}
var c7E=_v()
_(f3E,c7E)
if(_oz(z,6,e,s,gg)){c7E.wxVkey=1
var a0E=_n('fup-pgy-cell')
_rz(z,a0E,'info',7,e,s,gg)
_(c7E,a0E)
}
var o8E=_v()
_(f3E,o8E)
if(_oz(z,8,e,s,gg)){o8E.wxVkey=1
var tAF=_mz(z,'image',['bindtap',9,'class',1,'mode',2,'src',3],[],e,s,gg)
_(o8E,tAF)
}
c4E.wxXCkey=1
h5E.wxXCkey=1
o6E.wxXCkey=1
c7E.wxXCkey=1
c7E.wxXCkey=3
o8E.wxXCkey=1
o8E.wxXCkey=3
_(r,f3E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/promotion/index.wxml'] = [$gwx10_XC_21, './finance-pay/pages/promotion/index.wxml'];else __wxAppCode__['finance-pay/pages/promotion/index.wxml'] = $gwx10_XC_21( './finance-pay/pages/promotion/index.wxml' );
	;__wxRoute = "finance-pay/pages/promotion/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/promotion/index.js";define("finance-pay/pages/promotion/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../common/monitor.js"),t=require("../../common/initialize.js"),r=e(require("../../common/env.js")),i=require("../../common/analytics.js"),o=e(require("../../common/util.js")),n=require("../../business/common-callback.js"),c=require("../../business/subscribe.js"),s=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-pay",{privacyMode:!1});(0,require("../../../npm/@mtfe/archer/dist/es6/index.js").page)({data:{extParam:"",tradeno:"",haveDiscount:"",pageTitle:"",finalMoney:"",discount:"",showDiscountDetail:!1,hasCallback:!1,completeBtnThrottle:!1,duration:0,peaceMiniProgram:{},showPeace:!1,showWallet:!1,walletSpaceMaterial:[]},onLoad:function(e){var n=e.timestamp,c=(new Date).getTime()-n;(0,a.reportMetric)("miniprogram_promotion_onload_start"),(0,t.init)(e),this.setData({extParam:r.default.merchantQueryParams.extParam,tradeno:r.default.tradeno,duration:c},(function(){(0,a.reportMetric)("miniprogram_promotion_onload_end")}));var s=r.default.promotion;if(s&&s.dynamicLayout){var l=s.dynamicLayout.jsData,u=l.transInfo||{},p=o.default.getProp(u,["reduceDetail","text"],""),d=l.peace_miniProgram||{},m=l.walletSpaceMaterial||[];this.setData({haveDiscount:p,pageTitle:u.pageTitle||"",finalMoney:u.finalMoney.replace("¥",""),discount:o.default.getProp(u,["reduceDetail","reducePage"],[]),payType:u.payTypeDesc||"",peaceMiniProgram:d,showPeace:d.resourcesUrl&&d.actionUrl,walletSpaceMaterial:m,showWallet:m.length>0}),p&&(0,i.moduleView)("b_pay_qbnjpkgd_mv",{tradeNo:r.default.tradeno}),Object.keys(this.data.peaceMiniProgram).length&&(0,i.moduleView)("b_pay_lgkdmly9_mv",{product_type:this.data.peaceMiniProgram.product_type,scene_type:"MiniProgramResultPage"},{cid:"c_pay_szt8xg33"})}else this.completeBtnHandler()},onReady:function(){(0,i.systemCheck)("b_pay_miniprogram_payed_dialog_succ_sc",{duration:this.data.duration})},onShow:function(){(0,i.pageView)("c_pay_szt8xg33",{tradeNo:r.default.tradeno}),s.hideShareMenu({menus:["shareAppMessage","shareTimeline"]})},triggerDetail:function(){(0,i.moduleClick)("b_pay_qbnjpkgd_mc",{tradeNo:r.default.tradeno,type:this.data.showDiscountDetail?"收起详情":"展开详情"});var e=!this.data.showDiscountDetail;this.setData({showDiscountDetail:e})},callbackSDKPayFun:function(){if(!this.data.hasCallback){var e=r.default.payResultInfo,a=e.payResultStatus,t=e.resultSouceType,i=r.default.subscribeMessage,o={resultSouceType:t,cashierType:"standard-miniprogram-cashier"};Object.keys(i).length>0&&(o.subscribeMessage=i),this.data.hasCallback=!0,(0,n.callbackSDKPay)(a,o)}},completeBtnHandler:function(){var e=this;this.data.completeBtnThrottle||(this.data.completeBtnThrottle=!0,(0,c.subscribeHandler)((function(){e.data.completeBtnThrottle=!1,e.callbackTypeHanler()})))},callbackTypeHanler:function(){if("navigateBack"===r.default.merchantQueryParams.callbackType)(0,n.backMiniprogram)(this.callbackSDKPayFun);else{var e=r.default.merchantQueryParams.callbackPath||"";(0,n.redirectToCurrMiniprogram)(e)}},signWXPasswordFree:function(){(0,i.setTag)("pay",{c_pay_szt8xg33:{bid:"b_pay_lgkdmly9_mc",product_type:this.data.peaceMiniProgram.product_type,scene_type:"MiniProgramResultPage",from:r.default.merchantQueryParams.from,utm_source:r.default.utmSource}}),(0,i.moduleClick)("b_pay_lgkdmly9_mc",{product_type:this.data.peaceMiniProgram.product_type,scene_type:"MiniProgramResultPage"},{cid:"c_pay_szt8xg33"}),s.navigateTo({url:this.data.peaceMiniProgram.actionUrl})},onUnload:function(){this.callbackSDKPayFun(),(0,a.owlDestroy)()}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/promotion/index.js'});require("finance-pay/pages/promotion/index.js");$gwx10_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_22 || [];
function gz$gwx10_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'c_sign-wrapper'])
Z([[2,'||'],[[2,'!'],[[7],[3,'showPage']]],[[2,'&&'],[[7],[3,'autoSign']],[[2,'!'],[[7],[3,'backToPage']]]]])
Z([[7],[3,'signed']])
Z([3,'c_signed-icon'])
Z([3,'heightFix'])
Z([[7],[3,'iconSuccess']])
Z([[7],[3,'queryError']])
Z([3,'c_err-img'])
Z(z[4])
Z([3,'https://s3.meituan.net/static-prod01/com.sankuai.fspfepayresource.payresult-files/error.png'])
Z([[7],[3,'infoList']])
Z(z[4])
Z([[6],[[7],[3,'item']],[3,'icon']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_22=true;
var x=['./finance-pay/pages/sign/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_22_1()
var bCF=_mz(z,'view',['class',0,'hidden',1],[],e,s,gg)
var oDF=_v()
_(bCF,oDF)
if(_oz(z,2,e,s,gg)){oDF.wxVkey=1
var xEF=_mz(z,'image',['class',3,'mode',1,'src',2],[],e,s,gg)
_(oDF,xEF)
}
else if(_oz(z,6,e,s,gg)){oDF.wxVkey=2
var oFF=_mz(z,'image',['class',7,'mode',1,'src',2],[],e,s,gg)
_(oDF,oFF)
}
else{oDF.wxVkey=3
var fGF=_v()
_(oDF,fGF)
var cHF=function(oJF,hIF,cKF,gg){
var lMF=_mz(z,'image',['mode',11,'src',1],[],oJF,hIF,gg)
_(cKF,lMF)
return cKF
}
fGF.wxXCkey=4
_2z(z,10,cHF,e,s,gg,fGF,'item','index','')
}
oDF.wxXCkey=1
oDF.wxXCkey=3
oDF.wxXCkey=3
oDF.wxXCkey=3
_(r,bCF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/sign/index.wxml'] = [$gwx10_XC_22, './finance-pay/pages/sign/index.wxml'];else __wxAppCode__['finance-pay/pages/sign/index.wxml'] = $gwx10_XC_22( './finance-pay/pages/sign/index.wxml' );
	;__wxRoute = "finance-pay/pages/sign/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/sign/index.js";define("finance-pay/pages/sign/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../@babel/runtime/helpers/objectSpread2"),e=t(require("../../common/ajax.js")),i=t(require("../../common/util.js")),n=t(require("../../common/env.js")),s=t(require("../../common/constants.js")),o=require("../../common/analytics.js"),r=require("../../common/app-login.js"),u=require("../../common/monitor.js"),d=require("../../business/common-callback.js"),c=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-pay",{privacyMode:!1}),g=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,l=getApp();g({data:{showPage:!1,infoList:[{icon:"https://p0.meituan.net/travelcube/0aa80907ce106f5fb5b54123bfcf53e51998.png",text:"下单更迅速"},{icon:"https://p0.meituan.net/travelcube/df3bf91e781be34c98c6cc391afb0b3c1456.png",text:"支付更便捷"},{icon:"https://p0.meituan.net/travelcube/b71d82f896334797191fb741bdb4edf42068.png",text:"安全有保障"}],iconSuccess:"https://p1.meituan.net/travelcube/952d17bef08479267713288db3b827831205.png",runtime:"",subAppId:"",signed:!1,outRequestNo:"",querySignLoaded:!0,pollingCount:6,timer:null,riskParams:"",loading:!1,buttonClicked:!1,backToPage:!1,queryError:!1,autoSign:!1,getResultWay:""},onShow:function(){!this.data.signed&&this.data.buttonClicked&&("storage"===this.data.getResultWay&&this.setData({showPage:!1}),this.setData({backToPage:!0,autoSign:!1}),this.pollingQuery())},onLoad:function(t){c.removeStorageSync("processInterruption"),(0,u.owlStart)(t.runtime===s.default.ENV_RUNTIME.test),n.default.setUtmSource(t.utm_source||"-999"),n.default.setAppId(l.globalData.appid);var a=(0,r.getLoginInfo)(),e=a.userId,i=a.token,o=l.globalData,d=o.openId,g=o.uuid,p=o.cityId,m=o.appid,h=o.location,f=void 0===h?{}:h,y=o.sysInfo,S=void 0===y?{}:y,b=o.mt_localCity,v=void 0===b?{}:b,_=o.mtpayCityId;n.default.setCommonParams({token:i,userid:e||"",openid:d,app_id:m,nb_uuid:g,nb_ci:_||v&&v.id||p||"",nb_location:f?"".concat(f.latitude||0,"_").concat(f.longitude||0):"0_0",nb_appversion:S.version,wxSDKVersion:S.SDKVersion}),n.default.setSwimlane(t.swimlane),this.setData({runtime:t.runtime,subAppId:m,autoSign:t.lanch_sign,getResultWay:t.get_result_way}),this.setRiskParams(d,m),i?this.getFingerPrint():this.login()},onHide:function(){this.data.timer&&this.clearInterval()},onUnload:function(){this.data.timer&&this.clearInterval(),(0,u.owlDestroy)(),"storage"===this.data.getResultWay&&(c.setStorageSync("processInterruption",1),this.data.signed&&c.setStorageSync("passwordFreeSignSuccess",1))},login:function(){var t=this;(0,r.login)().then((function(a){var e=a||l.globalData,i=e.userId,s=e.token,o=e.openId;n.default.setCommonParams({userid:i,token:s,openid:o}),t.getFingerPrint()})).catch((function(){t.setData({autoSign:!1,queryError:!0,showPage:!0})}))},setRiskParams:function(t,a){try{var e=JSON.stringify({openId:t,wechatAppId:a,tatooineEventName:"wechatmicroexemptpwd"});this.setData({riskParams:e})}catch(t){(0,u.reportDetailJsError)("[免密支付独立签约]风控入参格式化异常",{message:t.message,stack:t.stack})}},getFingerPrint:function(){var t=this;i.default.getFingerPrint().then((function(a){var e=JSON.parse(t.data.riskParams);e.fingerprint=a,t.setData({riskParams:JSON.stringify(e)}),t.getSignStatus()})).catch((function(a){t.getSignStatus(),(0,u.reportDetailJsError)("[免密支付独立签约]finger print 格式化异常",{message:a.message,stack:a.stack})}))},getSignStatus:function(){var t=this,s="".concat(i.default.getOrigin(this.data.runtime||"production"),"/nopass/getSignList");(0,e.default)(s,a(a(a({},n.default.commonParams),n.default.staticData),{},{iphPayMerchantNo:"42211241703616473",riskParams:this.data.riskParams,mtPlanId:this.getMtPlanId()})).then((function(a){a.payTypeList&&a.payTypeList.length&&a.payTypeList.forEach((function(a){1===a.payTypeCode&&t.setData({signed:a.signed})})),t.setData({queryError:!1,showPage:!0}),(0,o.pageView)(t.data.signed?"c_pay_2eilt15d":"c_pay_0md27nxb",{source_type:"引导进入"}),(0,u.reportPageLoad)(),!t.data.signed&&t.data.autoSign?t.goSign():t.data.signed&&t.setData({autoSign:!1})})).catch((function(a){t.setData({queryError:!0,showPage:!0,autoSign:!1}),(0,d.handleCommonError)(a);var e=Number(a.code);500010!==e&&500011!==e&&400!==e||t.login()}))},goSign:function(){var t=this;if(this.data.signed)return"storage"===this.data.getResultWay&&c.setStorageSync("passwordFreeSignSuccess",1),(0,o.moduleClick)("b_pay_0t2aacxq_mc",{source_type:"引导进入"}),void c.navigateBack({delta:1,success:function(){}});if(!this.data.timer&&!this.data.loading){(0,o.moduleClick)("b_pay_5hiiyeev_mc",{source_type:this.data.backToPage?"返回进入":"引导进入"}),this.setData({loading:!0});var s="".concat(i.default.getOrigin(this.data.runtime||"production"),"/paycustomer/sign/nopass/lanchWxNopass");(0,e.default)(s,a(a(a({},n.default.commonParams),n.default.staticData),{},{mtPlanId:this.getMtPlanId(),subAppId:this.data.subAppId,wxScene:2,riskParams:this.data.riskParams,entry:n.default.utmSource})).then((function(a){if(a.outContractCode)t.setData({signed:!0,loading:!1,autoSign:!1});else{if(!a.signMpAppId||!a.signMpPath)return c.showToast({title:"网络异常，请稍后重试",icon:"none",duration:2e3}),t.setData({loading:!1}),void(0,u.reportDetailJsError)("[免密支付独立签约]签约小程序字段下发异常",a);t.setData({outRequestNo:a.outRequestNo,loading:!1}),1!==c.getStorageSync("processInterruption")&&c.navigateToMiniProgram({appId:a.signMpAppId,path:a.signMpPath,extraData:{pre_entrustweb_id:a.signUrl,business_type:1},success:function(){t.setData({buttonClicked:!0})}})}})).catch((function(a){t.setData({loading:!1,autoSign:!1}),(0,d.handleCommonError)(a)}))}},getMtPlanId:function(){var t="";switch(this.data.runtime){case"test":t="112573";break;case"staging":t="10120";break;default:t="10123"}return t},pollingQuery:function(){var t=this;c.showLoading({title:"签约结果查询中",mask:!0}),(0,o.moduleView)("b_pay_ux0w0tw3_mv",{source_type:"返回进入",status:"查询中"}),this.setData({pollingCount:this.data.pollingCount-1}),this.querySignStatusFromWx();var a=setInterval((function(){t.data.pollingCount<1||(t.setData({pollingCount:t.data.pollingCount-1}),t.data.querySignLoaded&&t.querySignStatusFromWx())}),500);this.setData({timer:a})},querySignStatusFromWx:function(){var t=this,s="".concat(i.default.getOrigin(this.data.runtime||"production"),"/paycustomer/sign/nopass/querySignStatusFromWx");this.setData({querySignLoaded:!1}),(0,e.default)(s,a(a(a({},n.default.commonParams),n.default.staticData),{},{outRequestNo:this.data.outRequestNo,wxScene:2,riskParams:this.data.riskParams}),!1).then((function(a){1===a.status&&(t.setData({signed:!0}),"storage"===t.data.getResultWay&&(c.setStorageSync("passwordFreeSignSuccess",1),c.navigateBack({delta:1})),t.clearInterval()),t.setData({querySignLoaded:!0}),t.data.pollingCount<1&&t.clearInterval()})).catch((function(a){t.setData({querySignLoaded:!0}),t.data.pollingCount<1&&t.clearInterval(),(0,u.reportDetailJsError)("签约结果轮询失败",{error:a})}))},clearInterval:function(t){function a(){return t.apply(this,arguments)}return a.toString=function(){return t.toString()},a}((function(){this.data.buttonClicked&&(0,o.pageView)(this.data.signed?"c_pay_2eilt15d":"c_pay_0md27nxb",{source_type:"返回进入"}),clearInterval(this.data.timer),c.hideLoading(),this.setData({pollingCount:6,timer:null,buttonClicked:!1}),this.data.signed||(c.showToast({title:"未查到签约记录，您可尝试重新开通",icon:"none",duration:2e3}),(0,o.moduleView)("b_pay_ux0w0tw3_mv",{source_type:"返回进入",status:"无结果"}),"storage"===this.data.getResultWay&&c.navigateBack({delta:1}))})),retry:function(){this.getSignStatus()}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/sign/index.js'});require("finance-pay/pages/sign/index.js");